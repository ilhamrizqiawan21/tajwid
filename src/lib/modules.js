// Modul interaktif per bab: roda huruf, peta makhraj, harakat, kuis.
import {gsap} from 'gsap'
import pairs from '../pairs.json'
import {lessons} from './lessons.js'
import {buildScene} from './scene.js'
import {playerHTML, wire, markup, sound} from './player.js'
import {play, stop, locate, verseName, playSyllable} from './clip.js'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
export const letters = 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي'
export const names = Object.fromEntries([...letters].map((c, i) => [c,
  'Hamzah Ba Ta Tsa Jim Ha Kha Dal Dzal Ra Zai Sin Syin Shad Dhad Tha Zha Ain Ghain Fa Qaf Kaf Lam Mim Nun Ha Wau Ya'.split(' ')[i]]))

/* ---------- Roda huruf ---------- */
const wheels = {
  nun: {modes: [['ن', 'Nun mati', 'نْ'], ['تنوين', 'Tanwin', null]], rule: c => lessons['ءهعحغخ'.includes(c) ? 3 : 'ينمو'.includes(c) ? 4 : 'لر'.includes(c) ? 5 : c === 'ب' ? 6 : 7]},
  mim: {modes: [['م', 'Mim mati', 'مْ']], rule: c => lessons[c === 'ب' ? 9 : c === 'م' ? 10 : 11]},
  al: {modes: [['ال', 'Alif lam', 'لْ']], rule: c => lessons[lessons[13].letters.includes(c) ? 13 : 14]}
}
export function wheel(box) {
  const cfg = wheels[box.dataset.wheel]
  const own = [...new Set(letters.split('').map(cfg.rule))]
  box.innerHTML = `<div class="wheel-wrap"><div class="wheel" role="group" aria-label="28 huruf hijaiyah"></div>
    <div class="hub">${cfg.modes.length > 1 ? `<div class="mode" role="group" aria-label="Huruf pertama">${cfg.modes.map(([k, t], i) => `<button data-mode="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div>` : `<p class="hub-label">${cfg.modes[0][1]} bertemu…</p>`}
    <div class="hub-scene"></div></div></div>
    <div class="result" aria-live="polite"></div>
    <ul class="legend">${own.map(l => `<li style="--c:${l.color}"><i></i>${l.title} · ${letters.split('').filter(c => cfg.rule(c) === l).length} huruf</li>`).join('')}</ul>`
  const ring = $('.wheel', box)
  let mode = cfg.modes[0][0], picked = null, hubTl
  const buttons = [...letters].map(c => {
    const b = document.createElement('button')
    b.className = 'letter'; b.textContent = c; b.lang = 'ar'
    b.style.setProperty('--c', cfg.rule(c).color)
    b.setAttribute('aria-label', `${names[c]}, ${cfg.rule(c).title}`)
    b.onclick = () => pick(c, true)
    ring.append(b); return b
  })
  const place = () => {
    const width = ring.offsetWidth
    const compact = getComputedStyle(ring).getPropertyValue('--rings').trim() === '2'
    buttons.forEach((b, i) => {
      const inner = compact && i >= 18
      const count = compact ? (inner ? 10 : 18) : buttons.length
      const radius = compact ? width / 2 - (inner ? 73 : 24) : width * .4
      const angle = -Math.PI / 2 - (inner ? i - 18 : i) / count * Math.PI * 2
      b.style.transform = `translate(${Math.cos(angle) * radius}px,${Math.sin(angle) * radius}px)`
    })
  }
  place(); addEventListener('resize', place)
  const theme = document.querySelector('#theme')
  theme?.addEventListener('click', place)
  $$('[data-mode]', box).forEach(b => b.onclick = () => { mode = b.dataset.mode; $$('[data-mode]', box).forEach(x => x.setAttribute('aria-pressed', x === b)); pick(picked, true) })
  function pick(c, run) {
    stop(); picked = c
    hubTl?.kill()
    buttons.forEach(b => b.setAttribute('aria-pressed', b.textContent === c))
    const rule = cfg.rule(c), ex = pairs[mode + c]
    const first = mode === 'تنوين' ? 'ـ' + (ex?.phrase.match(/[ً-ٍ]/)?.[0] || 'ٌ') : cfg.modes.find(m => m[0] === mode)[2]
    hubTl = buildScene($('.hub-scene', box), rule, {a: first, b: c})
    const res = $('.result', box)
    res.style.setProperty('--c', rule.color)
    res.innerHTML = `<h3>${rule.title}</h3><p>${cfg.modes.find(m => m[0] === mode)[1]} bertemu ${names[c]} (<span lang="ar">${c}</span>): ${rule.idea.toLowerCase()}.</p>
      ${ex ? playerHTML(ex.ref, ex.phrase, {slow: false}) : `<p class="note">Lihat contohnya di materi <a href="#${rule.slug}">${rule.title}</a>.</p>`}`
    if (ex) wire(res, {ref: ex.ref, phrase: ex.phrase, tl: hubTl})
    if (run && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(res.children, {opacity: 0, y: 6}, {opacity: 1, y: 0, duration: .26, stagger: .03, ease: 'power2.out', clearProps: 'transform,opacity'})
    }
    if (run) { hubTl.restart(); if (ex && sound.on) $('.play', res).click() } else hubTl.progress(1)
  }
  pick(box.dataset.start || letters[Math.floor(letters.length / 2)], false)
  return {run: () => hubTl?.restart(), destroy: () => {
    removeEventListener('resize', place)
    theme?.removeEventListener('click', place)
    hubTl?.kill()
  }}
}

/* ---------- Peta makhraj ---------- */
const points = [
  ['اوي', 'Al-Jauf (rongga mulut)', 'Rongga mulut dan tenggorokan memberi ruang untuk aliran huruf mad.', 119, 87],
  ['ءه', 'Al-Halq (tenggorokan)', 'Pangkal tenggorokan, dekat pita suara.', 161, 154],
  ['عح', 'Al-Halq (tenggorokan)', 'Bagian tengah tenggorokan.', 158, 129],
  ['غخ', 'Al-Halq (tenggorokan)', 'Bagian tenggorokan yang paling dekat dengan mulut.', 154, 103],
  ['ق', 'Al-Lisan (lidah)', 'Pangkal lidah mendekati langit-langit lunak.', 143, 76],
  ['ك', 'Al-Lisan (lidah)', 'Sedikit lebih ke depan dari tempat keluarnya qaf.', 130, 71],
  ['جشي', 'Al-Lisan (lidah)', 'Tengah lidah berhadapan dengan bagian tengah langit-langit.', 104, 66],
  ['ض', 'Al-Lisan (lidah)', 'Tepi lidah bersentuhan dengan geraham atas.', 94, 68],
  ['ل', 'Al-Lisan (lidah)', 'Tepi depan hingga ujung lidah menyentuh gusi atas.', 79, 72],
  ['ن', 'Al-Lisan (lidah)', 'Ujung lidah menyentuh gusi seri atas. Dengung mengalir melalui hidung.', 73, 73],
  ['ر', 'Al-Lisan (lidah)', 'Ujung lidah sedikit di belakang tempat nun. Hindari getaran berulang.', 81, 78],
  ['طدت', 'Al-Lisan (lidah)', 'Ujung lidah menyentuh pangkal gigi seri atas.', 69, 76],
  ['صزس', 'Al-Lisan (lidah)', 'Ujung lidah dekat gigi seri bawah dengan celah sempit.', 65, 96],
  ['ظذث', 'Al-Lisan (lidah)', 'Ujung lidah bertemu tepi gigi seri atas.', 58, 83],
  ['ف', 'Asy-Syafatain (bibir)', 'Bibir bawah bagian dalam bertemu ujung gigi seri atas.', 53, 88],
  ['بمو', 'Asy-Syafatain (bibir)', 'Tutup kedua bibir untuk ba dan mim. Bulatkan tanpa menutup rapat untuk wau.', 42, 87],
  ['نّمّ', 'Al-Khaisyum (rongga hidung)', 'Rongga hidung menjadi jalur resonansi ghunnah, termasuk nun dan mim bertasydid.', 93, 43]
]
const HEAD = `<g stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" fill="none">
  <path d="M67 6Q52 32 31 51Q20 66 45 66L42 78Q29 85 48 87Q31 94 48 99L49 116Q45 136 86 133Q116 132 121 176 M185 176V72Q182 22 160 6"/>
  <path d="M43 59Q71 52 84 26Q140 16 157 56L167 74 173 156L149 156Q135 122 104 120L57 111 53 91 63 92 64 101Q68 90 92 87Q136 83 148 105L148 82Q143 62 108 60L70 69 64 84 55 83 55 72 45 71M47 87H58M68 60Q107 43 138 59"/>
  <path class="tongue-fill" fill="currentColor" opacity=".16" d="M63 100Q75 83 107 83Q145 83 148 122L106 115Z"/></g>`
export function makhraj(box) {
  box.innerHTML = `<div class="mk"><svg class="head" viewBox="0 0 210 185" role="img" aria-label="Skema alat ucap dari samping">${HEAD}
      <path class="flow" d="M165 170 Q160 120 150 100 Q130 70 100 75 Q70 80 45 85" fill="none"/>
      ${points.map((p, i) => `<circle class="spot" data-p="${i}" cx="${p[3]}" cy="${p[4]}" r="5.5" role="button" tabindex="0" aria-pressed="false" aria-label="${p[1]}: ${p[0].split('').join(' ')}"/>`).join('')}
      <circle class="glow" r="14"/><circle class="dot" r="6"/></svg>
    <div class="mk-info"><h3 class="mk-region"></h3><p class="mk-letters" lang="ar"></p><p class="mk-desc"></p>
      <div class="mk-tiles" dir="rtl">${[...letters].map(c => `<button data-char="${c}" lang="ar" aria-label="${names[c]}">${c}</button>`).join('')}</div>
      <div class="choose"><button data-pt="0">Huruf mad</button><button data-pt="16">Dengung</button></div></div></div>`
  const glow = $('.glow', box), dot = $('.dot', box), flow = $('.flow', box)
  const len = flow.getTotalLength()
  gsap.set(flow, {strokeDasharray: len, strokeDashoffset: len})
  let mkTl = null, touched = false
  const show = (i, c, animate = true) => {
    const p = points[i]
    mkTl?.kill()
    $('.mk-region', box).textContent = p[1]
    $('.mk-letters', box).textContent = p[0].split('').join(' ').replace('ّ ', 'ّ ')
    $('.mk-desc', box).textContent = p[2]
    $$('[data-char]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.char === c))
    $$('[data-pt]', box).forEach(b => b.setAttribute('aria-pressed', !c && +b.dataset.pt === i))
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo($$('.mk-info h3, .mk-info p', box), {opacity: .35, y: 4}, {opacity: 1, y: 0, duration: .26, ease: 'power2.out', clearProps: 'transform,opacity'})
    }
    mkTl = gsap.timeline().set(flow, {strokeDashoffset: len, opacity: 1})
      .to(flow, {strokeDashoffset: 0, duration: .7, ease: 'power1.in'})
      .to([glow, dot], {attr: {cx: p[3], cy: p[4]}, duration: .6, ease: 'power3.out'}, 0)
      .fromTo(glow, {attr: {r: 30}, opacity: .9}, {attr: {r: 14}, opacity: .5, duration: .6}, '-=.2')
      .to(flow, {opacity: 0, duration: .4})
    $$('.spot', box).forEach(s => { const on = +s.dataset.p === i; s.classList.toggle('on', on); s.setAttribute('aria-pressed', on) })
  }
  $$('[data-char]', box).forEach(b => b.onclick = () => { touched = true; const c = b.dataset.char; show(points.findIndex((p, i) => i > 0 && p[0].includes(c)), c, true); if (sound.on) playSyllable(c + 'َ') })
  $$('[data-pt]', box).forEach(b => b.onclick = () => { touched = true; show(+b.dataset.pt, null, true) })
  $$('.spot', box).forEach(s => {
    const pickSpot = () => {
      touched = true
      const i = +s.dataset.p, c = i > 0 && i < 16 ? points[i][0][0] : null
      show(i, c, true)
      if (c && sound.on) playSyllable(c + 'َ')
    }
    s.onclick = pickSpot
    s.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickSpot() } }
  })
  gsap.set([glow, dot], {attr: {cx: points[2][3], cy: points[2][4]}})
  show(2, 'ح', false)
  return () => { if (!touched) show(2, 'ح', true) }
}

/* ---------- Harakat ---------- */
const marks = [['َ', 'Fathah', 'a', 'Garis di atas huruf'], ['ِ', 'Kasrah', 'i', 'Garis di bawah huruf'], ['ُ', 'Dammah', 'u', 'Wau kecil di atas huruf']]
const stems = ['’', 'b', 't', 'ts', 'j', 'ḥ', 'kh', 'd', 'dz', 'r', 'z', 's', 'sy', 'sh', 'dh', 'th', 'zh', '‘', 'gh', 'f', 'q', 'k', 'l', 'm', 'n', 'h', 'w', 'y']
export function harakat(box) {
  let c = 'ب', m = 1, touched = false
  box.innerHTML = `<div class="hk"><div class="hk-stage"><span class="hk-letter" lang="ar"></span><span class="hk-sound"></span></div>
    <div class="choose" role="group" aria-label="Harakat">${marks.map(([g, n], i) => `<button data-m="${i}">${n}</button>`).join('')}</div>
    <div class="mk-tiles" dir="rtl">${[...letters].map(x => `<button data-c="${x}" lang="ar" aria-label="${names[x]}">${x}</button>`).join('')}</div>
    <p class="note" role="status"></p></div>`
  const L = $('.hk-letter', box), S = $('.hk-sound', box)
  const render = async run => {
    $$('[data-m]', box).forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === m))
    $$('[data-c]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c))
    L.textContent = (c === 'ء' ? ['أ', 'إ', 'أ'][m] : c) + marks[m][0]
    S.textContent = stems[letters.indexOf(c)] + marks[m][2]
    $('.note', box).textContent = marks[m][3]
    if (!run) return
    gsap.killTweensOf([L, S])
    gsap.timeline().fromTo(L, {scale: .75, opacity: 0, y: m === 1 ? -16 : 16}, {scale: 1, opacity: 1, y: 0, duration: .42, ease: 'back.out(2)', clearProps: 'transform,opacity'})
      .fromTo(S, {opacity: 0, letterSpacing: '.3em'}, {opacity: 1, letterSpacing: '0em', duration: .42, clearProps: 'letterSpacing,opacity'}, '<.12')
    if (sound.on && !(await playSyllable(c + marks[m][0]))) $('.note', box).textContent = 'Audio tidak tersedia. Coba lagi.'
  }
  $$('[data-m]', box).forEach(b => b.onclick = () => { touched = true; m = +b.dataset.m; render(true) })
  $$('[data-c]', box).forEach(b => b.onclick = () => { touched = true; c = b.dataset.c; render(true) })
  render(false)
  return () => { if (!touched) render(true) }
}

/* ---------- Kuis ---------- */
// Soal dari pasangan huruf (bab nun dan mim) atau dari penggalan materi bab itu sendiri.
export function quiz(box, groupLessons) {
  const kind = box.dataset.quiz
  let pool, choices
  if (kind === 'nun' || kind === 'mim') {
    const cfg = wheels[kind]
    pool = Object.entries(pairs).filter(([k]) => kind === 'mim' ? k[0] === 'م' : k[0] === 'ن' || k.startsWith('تنوين'))
      .map(([k, v]) => ({...v, answer: cfg.rule(k.at(-1)), why: `${k[0] === 'م' ? 'Mim mati' : k[0] === 'ن' ? 'Nun mati' : 'Tanwin'} bertemu ${names[k.at(-1)]}`}))
    choices = [...new Set(pool.map(p => p.answer))].sort((a, b) => a.index - b.index)
  } else {
    pool = groupLessons.filter(l => l.phrase).map(l => ({ref: l.ref, phrase: l.phrase, answer: l, why: l.cause}))
    choices = groupLessons
  }
  let deck = [], streak = 0
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  function ask(animate = false) {
    stop()
    if (!deck.length) deck = shuffle([...pool])
    const q = deck.pop()
    box.innerHTML = `<div class="phrase" lang="ar" dir="rtl">${markup(q.phrase)}</div><p class="cite">${verseName(q.ref)}</p>
      <div class="answers">${choices.map(r => `<button data-r="${r.index}" style="--c:${r.color}">${r.title}</button>`).join('')}</div>
      <div class="feedback" aria-live="polite"></div><div class="streak" aria-label="Benar berturut-turut: ${streak}">${'<i></i>'.repeat(Math.min(streak, 10))}</div>`
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo($$('.phrase, .cite, .answers', box), {opacity: 0, y: 8}, {opacity: 1, y: 0, duration: .28, stagger: .04, ease: 'power2.out', clearProps: 'transform,opacity'})
    }
    $$('.answers button', box).forEach(b => b.onclick = () => {
      const right = +b.dataset.r === q.answer.index
      $$('.answers button', box).forEach(x => { x.disabled = true; if (+x.dataset.r === q.answer.index) x.classList.add('right') })
      if (!right) b.classList.add('wrong')
      streak = right ? streak + 1 : 0
      $('.feedback', box).innerHTML = `<strong>${right ? 'Tepat!' : 'Belum tepat.'}</strong> ${q.why}. Jawabannya ${q.answer.title}.
        <div class="controls"><button class="ghost" data-again>Dengar lagi</button><button class="play" data-next>Soal berikutnya</button></div>`
      $('.streak', box).innerHTML = '<i></i>'.repeat(Math.min(streak, 10))
      const hear = () => sound.on && play({ref: q.ref, range: locate(q.ref, q.phrase)})
      hear()
      $('[data-again]', box).onclick = hear
      $('[data-next]', box).onclick = () => ask(true)
      $('[data-next]', box).focus({preventScroll: true})
      if (right && !matchMedia('(prefers-reduced-motion: reduce)').matches) burst(box, b)
    })
  }
  ask(false)
}
function burst(box, from) {
  const o = box.getBoundingClientRect(), r = from.getBoundingClientRect()
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('i'); s.className = 'burst'
    s.style.left = (r.left - o.left + r.width / 2) + 'px'; s.style.top = (r.top - o.top + r.height / 2) + 'px'
    box.append(s)
    gsap.to(s, {x: gsap.utils.random(-160, 160), y: gsap.utils.random(-140, 40), rotation: gsap.utils.random(-180, 180), scale: gsap.utils.random(.6, 1.6), opacity: 0, duration: 1.1, ease: 'power2.out', onComplete: () => s.remove()})
  }
}
