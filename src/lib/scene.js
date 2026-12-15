// Panggung animasi: setiap hukum tajwid digambarkan sebagai peristiwa bunyi.
import {gsap} from 'gsap'

const SHADDA = 'ّ'
const $ = (s, r) => r.querySelector(s)
const $$ = (s, r) => [...r.querySelectorAll(s)]
const WAVES = '<svg class="waves" viewBox="-60 -48 120 52" aria-hidden="true"><path d="M-18 0 Q0 -12 18 0"/><path d="M-34 -8 Q0 -30 34 -8"/><path d="M-50 -16 Q0 -48 50 -16"/></svg>'
const LIPS = '<svg class="lips" viewBox="0 0 110 40" aria-hidden="true"><path class="up" d="M5 20 Q55 -4 105 20"/><path class="down" d="M5 20 Q55 44 105 20"/></svg>'
const count = n => `<div class="count"><span class="dots">${'<i></i>'.repeat(n)}</span><span>dengung ${n} harakat</span></div>`
const orb = (cls, t) => `<span class="orb ${cls}" lang="ar">${t}</span>`

const captions = {
  clear: ['Huruf pertama diucapkan utuh', 'Ada batas yang jelas', 'Huruf berikutnya menyusul'],
  merge: ['Huruf pertama mendekat', 'Lebur seketika', 'Huruf kedua bertasydid, tanpa dengung'],
  mergeG: ['Huruf pertama mendekat', 'Melebur jadi satu huruf bertasydid', 'Dengung dua harakat'],
  transform: ['Bertemu ba', 'Berubah menjadi mim', 'Dengung dua harakat, bibir merapat'],
  hide: ['Mulai memudar', 'Samar sambil berdengung', 'Huruf berikutnya muncul'],
  hum: ['Tasydid: huruf ditahan', 'Dengung mengalir lewat hidung'],
  bounce: ['Makhraj tertutup rapat', 'Dilepas: terdengar pantulan'],
  pause: ['Nun dibaca jelas', 'Suara berhenti sejenak, tanpa ambil napas', 'Lanjut ke huruf berikutnya']
}

