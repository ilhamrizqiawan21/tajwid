// Pemutar potongan tilawah: hanya kata yang sedang dibahas, bukan ayat penuh.
import verses from '../verses.json'
import timing from '../timing.json'

const WAQF = /^[ۖ-ۭ]+$/
const norm = s => s.normalize('NFC')
export const words = ref => verses[ref].text.split(' ').filter(w => !WAQF.test(w))
export const verseName = ref => `QS. ${verses[ref].name} ${ref.replace('.', ':')}`
export const SHORT = 6 // ayat sampai 6 kata boleh diputar penuh bila timestamp belum ada

// Posisi penggalan (tanpa kurung) di dalam ayat: [kata awal, kata sesudah akhir].
// Urutan harakat disamakan dengan NFC; penggalan boleh berupa bagian kata.
export function locate(ref, phrase) {
  const raw = norm(phrase.replace(/[\[\]]/g, ''))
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
export const canPlay = ref => !!timing[ref] || words(ref).length <= SHORT

const audio = new Audio()
audio.preload = 'auto'
let raf = 0, current = null

export function stop() {
  cancelAnimationFrame(raf)
  audio.pause()
  if (current) { const c = current; current = null; c.onEnd?.(false) }
}

/**
 * Putar potongan ayat.
 * range: [awal, akhir) indeks kata, atau null untuk ayat penuh.
 * onWord(i) dipanggil saat kata ke-i mulai terdengar (untuk sorotan).
 * Mengembalikan false jika potongan belum bisa diputar.
 */
export async function play({ref, range = null, onWord, onEnd, onStart, rate = 1}) {
  stop()
  const times = wordTimes(ref)
  let t0 = 0, t1 = Infinity
  if (range) {
    if (times && times[range[0]] && times[range[1] - 1]) {
      t0 = Math.max(0, times[range[0]][0] - 0.06)
      t1 = times[range[1] - 1][1] + 0.28
    } else if (words(ref).length > SHORT) return false
  }
  const src = '/audio/' + verses[ref].file
  if (!audio.src.endsWith(src)) { audio.src = src; audio.load() }
  audio.playbackRate = rate
  current = {onEnd}
  const me = current
  try {
    if (audio.readyState < 1) await new Promise((ok, no) => { audio.onloadedmetadata = ok; audio.onerror = no })
    audio.currentTime = t0
    await audio.play()
  } catch {
    if (current === me) { current = null; onEnd?.(false) }
    return false
  }
  onStart?.(t1 === Infinity ? audio.duration - t0 : t1 - t0)
  let last = -1
  const tick = () => {
    if (current !== me) return
    const t = audio.currentTime
    if (times && onWord) {
      let i = -1
      for (let k = 0; k < times.length; k++) if (times[k] && t >= times[k][0] && t < times[k][1] + 0.05) i = k
      if (i !== -1 && i !== last) { last = i; onWord(i) }
    }
    if (t >= t1 || audio.ended) { audio.pause(); current = null; onEnd?.(true); return }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return true
}

// Suara suku kata dasar (huruf + harakat) dari public/huruf
const syllable = new Audio()
export async function playSyllable(name) {
  stop()
  syllable.src = '/huruf/' + name + '.mp3'
  try { await syllable.play(); return true } catch { return false }
}
