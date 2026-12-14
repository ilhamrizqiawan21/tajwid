import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {rules, letters, ruleOf, names, example, allExamples} from './data.js'
import {play, stop, locate, words, verseName, canPlay} from './clip.js'

gsap.registerPlugin(ScrollTrigger)
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const color = id => `var(--${id})`
const SHADDA = 'ّ'
let soundOn = true

/* ---------- Suara ---------- */
const soundBtn = $('#sound')
soundBtn.onclick = () => {
  soundOn = !soundOn
  soundBtn.setAttribute('aria-pressed', soundOn)
  soundBtn.title = soundOn ? 'Suara tilawah aktif' : 'Suara tilawah mati'
  if (!soundOn) stop()
}

/* ---------- Hero: langit, bintang girih, orbit 28 huruf ---------- */
const canvas = $('#stars')
const ctx = canvas.getContext('2d')
let dots = []
function sizeSky() {
  const r = devicePixelRatio || 1
  canvas.width = canvas.offsetWidth * r; canvas.height = canvas.offsetHeight * r
  dots = Array.from({length: Math.round(canvas.width * canvas.height / 9000 / r)}, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    s: (Math.random() * 1.4 + .3) * r, p: Math.random() * 6.28, v: Math.random() * .03 + .005
  }))
  drawSky()
}
function drawSky() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  for (const d of dots) {
    ctx.globalAlpha = .25 + .55 * (Math.sin(d.p) * .5 + .5)
    ctx.fillStyle = '#f6dc9a'
    ctx.beginPath(); ctx.arc(d.x, d.y, d.s, 0, 6.28); ctx.fill()
  }
}
sizeSky()
addEventListener('resize', () => { sizeSky(); placeWheel() })

const orbit = $('#orbit')
const glyphs = [...letters].map(c => {
  const s = document.createElement('span')
  s.className = 'glyph'; s.textContent = c
  s.style.color = color(ruleOf(c).id)
  orbit.append(s); return s
})
let spin = 0, heroVisible = true
function drawOrbit() {
  const R = orbit.offsetWidth / 2
  if (!R) return
  glyphs.forEach((g, i) => {
    const a = spin + i / glyphs.length * Math.PI * 2
    const depth = (Math.cos(a) + 1) / 2 // 1 = depan
    gsap.set(g, {x: Math.sin(a) * R, y: Math.cos(a) * R * .3, scale: .5 + .7 * depth, opacity: .18 + .82 * depth, zIndex: Math.round(depth * 100)})
  })
}
drawOrbit()
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting }).observe($('.hero'))
let frame = 0
if (!reduce) {
  gsap.ticker.add(() => {
    if (!heroVisible) return
    spin -= .0022; drawOrbit()
    if (++frame % 3 === 0) { dots.forEach(d => d.p += d.v * 3); drawSky() }
  })
  gsap.to('.girih', {rotation: 360, duration: 240, repeat: -1, ease: 'none'})
  const tiltX = gsap.quickTo('.girih', 'rotationX', {duration: 1.2}), tiltY = gsap.quickTo('.girih', 'rotationY', {duration: 1.2})
  addEventListener('pointermove', e => {
    if (!heroVisible) return
    tiltY((e.clientX / innerWidth - .5) * 24); tiltX((e.clientY / innerHeight - .5) * -24)
  })
  // Satu momen pembuka
  gsap.timeline({defaults: {ease: 'power3.out'}})
    .from('.core span', {scale: .4, opacity: 0, filter: 'blur(14px)', duration: 1.4})
    .from('.girih .star', {scale: .2, opacity: 0, duration: 1.6, stagger: .15}, '<.1')
    .from(orbit, {opacity: 0, duration: 1.2}, '<.4')
    .from('.hero-text > *', {y: 24, opacity: 0, duration: .9, stagger: .12}, '<.2')
  // Nun mengecil dan naik saat halaman digulir
  gsap.to('.visual', {yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}})
}

