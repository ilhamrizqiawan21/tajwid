// Mengambil timestamp per kata tilawah Misyari Rasyid Alafasy (recitation 7) dari API Quran.com
// untuk setiap ayat di src/verses.json, lalu menyimpannya ke src/timing.json.
// Format tiap segmen: [indeks kata awal, indeks kata sesudah akhir, mulai ms, selesai ms] (format quran-align).
// Rekaman Quran.com (Alafasy/mp3/SSSAAA.mp3) sudah dicek sama durasinya dengan berkas EveryAyah di public/audio.
// Jalankan: npm run timing
import {readFile, writeFile} from 'node:fs/promises'

const root = new URL('../src/', import.meta.url)
const verses = JSON.parse(await readFile(new URL('verses.json', root), 'utf8'))
const file = new URL('timing.json', root)
let timing = {}
try { timing = JSON.parse(await readFile(file, 'utf8')) } catch {}

const refs = Object.keys(verses).filter(r => !timing[r] || process.argv.includes('--ulang'))
console.log(`Mengambil ${refs.length} ayat...`)
const gagal = []
let i = 0
async function worker() {
  while (i < refs.length) {
    const ref = refs[i++]
    const key = ref.replace('.', ':')
    try {
      const res = await fetch(`https://api.quran.com/api/v4/recitations/7/by_ayah/${key}?fields=segments`)
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const data = await res.json()
      const seg = data.audio_files?.[0]?.segments
      if (!Array.isArray(seg) || !seg.length) throw new Error('segmen kosong')
      timing[ref] = seg.filter(s => s.length === 4)
      process.stdout.write('.')
    } catch (e) {
      gagal.push(`${ref} (${e.message})`)
    }
  }
}
await Promise.all(Array.from({length: 4}, worker))
const sorted = Object.fromEntries(Object.entries(timing).sort(([a], [b]) => {
  const [x1, y1] = a.split('.').map(Number), [x2, y2] = b.split('.').map(Number)
  return x1 - x2 || y1 - y2
}))
await writeFile(file, JSON.stringify(sorted, null, 0).replace(/\],"/g, '],\n"') + '\n')
console.log(`\nTersimpan ${Object.keys(sorted).length} ayat di src/timing.json.`)
if (gagal.length) { console.log('Gagal:', gagal.join(', ')); process.exitCode = 1 }
