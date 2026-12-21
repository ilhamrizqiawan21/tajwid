import {clipSamples, waveClip} from './audio-range.js'
// Pemutar potongan tilawah: hanya kata yang sedang dibahas, bukan ayat penuh.
import verses from '../verses.json' with {type: 'json'}
import timing from '../timing-halus.json' with {type: 'json'}

// Batas kata sudah dihaluskan ke titik paling sepi (scripts/haluskan-batas.py).

const WAQF = /^[ۖ-ۭ]+$/
const norm = s => s.normalize('NFC')
export const words = ref => verses[ref].text.split(' ').filter(w => !WAQF.test(w))
export const verseName = ref => `QS. ${verses[ref].name} ${ref.replace('.', ':')}`

// Posisi penggalan (tanpa kurung dan tanda waqaf terpisah) di dalam ayat: [kata awal, kata sesudah akhir].
// Urutan harakat disamakan dengan NFC; penggalan boleh berupa bagian kata.
export function locate(ref, phrase) {
  const raw = norm(phrase.replace(/[\[\]]/g, '').replace(/[ۖ-ۭ]+/g, ' ').replace(/\s+/g, ' ').trim())
  const joined = words(ref).map(norm).join(' ')
  const at = joined.indexOf(raw)
  if (at < 0) return null
  const spaces = s => (s.match(/ /g) || []).length
  return [spaces(joined.slice(0, at)), spaces(joined.slice(0, at + raw.length - 1)) + 1]
}

// Teks Quran Simple menulis يَا terpisah (يَا أَيُّهَا), teks Utsmani Quran.com menyatukannya.
// Bila jumlah kata berbeda, يَا digabung ke kata sesudahnya agar indeks timestamp tetap tepat.
const VOC = norm('يَا')
function indexMap(ref) {
  const w = words(ref).map(norm)
  const seg = timing[ref]
  const count = seg ? Math.max(...seg.map(s => s[1])) : w.length
  let extra = w.length - count, t = 0
  return w.map((x, i) => {
    const here = t
    if (extra > 0 && x === VOC && i < w.length - 1) extra--
    else t++
    return here
  })
}

// Waktu tiap kata tampilan dalam detik. Segmen yang mencakup beberapa kata dibagi rata.
export function wordTimes(ref) {
  const seg = timing[ref]
  if (!seg) return null
  const raw = []
  for (const [a, b, s, e] of seg) {
    const n = Math.max(1, b - a)
    for (let k = 0; k < n; k++) raw[a + k] = [(s + (e - s) * k / n) / 1000, (s + (e - s) * (k + 1) / n) / 1000]
  }
  return indexMap(ref).map(i => raw[i])
}

export const canClip = ref => !!timing[ref]

const audio = new Audio()
const syllable = new Audio()
let current = null, cached = null, decoder

function finish(run, ok, failed = false) {
  if (current !== run) return
  current = null
  run.controller.abort()
  cancelAnimationFrame(run.frame)
  audio.onended = audio.onerror = null
  audio.pause()
  if (run.url) {
    audio.removeAttribute('src')
    audio.load()
    URL.revokeObjectURL(run.url)
  }
  run.onEnd?.(ok)
  if (failed) run.onError?.()
}

export function stop() {
  syllable.pause()
  if (current) finish(current, false)
}

// Media time already reflects playbackRate, so word boundaries stay in source seconds.
export function setPlaybackRate(rate) {
  if (!current) return
  current.rate = rate
  audio.playbackRate = rate
}

async function decode(src, signal) {
  if (cached?.src === src) return cached.buffer
  const response = await fetch(src, {signal})
  if (!response.ok) throw new Error('Rekaman tidak tersedia')
  decoder ??= new OfflineAudioContext(1, 1, 44100)
  const buffer = await decoder.decodeAudioData(await response.arrayBuffer())
  if (!signal.aborted) cached = {src, buffer}
  return buffer
}

export async function play({ref, range = null, onWord, onEnd, onStart, onError, rate = 1}) {
  stop()
  const times = wordTimes(ref)
  const src = '/audio/' + verses[ref].file
  const run = {controller: new AbortController(), onEnd, onError, rate}
  current = run
  let offset = 0
  try {
    if (range !== null) {
      const buffer = await decode(src, run.controller.signal)
      if (current !== run) return false
      const [start, end] = clipSamples(times, range, buffer.sampleRate, buffer.length)
      offset = start / buffer.sampleRate
      run.url = URL.createObjectURL(waveClip(buffer, start, end))
    }
    audio.src = run.url || src
    audio.playbackRate = run.rate
    audio.onended = () => finish(run, true)
    audio.onerror = () => finish(run, false, true)
    await audio.play()
  } catch {
    finish(run, false, true)
    return false
  }
  if (current !== run) return false
  onStart?.(audio.duration)
  const [first, end] = range || [0, times?.length]
  let last = -1
  const tick = () => {
    if (current !== run) return
    const t = audio.currentTime + offset
    let i = first
    while (i + 1 < end && t >= times[i + 1][0]) i++
    if (i !== last) { last = i; onWord(i) }
    run.frame = requestAnimationFrame(tick)
  }
  if (times && onWord) tick()
  return true
}

export async function playSyllable(name) {
  stop()
  syllable.src = '/huruf/' + name + '.mp3'
  try { await syllable.play(); return true } catch { return false }
}