/* ---------- Tanwin ---------- */
const tw = [
  {mark: 'عَلَقًا', vowel: 'عَلَقَ', read: '‘alaqan'},
  {mark: 'عَلَقٍ', vowel: 'عَلَقِ', read: '‘alaqin'},
  {mark: 'عَلَقٌ', vowel: 'عَلَقُ', read: '‘alaqun'}
]
const words2 = $$('.reveal .word')
function showTanwin(i) {
  $$('[data-tanwin]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.tanwin === i))
  words2[0].innerHTML = `<span class="tw-mark">${tw[i].mark}</span>`
  words2[1].innerHTML = `${tw[i].vowel}<span class="hidden-nun">نْ</span>`
  $('#tw-read').textContent = 'dibaca ' + tw[i].read
  if (reduce) return
  gsap.timeline()
    .fromTo(words2[0], {opacity: .3, y: 10}, {opacity: 1, y: 0, duration: .4})
    .fromTo('.hidden-nun', {opacity: 0, scale: 2.2, filter: 'blur(10px)'}, {opacity: 1, scale: 1, filter: 'blur(0px)', duration: .7, ease: 'back.out(2)'}, '+=.15')
}
$$('[data-tanwin]').forEach(b => b.onclick = () => showTanwin(+b.dataset.tanwin))
showTanwin(1)
ScrollTrigger.create({trigger: '.tanwin', start: 'top 65%', once: true, onEnter: () => showTanwin(1)})

/* ---------- Panggung animasi (dipakai roda, lima hukum, permainan) ---------- */
function sceneHTML(rule, first, next) {
  return `<svg class="waves" viewBox="-60 -48 120 52" aria-hidden="true"><path d="M-18 0 Q0 -12 18 0"/><path d="M-34 -8 Q0 -30 34 -8"/><path d="M-50 -16 Q0 -48 50 -16"/></svg>
  ${rule.id === 'ikhfa' ? '<div class="fog" aria-hidden="true">' + '<i></i>'.repeat(6) + '</div>' : ''}
  ${rule.id === 'iqlab' ? '<svg class="lips" viewBox="0 0 110 40" aria-hidden="true"><path class="up" d="M5 20 Q55 -4 105 20"/><path class="down" d="M5 20 Q55 44 105 20"/></svg>' : ''}
  <div class="pair" lang="ar" aria-hidden="true"><span class="orb nun">${first}</span><span class="wall"></span><span class="orb next">${next}</span></div>
  ${rule.ghunnah ? '<div class="count"><i></i><i></i><span>dengung 2 harakat</span></div>' : '<div class="no-ghunnah">tanpa dengung</div>'}`
}

function buildScene(el, rule, first = 'نْ', next = rule.next) {
  el.style.setProperty('--c', color(rule.id))
  el.innerHTML = sceneHTML(rule, first, next)
  const nun = $('.nun', el), nx = $('.next', el), wall = $('.wall', el)
  const waves = $('.waves', el), arcs = $$('.waves path', el), counts = $$('.count i', el)
  const toward = () => { const a = nun.getBoundingClientRect(), b = nx.getBoundingClientRect(); return (b.left + b.width / 2) - (a.left + a.width / 2) }
  const tl = gsap.timeline({paused: true, defaults: {ease: 'power2.out'}})
  tl.call(() => { nun.textContent = first; nx.textContent = next; counts.forEach(c => c.classList.remove('on')) })
    .set(nun, {x: 0, opacity: 1, scale: 1, filter: 'blur(0px)', color: 'var(--gold)'})
    .set(nx, {opacity: .25, scale: 1})
    .set(waves, {opacity: 0})
  const pulse = k => {
    tl.set(waves, {opacity: 1})
      .fromTo(arcs, {opacity: 0, scale: .5, transformOrigin: '50% 100%'}, {opacity: 1, scale: 1.08, duration: .42, stagger: .07})
      .call(() => counts[k]?.classList.add('on'))
      .to(arcs, {opacity: .15, duration: .25})
  }
  switch (rule.id) {
    case 'izhar':
      tl.to(nun, {scale: 1.22, textShadow: '0 0 30px #e9bd55', duration: .4})
        .to(nun, {scale: 1, textShadow: '0 0 0px #e9bd55', duration: .3})
        .fromTo(wall, {opacity: 0, scaleY: .3}, {opacity: 1, scaleY: 1.3, duration: .3}, '<')
        .to(nx, {opacity: 1, scale: 1.15, duration: .35})
        .to(nx, {scale: 1, duration: .3})
        .to(wall, {opacity: 0, duration: .4}, '<')
      break
    case 'bighunnah':
      tl.to(nun, {x: () => toward() * .85, scale: .6, duration: .65, ease: 'power2.in'})
        .to(nun, {opacity: 0, duration: .15})
        .call(() => { nx.textContent = next + SHADDA })
        .to(nx, {opacity: 1, scale: 1.2, duration: .3}, '<')
      pulse(0); pulse(1)
      tl.to(nx, {scale: 1, duration: .3}).to(waves, {opacity: 0, duration: .3}, '<')
      break
    case 'bilaghunnah':
      tl.to(nun, {x: () => toward() * .9, scale: .5, duration: .35, ease: 'power3.in'})
        .set(nun, {opacity: 0})
        .call(() => { nx.textContent = next + SHADDA })
        .fromTo(nx, {opacity: 1, scale: 1.45}, {scale: 1, duration: .5, ease: 'back.out(3)'})
      break
    case 'iqlab': {
      const lips = $('.lips', el)
      tl.set(lips, {opacity: 0})
        .to(nun, {filter: 'blur(10px)', opacity: 0, scale: .8, duration: .35})
        .call(() => { nun.textContent = 'م' })
        .to(nun, {filter: 'blur(0px)', opacity: 1, scale: .85, color: 'var(--iqlab)', duration: .4})
        .to(lips, {opacity: 1, duration: .2}, '<')
        .fromTo($$('.lips path', el), {y: 0}, {y: (i) => i ? -9 : 9, duration: .35, yoyo: true, repeat: 1})
      pulse(0); pulse(1)
      tl.to(nx, {opacity: 1, duration: .35}).to([lips, waves], {opacity: 0, duration: .3}, '<')
      break
    }
    case 'ikhfa': {
      const fog = $$('.fog i', el)
      tl.to(nun, {opacity: .35, filter: 'blur(4px)', duration: .6})
        .fromTo(fog, {opacity: 0, x: () => gsap.utils.random(-60, 60), y: () => gsap.utils.random(-30, 30), left: () => gsap.utils.random(35, 60) + '%', top: () => gsap.utils.random(25, 55) + '%'},
          {opacity: .35, x: '+=30', duration: .9, stagger: .05}, '<')
      pulse(0); pulse(1)
      tl.to(nx, {opacity: 1, duration: .35}).to(fog, {opacity: 0, duration: .6}, '<')
      break
    }
  }
  return tl
}

/* ---------- Ayat dengan sorotan per kata ---------- */
const markup = s => s.replace('[', '<mark>').replace(']', '</mark>')
function ayahHTML(ref, phrase, full = false) {
  const w = words(ref), range = locate(ref, phrase)
  const pw = phrase.split(' ')
  const from = full ? 0 : Math.max(0, range[0] - 2), to = full ? w.length : Math.min(w.length, range[1] + 2)
  const html = w.slice(from, to).map((t, k) => {
    const i = from + k, inside = i >= range[0] && i < range[1]
    const text = inside && pw.length === range[1] - range[0] ? markup(pw[i - range[0]]) : t
    return `<span class="w${inside ? ' focus' : ''}" data-i="${i}">${text}</span>`
  }).join(' ')
  return (from > 0 ? '… ' : '') + html + (to < w.length ? ' …' : '')
}

/* Tombol putar: potongan audio + animasi yang durasinya disamakan. */
function wire(box, {ref, phrase, tl}) {
  const ayah = $('.ayah', box), note = $('.note', box), btn = $('.play', box)
  const range = locate(ref, phrase)
  const light = i => $$('.w', ayah).forEach(w => w.classList.toggle('now', +w.dataset.i === i))
  const done = () => { btn.removeAttribute('aria-busy'); light(-1) }
  async function listen(full) {
    if (btn.hasAttribute('aria-busy')) { stop(); return }
    note.textContent = ''
    ayah.innerHTML = ayahHTML(ref, phrase, full)
    if (!soundOn) { tl?.timeScale(1).restart(); note.textContent = 'Suara dimatikan. Hanya animasi.'; return }
    btn.setAttribute('aria-busy', 'true')
    const ok = await play({ref, range: full ? null : range, onWord: light, onEnd: done,
      onStart: d => { if (tl && !full) tl.timeScale(Math.max(.45, Math.min(2.2, tl.duration() / Math.max(d, .8)))).restart() }})
    if (!ok) {
      done(); tl?.timeScale(1).restart()
      note.textContent = canPlay(ref) ? 'Audio gagal dimuat. Coba lagi.' : 'Potongan audio ayat ini belum tersedia. Jalankan npm run timing.'
    }
  }
  btn.onclick = () => listen(false)
  $('[data-full]', box)?.addEventListener('click', () => listen(true))
  $('[data-slow]', box)?.addEventListener('click', () => { stop(); tl.timeScale(.45).restart() })
}

const playerHTML = (ref, phrase, slow = true) => `<div class="ayah" lang="ar" dir="rtl">${ayahHTML(ref, phrase)}</div>
  <p class="cite">${verseName(ref)}</p>
  <div class="controls"><button class="play">Dengar penggalan</button>${slow ? '<button class="ghost" data-slow>Gerak lambat</button>' : ''}<button class="ghost" data-full>Ayat lengkap</button></div>
  <p class="note" role="status"></p>`

/* ---------- Roda huruf ---------- */
const wheel = $('#wheel')
let mode = 'ن', picked = 'ش'
const buttons = [...letters].map(c => {
  const b = document.createElement('button')
  b.className = 'letter'; b.textContent = c; b.lang = 'ar'
  b.style.setProperty('--c', color(ruleOf(c).id))
  b.setAttribute('aria-label', `${names[c]}, ${ruleOf(c).name}`)
  b.onclick = () => pick(c, true)
  wheel.append(b); return b
})
function placeWheel() {
  const R = wheel.offsetWidth * .4
  buttons.forEach((b, i) => {
    const a = -Math.PI / 2 - i / buttons.length * Math.PI * 2 // searah urutan hijaiyah dari atas, berlawanan jarum jam (RTL)
    b.style.transform = `translate(${Math.cos(a) * R}px,${Math.sin(a) * R}px)`
  })
}
placeWheel()
$('#legend').innerHTML = rules.map(r => `<li style="--c:${color(r.id)}"><i></i>${r.name} · ${r.letters.length} huruf</li>`).join('')
$$('[data-mode]').forEach(b => b.onclick = () => {
  mode = b.dataset.mode
  $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b))
  pick(picked, true)
})
let hubTl
function pick(c, run) {
  stop()
  picked = c
  buttons.forEach(b => b.setAttribute('aria-pressed', b.textContent === c))
  const rule = ruleOf(c), ex = example(mode, c)
  const tanwin = ex.phrase.match(/[ً-ٍ]/)?.[0] || 'ٌ'
  const first = mode === 'ن' ? 'نْ' : 'ـ' + tanwin
  const hub = $('#hub-scene')
  hubTl = buildScene(hub, rule, first, c)
  const res = $('#result')
  res.style.setProperty('--c', color(rule.id))
  res.innerHTML = `<h3>${rule.name}</h3><p>${mode === 'ن' ? 'Nun mati' : 'Tanwin'} bertemu ${names[c]} (<span lang="ar">${c}</span>): ${rule.idea.toLowerCase()}.</p>
    <div class="stage-lite">${playerHTML(ex.ref, ex.phrase, false)}</div>`
  wire(res, {ref: ex.ref, phrase: ex.phrase, tl: hubTl})
  if (run) { hubTl.restart(); if (soundOn) $('.play', res).click() }
  else hubTl.progress(1)
}
pick('ش', false)
ScrollTrigger.create({trigger: '#roda', start: 'top 55%', once: true, onEnter: () => hubTl.restart()})

