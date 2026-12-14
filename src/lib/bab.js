// Halaman satu bab: panggung animasi per materi, modul interaktif, kuis.
import {gsap, ScrollTrigger, reduce, $, $$, visit, visited, sky, watch} from './site.js'
import {lessons, lessonsOf} from './lessons.js'
import {buildScene} from './scene.js'
import {wire, playerHTML} from './player.js'
import {wheel, makhraj, harakat, quiz} from './modules.js'

const group = +document.body.dataset.group
const canvas = $('#stars')
if (canvas) sky(canvas, watch($('.bab-hero')))

if (!reduce) gsap.timeline({defaults: {ease: 'power3.out'}})
  .from('.bab-glyph', {scale: .5, opacity: 0, filter: 'blur(12px)', duration: 1.2})
  .from('.bab-hero h1, .bab-hero .lead, .toc', {y: 20, opacity: 0, duration: .8, stagger: .1}, '<.2')

// Materi yang sudah pernah dibuka diberi tanda bintang di daftar isi
const markToc = () => $$('.toc a').forEach(a => a.classList.toggle('seen', visited.has(+a.dataset.i)))
markToc()

// Modul yang berdiri sendiri (roda huruf)
$$('[data-wheel]').forEach(box => {
  const run = wheel(box)
  if (!reduce) ScrollTrigger.create({trigger: box, start: 'top 55%', once: true, onEnter: run})
})

// Setiap materi
$$('[data-lesson]').forEach(art => {
  const l = lessons[+art.dataset.lesson]
  const stage = $('.stage', art), sceneEl = $('.scene-box', art)
  let tl = null, run = () => tl?.restart()
  if (l.kind === 'makhraj') run = makhraj(sceneEl)
  else if (l.kind === 'harakat') run = harakat(sceneEl)
  else { tl = buildScene(sceneEl, l); if (reduce) tl.progress(1) }
  const player = $('.player', art)
  const mount = (ref, phrase) => { player.innerHTML = playerHTML(ref, phrase, {slow: !!tl}); wire(player, {ref, phrase, tl, onPlay: () => visit(l.index)}) }
  mount(l.ref, l.phrase)
  $$('[data-extra]', art).forEach(b => b.onclick = () => {
    $$('[data-extra]', art).forEach(x => x.setAttribute('aria-pressed', x === b))
    mount(b.dataset.ref, b.dataset.extra); $('.play', player).click()
  })
  ScrollTrigger.create({trigger: art, start: 'top 60%', once: true, onEnter: () => { visit(l.index); markToc(); if (!reduce) run() }})
  stage.style.setProperty('--c', l.color)
})

$$('[data-quiz]').forEach(box => quiz(box, lessonsOf(group)))

// Tanwin: nun yang bersembunyi
const tw = [{mark: 'عَلَقًا', vowel: 'عَلَقَ', read: '‘alaqan'}, {mark: 'عَلَقٍ', vowel: 'عَلَقِ', read: '‘alaqin'}, {mark: 'عَلَقٌ', vowel: 'عَلَقُ', read: '‘alaqun'}]
const twBox = $('.tanwin-demo')
if (twBox) {
  const [w1, w2] = $$('.word', twBox)
  const show = i => {
    $$('[data-tanwin]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.tanwin === i))
    w1.textContent = tw[i].mark
    w2.innerHTML = `${tw[i].vowel}<span class="hidden-nun">نْ</span>`
    $('.read', twBox).textContent = 'dibaca ' + tw[i].read
    if (!reduce) gsap.timeline().fromTo(w1, {opacity: .3, y: 10}, {opacity: 1, y: 0, duration: .4})
      .fromTo($('.hidden-nun', twBox), {opacity: 0, scale: 2.2, filter: 'blur(10px)'}, {opacity: 1, scale: 1, filter: 'blur(0px)', duration: .7, ease: 'back.out(2)'}, '+=.15')
  }
  $$('[data-tanwin]').forEach(b => b.onclick = () => show(+b.dataset.tanwin))
  show(1)
  ScrollTrigger.create({trigger: twBox, start: 'top 65%', once: true, onEnter: () => show(1)})
}
