// Halaman satu bab: panggung animasi per materi, modul interaktif, kuis.
import {gsap, ScrollTrigger, reduce, isClientNav, onPage, onCleanup, $, $$, visit, visited, sky, watch} from './site.js'
import {lessons, lessonsOf} from './lessons.js'
import {buildScene} from './scene.js'
import {wire, playerHTML} from './player.js'
import {wheel, makhraj, harakat, quiz} from './modules.js'

onPage(() => {
  if (!$('[data-lesson]') && !$('[data-wheel]')) return
  const group = +document.body.dataset.group
  const canvas = $('#stars')
  if (canvas) sky(canvas, watch($('.bab-hero')))

  if (!reduce && !isClientNav() && scrollY <= 120) {
    const intro = gsap.timeline({defaults: {ease: 'power3.out'}})
      .fromTo('.bab-glyph', {scale: .7, opacity: 0}, {scale: 1, opacity: 1, duration: .9, clearProps: 'transform,opacity'})
      .fromTo('.bab-hero h1, .bab-hero .lead, .toc', {y: 16, opacity: 0}, {y: 0, opacity: 1, duration: .7, stagger: .09, clearProps: 'transform,opacity'}, '<.15')
    onCleanup(() => intro.kill())
  }
  document.documentElement.classList.add('ready')

  // Materi yang sudah pernah dibuka diberi tanda bintang di daftar isi
  const markToc = () => $$('.toc a').forEach(a => a.classList.toggle('seen', visited.has(+a.dataset.i)))
  markToc()

  // Modul yang berdiri sendiri (roda huruf)
  $$('[data-wheel]').forEach(box => {
    const {run, destroy} = wheel(box)
    onCleanup(destroy)
    if (!reduce) ScrollTrigger.create({trigger: box, start: 'top 55%', once: true, onEnter: run})
  })

  // Semua materi bab dipasang sekaligus agar tinggi halaman stabil dan tautan daftar isi akurat;
  // animasi baru berputar saat bagian masuk layar.
  const initLesson = art => {
    const l = lessons[+art.dataset.lesson]
    const stage = $('.stage', art), sceneEl = $('.scene-box', art)
    let tl = null, run = () => tl?.restart()
    if (l.kind === 'makhraj') run = makhraj(sceneEl)
    else if (l.kind === 'harakat') run = harakat(sceneEl)
    else { tl = buildScene(sceneEl, l); if (reduce) tl.progress(1) }
    onCleanup(() => tl?.kill())
    const player = $('.player', art)
    const mount = (ref, phrase) => { player.innerHTML = playerHTML(ref, phrase, {slow: !!tl}); wire(player, {ref, phrase, tl, onPlay: () => visit(l.index)}) }
    mount(l.ref, l.phrase)
    $$('[data-extra]', art).forEach(b => b.onclick = () => {
      $$('[data-extra]', art).forEach(x => x.setAttribute('aria-pressed', x === b))
      mount(b.dataset.ref, b.dataset.extra); $('.play', player).click()
    })
    ScrollTrigger.create({trigger: art, start: 'top 60%', once: true, onEnter: () => { visit(l.index); markToc(); if (!reduce) run() }})
    stage.style.setProperty('--c', l.color)
  }
  $$('[data-lesson]').forEach(initLesson)

  $$('[data-quiz]').forEach(box => quiz(box, lessonsOf(group)))

  // Tanwin: nun yang bersembunyi
  const tw = [{mark: 'عَلَقًا', vowel: 'عَلَقَ', read: '‘alaqan'}, {mark: 'عَلَقٍ', vowel: 'عَلَقِ', read: '‘alaqin'}, {mark: 'عَلَقٌ', vowel: 'عَلَقُ', read: '‘alaqun'}]
  const twBox = $('.tanwin-demo')
  if (twBox) {
    const [w1, w2] = $$('.word', twBox)
    let twTl = null
    const show = (i, animate = true) => {
      twTl?.kill()
      $$('[data-tanwin]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.tanwin === i))
      w1.textContent = tw[i].mark
      w2.innerHTML = `${tw[i].vowel}<span class="hidden-nun">نْ</span>`
      $('.read', twBox).textContent = 'dibaca ' + tw[i].read
      if (animate && !reduce) twTl = gsap.timeline().fromTo([w1, w2], {opacity: .4, y: 6}, {opacity: 1, y: 0, duration: .32, ease: 'power2.out', clearProps: 'transform,opacity'})
        .fromTo($('.hidden-nun', twBox), {opacity: 0, scale: 1.8, filter: 'blur(6px)'}, {opacity: 1, scale: 1, filter: 'blur(0px)', duration: .55, ease: 'back.out(2)', clearProps: 'transform,opacity,filter'}, '<.1')
    }
    $$('[data-tanwin]').forEach(b => b.onclick = () => show(+b.dataset.tanwin, true))
    show(1, false)
    onCleanup(() => twTl?.kill())
    ScrollTrigger.create({trigger: twBox, start: 'top 65%', once: true, onEnter: () => show(1, true)})
  }

  ScrollTrigger.refresh()
  if (location.hash) {
    const target = $(location.hash)
    if (target) requestAnimationFrame(() => target.scrollIntoView({behavior: 'instant'}))
  }
})