/* ---------- Lima hukum ---------- */
const list = $('#rule-list')
rules.forEach(rule => {
  const art = document.createElement('article')
  art.className = 'rule'; art.id = rule.id
  art.style.setProperty('--c', color(rule.id))
  art.innerHTML = `<div class="copy">
      <h3>${rule.name}</h3>
      <p class="idea">${rule.idea}</p>
      <p class="story">${rule.story}</p>
      <p class="how">${rule.how}</p>
      <div class="trigger" lang="ar" aria-label="Huruf pemicu">${[...rule.letters].map(c => `<span title="${names[c]}">${c}</span>`).join('')}</div>
    </div>
    <div class="stage"><div class="scene"></div>${playerHTML(rule.ref, rule.phrase)}</div>`
  list.append(art)
  const tl = buildScene($('.scene', art), rule)
  wire($('.stage', art), {ref: rule.ref, phrase: rule.phrase, tl})
  if (reduce) tl.progress(1)
  else ScrollTrigger.create({trigger: art, start: 'top 60%', once: true, onEnter: () => tl.restart()})
})
// Penanda spektrum bergerak mengikuti hukum yang sedang dibaca
const marker = $('.spectrum i')
const pos = {izhar: 0, ikhfa: 25, iqlab: 50, bighunnah: 75, bilaghunnah: 100}
rules.forEach(r => ScrollTrigger.create({trigger: '#' + r.id, start: 'top 50%', end: 'bottom 50%',
  onToggle: s => s.isActive && gsap.to(marker, {left: pos[r.id] + '%', backgroundColor: color(r.id), duration: .6, ease: 'power3.out'})}))

