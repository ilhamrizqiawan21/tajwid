import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {lessons,groups} from './data.js'
import verses from './verses.json' with {type:'json'}
import pairs from './pairs.json' with {type:'json'}
import timing from './timing.json' with {type:'json'}
import {lessons as shown, groups as babs} from './lib/lessons.js'
import {wordRules} from './lib/analysis.js'
test('Referensi, penanda, dan cuplikan ayat',()=>{
 for(const {phrase,ref} of [...lessons,...Object.values(pairs)]){
   assert.match(phrase,/^[^\[]*\[.+\][^\]]*$/)
   assert.ok(verses[ref].text.includes(phrase.replace(/[\[\]]/g,'')),ref)
 }
})
test('Materi memiliki kelompok, sebab, dan cara membaca',()=>{
 for(const l of lessons)assert.ok(groups[l.group]&&l.cause&&l.read)
})
test('Tiga bacaan awal dengan semua huruf berikutnya',()=>{
 for(const f of ['ن','م','تنوين'])for(const c of 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي')assert.ok(pairs[f+c])
})
test('Berkas audio ayat dan harakat tersedia',()=>{
 for(const {file} of Object.values(verses))assert.ok(fs.statSync('public/audio/'+file).size>1000)
 for(const c of 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي')for(const m of 'َُِ')assert.ok(fs.statSync('public/huruf/'+c+m+'.mp3').size>1000)
})
test('Penggalan pilot nun sukun ditemukan di ayatnya (urutan harakat dinormalkan)',()=>{
 const nfc=s=>s.normalize('NFC')
 const extra=[['96.2','مِ[نْ عَ]لَقٍ'],['99.7','فَمَ[نْ يَ]عْمَلْ'],['2.5','مِ[نْ رَ]بِّهِمْ'],['92.8','مَ[نْ بَ]خِلَ'],['113.2','مِ[نْ شَ]رِّ']]
 const items=[...Object.entries(pairs).filter(([k])=>k[0]==='ن'||k.startsWith('تنوين')).map(([,v])=>[v.ref,v.phrase]),...extra]
 for(const [ref,phrase] of items)assert.ok(nfc(verses[ref].text).includes(nfc(phrase.replace(/[\[\]]/g,''))),ref)
})
test('Setiap materi punya jenis animasi, timestamp, dan penggalan yang ditemukan di ayatnya',()=>{
 const nfc=s=>s.normalize('NFC')
 assert.equal(shown.length,59)
 assert.equal(babs.length,11)
 for(const l of shown){
   assert.ok(l.kind&&l.color&&l.slug,l.title)
   assert.ok(timing[l.ref],'timestamp '+l.ref)
   assert.ok(nfc(verses[l.ref].text).includes(nfc(l.phrase.replace(/[\[\]]/g,''))),l.title)
 }
 assert.equal(new Set(shown.map(l=>l.slug)).size,59)
})

test('Batas kata yang dihaluskan runtut, tidak terpotong sempit, dan menutup ujung ayat', () => {
  const base = JSON.parse(fs.readFileSync('src/timing.json', 'utf8'))
  const halus = JSON.parse(fs.readFileSync('src/timing-halus.json', 'utf8'))
  assert.deepEqual(Object.keys(halus).sort(), Object.keys(base).sort())
  for (const ref of Object.keys(base)) {
    const a = base[ref], b = halus[ref]
    assert.equal(a.length, b.length, `${ref}: jumlah segmen berubah`)
    const scaled = b.at(-1)[3] > a.at(-1)[3] * 1.18
    b.forEach((s, j) => {
      assert.ok(s[3] > s[2], `${ref}: segmen ${j} tidak berdurasi`)
      assert.ok(s[3] - s[2] >= 140, `${ref}: segmen ${j} terlalu sempit (${s[3] - s[2]}ms)`)
      assert.equal([s[0], s[1]].join(), [a[j][0], a[j][1]].join(), `${ref}: indeks kata berubah`)
      if (!scaled) assert.ok(Math.abs(s[2] - a[j][2]) <= 360, `${ref}: awal segmen ${j} bergeser terlalu jauh`)
      if (j < b.length - 1) assert.equal(s[3], b[j + 1][2], `${ref}: batas ${j} tidak bersambung`)
    })
    assert.ok(b.at(-1)[3] >= a.at(-1)[3] - 60, `${ref}: ujung ayat terpotong`)
  }
})

test('Semua penggalan materi, tempat lain, dan pasangan huruf ditemukan rentang katanya', () => {
  const WAQF = /^[ۖ-ۭ]+$/
  const norm = s => s.normalize('NFC')
  const locate = (ref, phrase) => {
    const w = verses[ref].text.split(' ').filter(x => !WAQF.test(x))
    const raw = norm(phrase.replace(/[\[\]]/g, '').replace(/[ۖ-ۭ]+/g, ' ').replace(/\s+/g, ' ').trim())
    const joined = w.map(norm).join(' ')
    const at = joined.indexOf(raw)
    if (at < 0) return null
    const spaces = s => (s.match(/ /g) || []).length
    return [spaces(joined.slice(0, at)), spaces(joined.slice(0, at + raw.length - 1)) + 1]
  }
  for (const l of shown) {
    assert.ok(locate(l.ref, l.phrase), `locate gagal: ${l.title} (${l.ref})`)
    for (const [ref, phrase] of (l.extra || [])) assert.ok(locate(ref, phrase), `locate extra gagal: ${l.title} (${ref})`)
  }
  for (const [k, v] of Object.entries(pairs)) assert.ok(locate(v.ref, v.phrase), `locate pair gagal: ${k}`)
})

test('Anotasi Bedah Ayat cocok jumlah katanya dan merujuk materi yang sah', () => {
  const WAQF = /^[ۖ-ۭ]+$/
  for (const [ref, list] of Object.entries(wordRules)) {
    const w = verses[ref].text.split(' ').filter(x => !WAQF.test(x))
    assert.equal(list.length, w.length, `${ref}: jumlah kata analisis tidak cocok`)
    for (const items of list) {
      assert.ok(items.length >= 1, `${ref}: kata tanpa hukum`)
      for (const item of items) {
        assert.ok(shown[item.id], `${ref}: id materi tidak valid (${item.id})`)
        assert.ok(item.note && item.note.length > 5, `${ref}: catatan kosong`)
      }
    }
  }
})

test('Klip berhenti tepat pada batas kata dan mempertahankan ujung rekaman', async () => {
  const {clipSamples} = await import('./lib/audio-range.js')
  const times = [[0.01, .402], [.402, 1.482], [1.482, 2.6]]
  assert.deepEqual(clipSamples(times, [1, 2], 1000, 2800), [402, 1482])
  assert.deepEqual(clipSamples(times, [0, 1], 1000, 2800), [0, 402])
  assert.deepEqual(clipSamples(times, [1, 3], 1000, 2800), [402, 2800])
  assert.throws(() => clipSamples(times, [2, 2], 1000, 2800))
  assert.throws(() => clipSamples(times, [1, 4], 1000, 2800))
})

test('WAV hanya berisi sampel terpilih dengan tepi senyap di kedua kanal', async () => {
  const {waveClip} = await import('./lib/audio-range.js')
  const data = Float32Array.from({length: 100}, (_, i) => i >= 20 && i < 80 ? .5 : 1)
  const buffer = {sampleRate: 1000, numberOfChannels: 2, getChannelData: () => data}
  const view = new DataView(await waveClip(buffer, 20, 80).arrayBuffer())
  assert.equal(view.getUint32(40, true), 60 * 4)
  for (let frame = 0; frame < 60; frame++) {
    for (const channel of [0, 1]) {
      const sample = view.getInt16(44 + frame * 4 + channel * 2, true)
      assert.equal(sample, Math.round(32767 * .5 * Math.min(1, frame / 5, (59 - frame) / 5)))
    }
  }
})

test('Kecepatan Bedah Ayat berubah tanpa menggeser penanda kata', async t => {
  const audio = []
  const frames = new Map()
  let frame = 0
  const mocks = {
    Audio: class {
      constructor() { this.currentTime = 0; this.duration = 30; audio.push(this) }
      async play() {}
      pause() {}
    },
    requestAnimationFrame: callback => { frames.set(++frame, callback); return frame },
    cancelAnimationFrame: id => frames.delete(id),
  }
  const restore = []
  for (const [key, value] of Object.entries(mocks)) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, {value, configurable: true})
    restore.push(() => {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else delete globalThis[key]
    })
  }
  const {play, setPlaybackRate, stop, wordTimes} = await import('./lib/clip.js')
  t.after(() => { try { stop() } finally { restore.forEach(fn => fn()) } })
  const seen = []
  await play({ref: '1.1', onWord: word => seen.push(word)})
  const [player] = audio
  setPlaybackRate(.75)
  assert.equal(player.playbackRate, .75)
  assert.equal(player.currentTime, 0)
  player.currentTime = wordTimes('1.1')[1][0] + .001
  const [id, next] = frames.entries().next().value
  frames.delete(id)
  next()
  assert.deepEqual(seen, [0, 1])
})