/** Bangun panggung di `el` untuk materi `l`. Mengembalikan timeline GSAP yang dijeda. */
export function buildScene(el, l, over = {}) {
  const k = l.kind, a = over.a ?? l.a, b = over.b ?? l.b
  el.classList.add('scene', 'k-' + k)
  el.style.setProperty('--c', l.color)
  const tl = gsap.timeline({paused: true, defaults: {ease: 'power2.out'}})
  const cap = text => tl.call(() => { const c = $('.cap', el); if (c) c.textContent = text })
  const steps = captions[k] || []

  if (['clear', 'merge', 'mergeG', 'transform', 'hide'].includes(k)) {
    const ghunnah = k === 'mergeG' || k === 'transform' || k === 'hide'
    el.innerHTML = `${WAVES}${k === 'hide' ? '<div class="fog" aria-hidden="true">' + '<i></i>'.repeat(6) + '</div>' : ''}${k === 'transform' ? LIPS : ''}
      <div class="pair" aria-hidden="true">${orb('one', a)}<span class="wall"></span>${orb('two', b)}</div>
      ${ghunnah ? count(2) : '<div class="tag">tanpa dengung</div>'}<p class="cap"></p>`
    const one = $('.one', el), two = $('.two', el), wall = $('.wall', el), waves = $('.waves', el), arcs = $$('.waves path', el), dots = $$('.dots i', el)
    const toward = () => { const p = one.getBoundingClientRect(), q = two.getBoundingClientRect(); return (q.left + q.width / 2) - (p.left + p.width / 2) }
    const pulse = i => tl.set(waves, {opacity: 1})
      .fromTo(arcs, {opacity: 0, scale: .5, transformOrigin: '50% 100%'}, {opacity: 1, scale: 1.08, duration: .42, stagger: .07})
      .call(() => dots[i]?.classList.add('on')).to(arcs, {opacity: .15, duration: .25})
    tl.call(() => { one.textContent = a; two.textContent = b; dots.forEach(d => d.classList.remove('on')) })
      .set(one, {x: 0, opacity: 1, scale: 1, filter: 'blur(0px)', color: 'var(--gold)'}).set(two, {opacity: .25, scale: 1}).set(waves, {opacity: 0})
    cap(steps[0])
    if (k === 'clear') {
      tl.to(one, {scale: 1.22, textShadow: '0 0 26px color-mix(in srgb, var(--gold) 70%, transparent)', duration: .4}).to(one, {scale: 1, textShadow: '0 0 0px transparent', duration: .3})
        .fromTo(wall, {opacity: 0, scaleY: .3}, {opacity: 1, scaleY: 1.3, duration: .3}, '<')
      cap(steps[1])
      tl.to(two, {opacity: 1, scale: 1.15, duration: .35}).to(two, {scale: 1, duration: .3}).to(wall, {opacity: 0, duration: .4}, '<')
      cap(steps[2])
    } else if (k === 'merge' || k === 'mergeG') {
      tl.to(one, {x: () => toward() * .85, scale: .6, duration: k === 'merge' ? .35 : .65, ease: 'power2.in'}).to(one, {opacity: 0, duration: .12})
        .call(() => { two.textContent = b + SHADDA })
      cap(steps[1])
      tl.fromTo(two, {opacity: 1, scale: 1.4}, {scale: 1, duration: .5, ease: 'back.out(3)'}, '<')
      if (k === 'mergeG') { cap(steps[2]); pulse(0); pulse(1); tl.to(waves, {opacity: 0, duration: .3}) } else cap(steps[2])
    } else if (k === 'transform') {
      const lips = $('.lips', el)
      tl.set(lips, {opacity: 0})
        .to(two, {opacity: 1, duration: .35})
        .to(one, {x: () => toward() * .18, duration: .4})
        .to(one, {filter: 'blur(10px)', opacity: 0, scale: .8, duration: .35})
        .call(() => { one.textContent = l.to || 'م' })
      cap(steps[1])
      tl.to(one, {filter: 'blur(0px)', opacity: 1, scale: .95, color: 'var(--c)', duration: .4}).to(lips, {opacity: 1, duration: .2}, '<')
        .fromTo($$('.lips path', el), {y: 0}, {y: i => i ? -9 : 9, duration: .35, yoyo: true, repeat: 1})
      cap(steps[2]); pulse(0); pulse(1)
      tl.to([lips, waves], {opacity: 0, duration: .3}).to(two, {scale: 1.15, duration: .2, yoyo: true, repeat: 1})
    } else {
      const fog = $$('.fog i', el)
      tl.to(one, {opacity: .35, filter: 'blur(4px)', duration: .6})
        .fromTo(fog, {opacity: 0, x: () => gsap.utils.random(-60, 60), y: () => gsap.utils.random(-30, 30), left: () => gsap.utils.random(35, 60) + '%', top: () => gsap.utils.random(25, 55) + '%'},
          {opacity: .35, x: '+=30', duration: .9, stagger: .05}, '<')
      cap(steps[1]); pulse(0); pulse(1); cap(steps[2])
      tl.to(two, {opacity: 1, duration: .35}).to(fog, {opacity: 0, duration: .6}, '<')
    }
    return tl
  }

  if (k === 'hum') {
    el.innerHTML = `${WAVES}<div class="pair" aria-hidden="true">${orb('one', a)}</div>${count(2)}<p class="cap"></p>`
    const one = $('.one', el), waves = $('.waves', el), arcs = $$('.waves path', el), dots = $$('.dots i', el)
    tl.call(() => dots.forEach(d => d.classList.remove('on'))).set(waves, {opacity: 0}).set(one, {scale: 1})
    cap(steps[0]); tl.to(one, {scale: 1.12, textShadow: '0 0 26px color-mix(in srgb, var(--c) 65%, transparent)', duration: .4})
    cap(steps[1])
    for (const i of [0, 1]) tl.set(waves, {opacity: 1}).fromTo(arcs, {opacity: 0, scale: .5, transformOrigin: '50% 100%'}, {opacity: 1, scale: 1.1, duration: .45, stagger: .08})
      .to(one, {scale: 1.18, duration: .2}, '<').to(one, {scale: 1.1, duration: .25}).call(() => dots[i].classList.add('on'))
    tl.to(one, {scale: 1, textShadow: '0 0 0px transparent', duration: .4}).to(waves, {opacity: 0, duration: .3}, '<')
    return tl
  }

  if (k === 'weight') {
    const [hl, ll] = l.labels
    el.innerHTML = `<div class="pair split" aria-hidden="true">
        <figure class="w-heavy${l.focus === 'light' ? ' dim' : ''}">${orb('one', l.heavy)}<svg class="tongue" viewBox="0 0 120 40"><path d="M5 35 Q60 -5 115 35"/></svg><figcaption>${hl}</figcaption></figure>
        <figure class="w-light${l.focus === 'heavy' ? ' dim' : ''}">${orb('two', l.light)}<svg class="tongue" viewBox="0 0 120 40"><path d="M5 35 Q60 25 115 35"/></svg><figcaption>${ll}</figcaption></figure>
      </div><p class="cap"></p>`
    const one = $('.one', el), two = $('.two', el), t1 = $('.w-heavy .tongue', el), t2 = $('.w-light .tongue', el)
    tl.set([one, two], {scale: 1}).set([t1, t2], {y: 10, opacity: 0})
    cap('Tebal: pangkal lidah naik, rongga mulut penuh')
    tl.to(t1, {y: -6, opacity: 1, duration: .5}).to(one, {scale: 1.22, textShadow: '0 0 24px color-mix(in srgb, var(--c) 60%, transparent)', duration: .5}, '<').to(one, {scale: 1.08, duration: .3})
    cap('Tipis: pangkal lidah turun, bunyi ringan')
    tl.to(t2, {y: 6, opacity: 1, duration: .5}).to(two, {scale: .92, opacity: .85, duration: .5}, '<').to(two, {scale: 1, opacity: 1, duration: .3})
    return tl
  }

  if (k === 'bounce') {
    el.innerHTML = `<div class="pair" aria-hidden="true">${orb('one', a)}</div><div class="ring"></div><div class="ring r2"></div><div class="tag">${l.big ? 'pantulan kuat' : 'pantulan ringan'}</div><p class="cap"></p>`
    const one = $('.one', el), rings = $$('.ring', el), h = l.big ? 46 : 22
    tl.set(one, {y: 0, scaleY: 1}).set(rings, {opacity: 0, scale: .4})
    cap(steps[0]); tl.to(one, {scaleY: .82, scaleX: 1.12, duration: .35, transformOrigin: '50% 100%'})
    cap(steps[1])
    tl.to(one, {y: -h, scaleY: 1.08, scaleX: .95, duration: .22, ease: 'power2.out'})
      .to(rings[0], {opacity: .9, scale: 1.4, duration: .5}, '<').to(rings[0], {opacity: 0, duration: .3})
      .to(one, {y: 0, scaleY: 1, scaleX: 1, duration: .45, ease: 'bounce.out'}, '<-.25')
    if (l.big) tl.to(rings[1], {opacity: .7, scale: 1.8, duration: .6}, '<').to(rings[1], {opacity: 0, duration: .3})
    return tl
  }

  if (k === 'stretch') {
    const beats = l.beats?.length ? l.beats : [2]
    el.innerHTML = `<div class="pair" aria-hidden="true"><span class="orb one word" lang="ar"></span></div>
      <div class="ribbon"><i></i></div>
      <div class="count beats"><span class="dots"></span><span class="lbl"></span></div>
      ${beats.length > 1 ? `<div class="choose" role="group" aria-label="Panjang bacaan">${beats.map((n, i) => `<button data-beat="${n}" aria-pressed="${i === 0}">${n} harakat</button>`).join('')}</div>` : ''}<p class="cap"></p>`
    const word = $('.word', el), ribbon = $('.ribbon i', el), dotsBox = $('.beats .dots', el), lbl = $('.beats .lbl', el)
    let n = beats[0]
    const draw = t => { word.textContent = l.ribbon ? l.pre : l.pre + 'ـ'.repeat(t) + l.post }
    const make = () => {
      tl.clear()
      dotsBox.innerHTML = '<i></i>'.repeat(n); lbl.textContent = `${n} harakat`
      const dots = $$('i', dotsBox)
      tl.call(() => { draw(0); dots.forEach(d => d.classList.remove('on')) }).set(ribbon, {scaleX: 0})
      cap('Huruf mad: tahan vokalnya')
      for (let i = 0; i < n; i++) tl.call(() => { draw(Math.round((i + 1) * 4 / n * (n / 2))); dots[i].classList.add('on') }, null, '+=.38')
        .to(ribbon, {scaleX: (i + 1) / 6, duration: .36, ease: 'none'}, '<')
      cap(`Selesai: ${n} ketukan yang rata`)
    }
    make(); draw(0)
    $$('[data-beat]', el).forEach(bt => bt.onclick = () => {
      n = +bt.dataset.beat; $$('[data-beat]', el).forEach(x => x.setAttribute('aria-pressed', x === bt)); make(); tl.restart()
    })
    return tl
  }

  if (k === 'states') {
    el.innerHTML = `<div class="pair" aria-hidden="true"><span class="orb one word" lang="ar"></span></div>
      <p class="latin"></p><div class="choose" role="group" aria-label="Pilih keadaan">${l.states.map((s, i) => `<button data-state="${i}" aria-pressed="${i === 0}">${s.label}</button>`).join('')}</div><p class="cap" aria-live="polite"></p>`
    const word = $('.word', el), latin = $('.latin', el)
    let cur = 0, stTl = null
    const show = i => {
      const s = l.states[i]
      cur = i
      stTl?.kill()
      $$('[data-state]', el).forEach(x => x.setAttribute('aria-pressed', +x.dataset.state === i))
      stTl = gsap.timeline().to([word, latin], {opacity: 0, filter: 'blur(6px)', duration: .16})
        .call(() => { word.textContent = s.glyph; latin.textContent = s.read; $('.cap', el).textContent = s.note })
        .to([word, latin], {opacity: 1, filter: 'blur(0px)', duration: .32, clearProps: 'filter,opacity'})
        .fromTo(word, {scale: 1.1}, {scale: 1, duration: .45, ease: 'back.out(2)', clearProps: 'transform'}, '<')
    }
    $$('[data-state]', el).forEach(x => x.onclick = () => show(+x.dataset.state))
    word.textContent = l.states[0].glyph; latin.textContent = l.states[0].read; $('.cap', el).textContent = l.states[0].note
    tl.call(() => show(0)).to({}, {duration: 1.2}).call(() => l.states[1] && show(1)).to({}, {duration: 1.4}).call(() => show(cur))
    return tl
  }

  if (k === 'signs') {
    el.innerHTML = `<div class="signs">${l.signs.map(([g, m]) => `<div class="sign"><b lang="ar">${g}</b><span>${m}</span></div>`).join('')}</div>`
    tl.fromTo($$('.sign', el), {opacity: 0, y: 14, scale: .9}, {opacity: 1, y: 0, scale: 1, duration: .45, stagger: .12})
      .fromTo($$('.sign b', el), {textShadow: '0 0 0px transparent'}, {textShadow: '0 0 18px color-mix(in srgb, var(--c) 60%, transparent)', duration: .4, stagger: .12, yoyo: true, repeat: 1}, '<.2')
    return tl
  }

  if (k === 'round' || k === 'soft' || k === 'tilt') {
    el.innerHTML = `${k === 'round' ? LIPS : ''}<div class="pair" aria-hidden="true">${k === 'soft' ? orb('one', a) + '<span class="wall"></span>' + orb('two', b) : orb('one', a)}</div>
      ${k === 'tilt' ? '<div class="slide"><span>a</span><i></i><span>i</span></div>' : ''}<p class="cap"></p>`
    const one = $('.one', el)
    if (k === 'round') {
      const lips = $('.lips', el), up = $('.lips .up', el), down = $('.lips .down', el)
      tl.set(lips, {opacity: 0, scaleX: 1}).set(one, {opacity: 1})
      cap('Huruf diucapkan, lalu sukun')
      tl.to(one, {scale: 1.12, duration: .3}).to(one, {scale: 1, duration: .3}).to(lips, {opacity: 1, duration: .2})
      cap('Bibir membulat sesaat, tanpa suara u')
      tl.to(lips, {scaleX: .55, transformOrigin: '50% 50%', duration: .45}).to(up, {y: -5, duration: .45}, '<').to(down, {y: 5, duration: .45}, '<')
        .to(lips, {scaleX: 1, duration: .4, delay: .3}).to([up, down], {y: 0, duration: .4}, '<').to(lips, {opacity: 0, duration: .3})
    } else if (k === 'soft') {
      const two = $('.two', el)
      tl.set(two, {opacity: 1, filter: 'blur(0px)'})
      cap('Hamzah pertama dibaca penuh')
      tl.to(one, {scale: 1.15, duration: .3}).to(one, {scale: 1, duration: .3})
      cap('Hamzah kedua diperhalus, di antara hamzah dan alif')
      tl.to(two, {opacity: .5, filter: 'blur(3px)', scale: .9, duration: .6})
    } else {
      const knob = $('.slide i', el)
      tl.set(knob, {left: '0%'})
      cap('Vokal a setelah ra')
      tl.to(one, {scale: 1.1, duration: .3})
      cap('Condong ke arah e, tidak sampai i')
      tl.to(knob, {left: '50%', duration: .8, ease: 'power1.inOut'}).to(one, {scale: 1, duration: .3})
    }
    return tl
  }

  if (k === 'bridge') {
    el.innerHTML = `<div class="pair" aria-hidden="true"><span class="orb one word" lang="ar">${l.text}</span><span class="fly" lang="ar">${l.mark}</span></div><p class="latin">${l.latin}</p><p class="cap"></p>`
    const fly = $('.fly', el), latin = $('.latin', el)
    tl.set(fly, {opacity: 0, y: -60, x: 40}).set(latin, {opacity: 0})
    cap('Dua bunyi mati bertemu atau harakat berpindah')
    tl.to(fly, {opacity: 1, y: 0, x: 0, duration: .7, ease: 'back.out(1.6)'})
    cap('Kasrah menjembatani, bacaan menjadi lancar')
    tl.to(fly, {scale: 1.4, duration: .2}).to(fly, {scale: 1, duration: .25}).to(latin, {opacity: 1, duration: .4})
    return tl
  }

  if (k === 'pause') {
    el.innerHTML = `<div class="pair" aria-hidden="true">${orb('one', a)}<span class="hold"><i></i></span>${orb('two', b)}</div><div class="tag">saktah: tanpa napas</div><p class="cap"></p>`
    const one = $('.one', el), two = $('.two', el), bar = $('.hold i', el)
    tl.set(two, {opacity: .25}).set(bar, {scaleX: 0})
    cap(steps[0]); tl.to(one, {scale: 1.18, duration: .3}).to(one, {scale: 1, duration: .25})
    cap(steps[1]); tl.to(bar, {scaleX: 1, duration: .8, ease: 'none'})
    cap(steps[2]); tl.to(two, {opacity: 1, scale: 1.1, duration: .3}).to(two, {scale: 1, duration: .25})
    return tl
  }

  if (k === 'sequence') {
    el.innerHTML = `<div class="seq" lang="ar">${l.parts.map((p, i) => `${i ? '<span class="joint"></span>' : ''}<span class="part">${p}</span>`).join('')}</div>
      <div class="choose" role="group" aria-label="Cara membaca">${l.ways.map(([t], i) => `<button data-way="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
      ${l.banned ? `<p class="banned">${l.banned}</p>` : ''}<p class="cap" aria-live="polite"></p>`
    const parts = $$('.part', el), joints = $$('.joint', el)
    let way = 0
    const make = () => {
      tl.clear()
      const [name, cut] = l.ways[way]
      tl.call(() => { joints.forEach((j, i) => { j.className = 'joint ' + (cut[i] ? 'stop' : 'link') }); $('.cap', el).textContent = name }).set(parts, {opacity: .3})
      parts.forEach((p, i) => {
        tl.to(p, {opacity: 1, duration: .4})
        if (i < joints.length) tl.fromTo(joints[i], {scale: .3}, {scale: 1, duration: .3, ease: 'back.out(3)'}, cut[i] ? '+=.35' : '<')
      })
    }
    make()
    $$('[data-way]', el).forEach(x => x.onclick = () => { way = +x.dataset.way; $$('[data-way]', el).forEach(y => y.setAttribute('aria-pressed', y === x)); make(); tl.restart() })
    return tl
  }

  el.innerHTML = ''
  return tl
}