/* ---------- Permainan tebak hukum ---------- */
const quiz = $('#quiz')
let deck = [], streak = 0
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
function ask() {
  stop()
  if (!deck.length) deck = shuffle([...allExamples])
  const q = deck.pop(), rule = ruleOf(q.letter)
  quiz.innerHTML = `<div class="phrase" lang="ar" dir="rtl">${markup(q.phrase)}</div>
    <p class="cite">${verseName(q.ref)}</p>
    <div class="answers">${rules.map(r => `<button data-r="${r.id}" style="--c:${color(r.id)}">${r.name}</button>`).join('')}</div>
    <div class="feedback" aria-live="polite"></div>
    <div class="streak" aria-label="Benar berturut-turut: ${streak}">${'<i></i>'.repeat(Math.min(streak, 10))}</div>`
  $$('.answers button', quiz).forEach(b => b.onclick = () => {
    const right = b.dataset.r === rule.id
    $$('.answers button', quiz).forEach(x => { x.disabled = true; if (x.dataset.r === rule.id) x.classList.add('right') })
    if (!right) b.classList.add('wrong')
    streak = right ? streak + 1 : 0
    $('.feedback', quiz).innerHTML = `<strong>${right ? 'Tepat!' : 'Belum tepat.'}</strong> ${q.mode === 'ن' ? 'Nun mati' : 'Tanwin'} bertemu ${names[q.letter]}, jadi dibaca ${rule.name}: ${rule.idea.toLowerCase()}.
      <div class="controls"><button class="ghost" id="again">Dengar lagi</button><button class="play" id="next">Soal berikutnya</button></div>`
    $('.streak', quiz).innerHTML = '<i></i>'.repeat(Math.min(streak, 10))
    const hear = () => soundOn && play({ref: q.ref, range: locate(q.ref, q.phrase)})
    hear()
    $('#again').onclick = hear
    $('#next').onclick = ask
    $('#next').focus({preventScroll: true})
    if (right && !reduce) burst(b)
  })
}
function burst(from) {
  const box = quiz.getBoundingClientRect(), r = from.getBoundingClientRect()
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('i'); s.className = 'burst'
    s.style.left = (r.left - box.left + r.width / 2) + 'px'; s.style.top = (r.top - box.top + r.height / 2) + 'px'
    quiz.append(s)
    gsap.to(s, {x: gsap.utils.random(-160, 160), y: gsap.utils.random(-140, 40), rotation: gsap.utils.random(-180, 180), scale: gsap.utils.random(.6, 1.6), opacity: 0, duration: 1.1, ease: 'power2.out', onComplete: () => s.remove()})
  }
}
ask()
