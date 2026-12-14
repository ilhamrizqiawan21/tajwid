// Bedah Ayat: karaoke per kata, ketuk kata untuk mendengarnya sendirian dan melihat hukumnya.
import {gsap, reduce, $, $$} from './site.js'
import {analysisMap, explanations} from './analysis.js'
import {lessons, groups} from './lessons.js'
import {play, stop, words} from './clip.js'
import {sound} from './player.js'
import verses from '../verses.json'

const list = $('.ayat'), finding = $('.finding')
let surah = new URLSearchParams(location.search).get('surah') || '1'

function render() {
  stop()
  $$('[data-surah]').forEach(b => b.setAttribute('aria-pressed', b.dataset.surah === surah))
  const refs = Object.keys(analysisMap).filter(r => r.split('.')[0] === surah)
  list.innerHTML = refs.map(ref => `<li data-ref="${ref}">
      <div class="line" lang="ar" dir="rtl">${words(ref).map((w, i) => `<button class="w" data-i="${i}" style="--c:${lessons[analysisMap[ref][i]].color}">${w}</button>`).join(' ')}
        <span class="num" lang="ar">${(+ref.split('.')[1]).toLocaleString('ar-EG')}</span></div>
      <button class="play small" data-full>Putar ayat ${ref.split('.')[1]}</button></li>`).join('')
  finding.innerHTML = '<p class="hint">Ketuk salah satu kata di atas.</p>'
  document.title = `Bedah Ayat ${verses[surah + '.1'].name} · Tajwid Interaktif`
  $$('li', list).forEach(li => {
    const ref = li.dataset.ref, btn = $('[data-full]', li)
    const light = i => $$('.w', li).forEach(w => w.classList.toggle('now', +w.dataset.i === i))
    btn.onclick = async () => {
      if (btn.hasAttribute('aria-busy')) { stop(); return }
      if (!sound.on) return
      btn.setAttribute('aria-busy', 'true')
      await play({ref, onWord: light, onEnd: () => { btn.removeAttribute('aria-busy'); light(-1) }})
    }
    $$('.w', li).forEach(w => w.onclick = () => explain(ref, +w.dataset.i, w))
  })
  if (!reduce) gsap.from($$('li', list), {opacity: 0, y: 18, duration: .5, stagger: .07})
}

function explain(ref, i, w) {
  $$('.w', list).forEach(x => x.setAttribute('aria-pressed', x === w))
  const l = lessons[analysisMap[ref][i]], g = groups[l.group]
  finding.style.setProperty('--c', l.color)
  finding.innerHTML = `<p class="f-word" lang="ar">${words(ref)[i]}</p><h2>${l.title}</h2><p>${explanations[ref][i]}</p>
    <a href="/bab/${g.slug}/#${l.slug}">Pelajari ${l.title}</a>`
  if (!reduce) gsap.fromTo(finding, {opacity: 0, y: 12}, {opacity: 1, y: 0, duration: .4})
  if (sound.on) play({ref, range: [i, i + 1], onWord: () => w.classList.add('now'), onEnd: () => w.classList.remove('now')})
  if (matchMedia('(max-width:820px)').matches) finding.scrollIntoView({block: 'nearest', behavior: reduce ? 'auto' : 'smooth'})
}

$$('[data-surah]').forEach(b => b.onclick = () => { surah = b.dataset.surah; history.replaceState(null, '', '?surah=' + surah); render() })
render()
