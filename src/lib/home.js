import {gsap, reduce, $, $$, visited, sky, orbit, tilt, watch} from './site.js'
import {groups} from './lessons.js'
import {kindColor} from './lessons.js'

const hero = watch($('.hero'))
sky($('#stars'), hero)
const palette = Object.values(kindColor)
orbit($('#orbit'), 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي', c => palette[c.charCodeAt(0) % palette.length], hero)
tilt($('.girih'), hero)

// Huruf inti bergantian menampilkan lambang tiap bab
const core = $('#core')
if (!reduce) {
  gsap.timeline({defaults: {ease: 'power3.out'}})
    .from('.core span', {scale: .4, opacity: 0, filter: 'blur(14px)', duration: 1.4})
    .from('.girih .star', {scale: .2, opacity: 0, duration: 1.6, stagger: .15}, '<.1')
    .from('#orbit', {opacity: 0, duration: 1.2}, '<.4')
    .from('.hero-text > *', {y: 24, opacity: 0, duration: .9, stagger: .12}, '<.2')
  let i = 1
  setInterval(() => {
    if (!hero()) return
    const g = groups[i++ % groups.length]
    gsap.timeline().to(core, {opacity: 0, filter: 'blur(12px)', scale: .8, duration: .4})
      .call(() => { core.textContent = g.glyph; core.style.color = g.hue })
      .to(core, {opacity: 1, filter: 'blur(0px)', scale: 1, duration: .6, ease: 'back.out(2)'})
  }, 3200)
  gsap.to('.visual', {yPercent: -18, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}})
}

// Bintang kemajuan tiap bab
$$('[data-lessons]').forEach(a => {
  const ids = a.dataset.lessons.split(',').map(Number)
  const seen = ids.filter(i => visited.has(i)).length
  $$('.ch-stars i', a).forEach((s, k) => s.classList.toggle('on', k < seen))
  if (seen) $('.ch-count', a).textContent = `${seen} dari ${ids.length} materi dibuka`
})

// Ayat contoh: kata menyala bergiliran
if (!reduce) {
  const words = $$('.feature-ayah span')
  gsap.timeline({repeat: -1, repeatDelay: 1}).to(words, {color: '#e9bd55', textShadow: '0 0 18px #e9bd5588', duration: .3, stagger: {each: .6, yoyo: true, repeat: 1}})
}
