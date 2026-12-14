import {gsap, reduce, isClientNav, isNavLocked, onPage, onCleanup, $, $$, visited, sky, orbit, tilt, watch} from './site.js'
import {groups, kindColor} from './groups.js'

onPage(() => {
  const orbitBox = $('#orbit')
  if (!orbitBox) return

  const hero = watch($('.hero'))
  sky($('#stars'), hero)
  const palette = Object.values(kindColor)
  orbit(orbitBox, 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي', c => palette[c.charCodeAt(0) % palette.length], hero)
  tilt($('.girih'), hero)

  // Huruf inti bergantian menampilkan lambang tiap bab
  const core = $('#core')
  if (!reduce) {
    if (!isClientNav() && scrollY <= 120) {
      const intro = gsap.timeline({defaults: {ease: 'power3.out'}})
        .fromTo('.core span', {scale: .6, opacity: 0}, {scale: 1, opacity: 1, duration: 1.1, clearProps: 'transform,opacity'})
        .fromTo('.girih', {scale: .72, opacity: 0}, {scale: 1, opacity: 1, duration: 1.3, clearProps: 'scale,opacity'}, '<.08')
        .fromTo('#orbit', {opacity: 0}, {opacity: 1, duration: 1, clearProps: 'opacity'}, '<.25')
        .fromTo('.hero-text > *', {y: 20, opacity: 0}, {y: 0, opacity: 1, duration: .75, stagger: .1, clearProps: 'transform,opacity'}, '<.15')
      onCleanup(() => intro.kill())
    }
    let i = 1, coreTl = null
    const id = setInterval(() => {
      if (!hero()) return
      const g = groups[i++ % groups.length]
      coreTl?.kill()
      coreTl = gsap.timeline().to(core, {opacity: 0, scale: .8, duration: .4})
        .call(() => { core.textContent = g.glyph; core.style.color = g.hue })
        .to(core, {opacity: 1, scale: 1, duration: .6, ease: 'back.out(2)', clearProps: 'transform,opacity'})
    }, 3200)
    onCleanup(() => { clearInterval(id); coreTl?.kill() })
    gsap.to('.visual', {yPercent: -18, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}})
  }

  document.documentElement.classList.add('ready')

  // Menu atas menandai bagian yang sedang dibaca
  const links = {makharij: $('.top nav a[href="/#makharij"]'), tajwid: $('.top nav a[href="/#tajwid"]')}
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || isNavLocked()) return
    Object.entries(links).forEach(([k, a]) => a && (k === e.target.id ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')))
  }), {rootMargin: '-45% 0px -50% 0px'})
  $$('#makharij, #tajwid').forEach(sec => spy.observe(sec))
  const heroSpy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !isNavLocked()) Object.values(links).forEach(a => a?.removeAttribute('aria-current'))
  }), {rootMargin: '-45% 0px -50% 0px'})
  const heroEl = $('.hero')
  if (heroEl) heroSpy.observe(heroEl)
  onCleanup(() => { spy.disconnect(); heroSpy.disconnect() })

  // Bintang kemajuan tiap bab
  $$('[data-lessons]').forEach(a => {
    const ids = a.dataset.lessons.split(',').map(Number)
    const seen = ids.filter(i => visited.has(i)).length
    $$('.ch-stars i', a).forEach((s, k) => s.classList.toggle('on', k < seen))
    if (seen) $('.ch-count', a).textContent = `${seen} dari ${ids.length} materi dibuka`
  })

  // Ayat contoh: kata menyala bergiliran saat terlihat
  if (!reduce) {
    const words = $$('.feature-ayah span')
    const featTl = gsap.timeline({repeat: -1, repeatDelay: 1, paused: true})
      .to(words, {color: '#e9bd55', textShadow: '0 0 18px #e9bd5588', duration: .3, stagger: {each: .6, yoyo: true, repeat: 1}})
    const featEl = $('.feature')
    if (featEl) {
      const featIo = new IntersectionObserver(([e]) => e.isIntersecting ? featTl.play() : featTl.pause())
      featIo.observe(featEl)
      onCleanup(() => { featIo.disconnect(); featTl.kill() })
    }
  }
})
