// Ayat dengan sorotan per kata + tombol putar penggalan, disinkronkan dengan animasi.
import {play, stop, locate, words, verseName, canPlay} from './clip.js'

export const sound = {on: true}
export const markup = s => s.replace('[', '<mark>').replace(']', '</mark>')

export function ayahHTML(ref, phrase, full = false) {
  const w = words(ref), range = locate(ref, phrase)
  if (!range) return w.join(' ')
  const clean = phrase.replace(/\s*[ۖ-ۭ]+\s*/g, ' ').replace(/\[\s+/g, '[').replace(/\s+\]/g, ']').trim()
  const pw = clean.split(/\s+/)
  const from = full ? 0 : Math.max(0, range[0] - 2), to = full ? w.length : Math.min(w.length, range[1] + 2)
  const html = w.slice(from, to).map((t, k) => {
    const i = from + k, inside = i >= range[0] && i < range[1]
    const text = inside && pw.length === range[1] - range[0] ? markup(pw[i - range[0]]) : t
    return `<span class="w${inside ? ' focus' : ''}" data-i="${i}">${text}</span>`
  }).join(' ')
  return (from > 0 ? '… ' : '') + html + (to < w.length ? ' …' : '')
}

export const playerHTML = (ref, phrase, {slow = true, full = true} = {}) => `<div class="ayah" lang="ar" dir="rtl">${ayahHTML(ref, phrase)}</div>
  <p class="cite">${verseName(ref)}</p>
  <div class="controls"><button class="play">Dengar penggalan</button>${slow ? '<button class="ghost" data-slow>Gerak lambat</button>' : ''}${full ? '<button class="ghost" data-full>Ayat lengkap</button>' : ''}</div>
  <p class="note" role="status"></p>`

/* Tombol putar: potongan audio + animasi yang durasinya disamakan. */
export function wire(box, {ref, phrase, tl, onPlay}) {
  const ayah = box.querySelector('.ayah'), note = box.querySelector('.note'), btn = box.querySelector('.play')
  const range = locate(ref, phrase)
  const light = i => box.querySelectorAll('.w').forEach(w => w.classList.toggle('now', +w.dataset.i === i))
  const done = () => { btn.removeAttribute('aria-busy'); light(-1) }
  async function listen(full) {
    if (btn.hasAttribute('aria-busy')) { stop(); return }
    onPlay?.()
    note.textContent = ''
    ayah.innerHTML = ayahHTML(ref, phrase, full)
    if (!sound.on) { tl?.timeScale(1).restart(); note.textContent = 'Suara dimatikan. Hanya animasi.'; return }
    btn.setAttribute('aria-busy', 'true')
    const ok = await play({ref, range: full ? null : range, onWord: light, onEnd: done,
      onStart: d => { if (tl && !full && tl.duration()) tl.timeScale(Math.max(.45, Math.min(2.2, tl.duration() / Math.max(d, .8)))).restart() }})
    if (!ok) {
      done(); tl?.timeScale(1).restart()
      note.textContent = canPlay(ref) ? 'Audio gagal dimuat. Coba lagi.' : 'Potongan audio ayat ini belum tersedia.'
    }
  }
  btn.onclick = () => listen(false)
  box.querySelector('[data-full]')?.addEventListener('click', () => listen(true))
  box.querySelector('[data-slow]')?.addEventListener('click', () => { stop(); tl?.timeScale(.45).restart() })
  return {listen}
}
