// Bagian bersama semua halaman: tombol suara, langit berbintang, orbit huruf 3D, transisi navigasi, catatan materi.
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {sound} from './player.js'
import {stop} from './clip.js'

gsap.registerPlugin(ScrollTrigger)
export {gsap, ScrollTrigger}
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]

let navigated = false
export const isClientNav = () => navigated

const cleanups = []
export const onCleanup = fn => cleanups.push(fn)
function runCleanups() {
  while (cleanups.length) { try { cleanups.pop()() } catch {} }
  ScrollTrigger.getAll().forEach(t => t.kill())
  stop()
}

export function onPage(fn) {
  let lastBody = null
  const run = () => {
    if (lastBody === document.body) return
    lastBody = document.body
    fn()
  }
  document.addEventListener('astro:page-load', run)
  if (document.readyState !== 'loading') queueMicrotask(run)
}

const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f } catch { return f } }
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
export const visited = new Set(read('tajwid.visited', []))
export function visit(i) { if (!visited.has(i)) { visited.add(i); put('tajwid.visited', [...visited]) } }

sound.on = read('tajwid.sound', true)
const btn = $('#sound')
if (btn) {
  const show = () => { btn.setAttribute('aria-pressed', sound.on); btn.title = sound.on ? 'Suara tilawah aktif' : 'Suara tilawah mati' }
  show()
  btn.onclick = () => { sound.on = !sound.on; put('tajwid.sound', sound.on); show(); if (!sound.on) stop() }
}

const header = $('.top')
export const syncTop = () => { if (header) header.classList.toggle('scrolled', scrollY > 24) }
if (header) {
  syncTop()
  addEventListener('scroll', syncTop, {passive: true})
}

let navLockUntil = 0
export const isNavLocked = () => performance.now() < navLockUntil

export function syncNav() {
  const links = {
    makharij: $('.top nav a[href="/#makharij"]'),
    tajwid: $('.top nav a[href="/#tajwid"]'),
    bedah: $('.top nav a[href="/bedah-ayat/"]')
  }
  const set = (key, val = 'page') => Object.entries(links).forEach(([k, a]) => {
    if (!a) return
    if (k === key) a.setAttribute('aria-current', val)
    else a.removeAttribute('aria-current')
  })
  const path = location.pathname
  const group = document.body.dataset.group
  if (path.startsWith('/bedah-ayat')) set('bedah', 'page')
  else if (group !== undefined && group !== '') set(+group === 0 ? 'makharij' : 'tajwid', 'page')
  else if (path === '/') {
    if (location.hash === '#makharij') set('makharij', 'location')
    else if (location.hash === '#tajwid') set('tajwid', 'location')
    else set(null)
  } else set(null)
}

/* Gulir halus dengan kurva cubic-in-out yang bisa dibatalkan langsung oleh interaksi pengguna */
let scrollRaf = 0
export function smoothScrollTo(targetOrY, duration = 560) {
  cancelAnimationFrame(scrollRaf)
  let destY = 0
  if (typeof targetOrY === 'number') destY = targetOrY
  else if (targetOrY instanceof Element) {
    const margin = parseFloat(getComputedStyle(targetOrY).scrollMarginTop) || 0
    destY = Math.max(0, targetOrY.getBoundingClientRect().top + scrollY - margin)
  }
  const maxY = Math.max(0, document.documentElement.scrollHeight - innerHeight)
  destY = Math.min(destY, maxY)
  if (reduce) { scrollTo({top: destY, behavior: 'instant'}); return }
  const startY = scrollY
  const delta = destY - startY
  if (Math.abs(delta) < 2) return
  const t0 = performance.now()
  const cancel = () => { cancelAnimationFrame(scrollRaf); scrollRaf = 0 }
  addEventListener('wheel', cancel, {passive: true, once: true})
  addEventListener('touchstart', cancel, {passive: true, once: true})
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  const step = now => {
    const p = Math.min(1, (now - t0) / duration)
    scrollTo({top: startY + delta * ease(p), behavior: 'instant'})
    if (p < 1) scrollRaf = requestAnimationFrame(step)
    else {
      scrollRaf = 0
      removeEventListener('wheel', cancel)
      removeEventListener('touchstart', cancel)
    }
  }
  scrollRaf = requestAnimationFrame(step)
}

/* Intersepsi tautan dalam halaman (menu beranda & daftar isi bab) agar gulir selalu lembut */
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
  const a = e.target instanceof Element ? e.target.closest('a') : null
  if (!a) return
  const url = new URL(a.href, location.href)
  if (url.origin !== location.origin) return

  if (a.classList.contains('home') && location.pathname === '/') {
    e.preventDefault()
    navLockUntil = performance.now() + 700
    if (location.hash) history.pushState(null, '', '/')
    syncNav()
    smoothScrollTo(0)
    return
  }

  if (url.pathname === location.pathname && url.hash) {
    const target = $(url.hash)
    if (!target) return
    e.preventDefault()
    if (url.pathname === '/' && (url.hash === '#makharij' || url.hash === '#tajwid')) {
      navLockUntil = performance.now() + 800
      const key = url.hash.slice(1)
      $$('.top nav a').forEach(x => {
        if (x.getAttribute('href') === '/#' + key) x.setAttribute('aria-current', 'location')
        else x.removeAttribute('aria-current')
      })
    }
    history.pushState(null, '', url.pathname + url.search + url.hash)
    smoothScrollTo(target)
  }
}, true)

document.addEventListener('astro:before-swap', () => {
  navigated = true
  cancelAnimationFrame(scrollRaf)
  runCleanups()
})

document.addEventListener('astro:after-swap', () => {
  document.documentElement.classList.add('vt', 'ready')
  if (location.hash) {
    const target = $(location.hash)
    if (target) {
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
      scrollTo({top: Math.max(0, target.getBoundingClientRect().top + scrollY - margin), behavior: 'instant'})
    }
  }
  syncNav()
  syncTop()
  const canvas = $('#stars')
  if (canvas) sky(canvas)
})

addEventListener('pagehide', stop)

/* Langit galaksi & bintang (lapis statis di kanvas cadangan + hanyutan pelan, kedip, dan bintang jatuh tipis) */
export function sky(canvas) {
  if (!canvas || canvas.dataset.sky) return
  canvas.dataset.sky = '1'
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const layer = document.createElement('canvas')
  const lctx = layer.getContext('2d')
  let stars = [], glints = [], lastW = 0, lastH = 0, r = 1
  let age = 0, nextMeteor = 2.2, meteor = null

  const tints = ['#f4ecd8', '#f4ecd8', '#f6dc9a', '#b9c4e4', '#7fb6f2', '#8fe3d8']
  const pick = () => tints[(Math.random() * tints.length) | 0]
  const wrap = (v, m) => ((v % m) + m) % m

  const galacticPoint = (w, h, bandBias = .62) => {
    if (Math.random() > bandBias) return [Math.random() * w, Math.random() * h]
    const t = Math.random() * 1.2 - .1
    const spread = ((Math.random() + Math.random() + Math.random()) / 3 - .5) * .56
    const cx = t * w - spread * h * .35
    const cy = (1 - t * .72 - .14) * h + spread * h * .9
    return [(cx + w) % w, (cy + h) % h]
  }

  const paintStatic = (w, h, area) => {
    layer.width = w
    layer.height = h
    lctx.clearRect(0, 0, w, h)

    lctx.strokeStyle = 'rgba(185, 196, 228, 0.11)'
    lctx.lineWidth = Math.max(.8, .85 * r)
    const anchors = [[.13, .2], [.83, .24], [.19, .76], [.85, .79]]
    for (const [ax, ay] of anchors) {
      const pts = Array.from({length: 4}, (_, k) => [
        (ax + (k - 1.5) * .045 + (Math.random() - .5) * .03) * w,
        (ay + Math.sin(k * 1.6) * .038 + (Math.random() - .5) * .025) * h
      ])
      lctx.beginPath()
      pts.forEach(([x, y], i) => i ? lctx.lineTo(x, y) : lctx.moveTo(x, y))
      lctx.stroke()
      for (const [x, y] of pts) {
        lctx.fillStyle = '#f6dc9a'
        lctx.globalAlpha = .45
        lctx.beginPath()
        lctx.arc(x, y, 1.45 * r, 0, 6.28)
        lctx.fill()
      }
    }

    const dustCount = Math.min(620, Math.max(220, Math.round(area / 2200)))
    for (let i = 0; i < dustCount; i++) {
      const [x, y] = galacticPoint(w, h, .68)
      const rad = (Math.random() * .6 + .45) * r
      lctx.fillStyle = pick()
      lctx.globalAlpha = .16 + Math.random() * .22
      lctx.beginPath()
      lctx.arc(x, y, rad, 0, 6.28)
      lctx.fill()
    }
    lctx.globalAlpha = 1
  }

  const build = (force = false) => {
    r = Math.min(devicePixelRatio || 1, 2)
    const cssW = canvas.offsetWidth || innerWidth
    const cssH = canvas.offsetHeight || innerHeight
    if (!force && lastW && Math.abs(cssW - lastW) < 2 && Math.abs(cssH - lastH) < 2) return
    lastW = cssW; lastH = cssH
    const w = Math.round(cssW * r), h = Math.round(cssH * r), area = cssW * cssH
    canvas.width = w; canvas.height = h
    paintStatic(w, h, area)

    const count = Math.min(220, Math.max(85, Math.round(area / 6200)))
    stars = Array.from({length: count}, () => {
      const [x, y] = galacticPoint(w, h, .55)
      const depth = Math.random()
      return {
        x, y,
        s: (depth * .8 + .7) * r,
        p: Math.random() * 6.28,
        v: .65 + Math.random() * 1.15,
        spd: (3.2 + depth * 5.2) * r,
        par: .02 + depth * .035,
        base: .22 + Math.random() * .18,
        amp: .14 + Math.random() * .22,
        c: pick()
      }
    })

    const glintCount = Math.min(12, Math.max(5, Math.round(cssW / 150)))
    glints = Array.from({length: glintCount}, () => {
      const [x, y] = galacticPoint(w, h, .6)
      return {
        x, y,
        s: (Math.random() * 1.8 + 2.6) * r,
        p: Math.random() * 6.28,
        v: .55 + Math.random() * .7,
        rot: Math.random() * 1.57,
        rv: (Math.random() - .5) * .16,
        spd: (4.8 + Math.random() * 4.5) * r,
        par: .045,
        c: Math.random() > .35 ? '#f6dc9a' : '#f4ecd8'
      }
    })
    draw()
  }

  const spawnMeteor = (w, h) => {
    const rightToLeft = Math.random() > .45
    const x0 = (rightToLeft ? .48 + Math.random() * .44 : .08 + Math.random() * .44) * w
    const y0 = (.06 + Math.random() * .38) * h
    const dist = (.16 + Math.random() * .12) * Math.min(w, h)
    const ang = rightToLeft ? Math.PI * .78 : Math.PI * .22
    meteor = {
      x0, y0,
      dx: Math.cos(ang) * dist,
      dy: Math.sin(ang) * dist,
      len: (.24 + Math.random() * .14) * dist,
      dur: .85 + Math.random() * .35,
      t: 0,
      c: Math.random() > .4 ? '#f6dc9a' : '#f4ecd8'
    }
  }

  const draw = () => {
    const w = canvas.width, h = canvas.height
    if (!w || !h) return
    const sy = reduce ? 0 : scrollY
    ctx.clearRect(0, 0, w, h)

    // Lapis debu galaksi & rasi melintas pelan tanpa sambungan
    const ox = wrap(age * 2.1 * r, w)
    const oy = wrap(-age * 1.0 * r - sy * .014 * r, h)
    ctx.drawImage(layer, ox, oy)
    if (ox > 0) ctx.drawImage(layer, ox - w, oy)
    if (oy > 0) ctx.drawImage(layer, ox, oy - h)
    if (ox > 0 && oy > 0) ctx.drawImage(layer, ox - w, oy - h)

    for (const d of stars) {
      const x = wrap(d.x + age * d.spd, w)
      const y = wrap(d.y - age * d.spd * .45 - sy * d.par * r, h)
      ctx.globalAlpha = d.base + d.amp * (Math.sin(d.p) * .5 + .5)
      ctx.fillStyle = d.c
      ctx.beginPath()
      ctx.arc(x, y, d.s, 0, 6.28)
      ctx.fill()
    }

    for (const g of glints) {
      const x = wrap(g.x + age * g.spd, w)
      const y = wrap(g.y - age * g.spd * .45 - sy * g.par * r, h)
      const pulse = Math.sin(g.p) * .5 + .5
      const a = .2 + .26 * pulse
      const arm = g.s * (1.15 + .3 * pulse)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(g.rot)
      ctx.globalAlpha = a * .26
      ctx.fillStyle = g.c
      ctx.beginPath()
      ctx.arc(0, 0, arm * 1.15, 0, 6.28)
      ctx.fill()
      ctx.globalAlpha = a
      ctx.beginPath()
      ctx.moveTo(0, -arm); ctx.lineTo(arm * .22, -arm * .22)
      ctx.lineTo(arm, 0); ctx.lineTo(arm * .22, arm * .22)
      ctx.lineTo(0, arm); ctx.lineTo(-arm * .22, arm * .22)
      ctx.lineTo(-arm, 0); ctx.lineTo(-arm * .22, -arm * .22)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    if (meteor) {
      const p = meteor.t / meteor.dur
      const ease = 1 - Math.pow(1 - p, 2)
      const hx = meteor.x0 + meteor.dx * ease
      const hy = meteor.y0 + meteor.dy * ease
      const mag = Math.hypot(meteor.dx, meteor.dy) || 1
      const tx = hx - (meteor.dx / mag) * meteor.len * (1 - p * .45)
      const ty = hy - (meteor.dy / mag) * meteor.len * (1 - p * .45)
      const alpha = Math.sin(p * Math.PI) * .38
      const grad = ctx.createLinearGradient(tx, ty, hx, hy)
      grad.addColorStop(0, 'rgba(246, 220, 154, 0)')
      grad.addColorStop(1, meteor.c)
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.strokeStyle = grad
      ctx.lineWidth = 1.2 * r
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(tx, ty)
      ctx.lineTo(hx, hy)
      ctx.stroke()
      ctx.fillStyle = meteor.c
      ctx.beginPath()
      ctx.arc(hx, hy, 1.5 * r, 0, 6.28)
      ctx.fill()
      ctx.restore()
    }

    ctx.globalAlpha = 1
  }

  build(true)
  addEventListener('resize', () => build(false))
  const tick = (_time, deltaTime) => {
    if (document.hidden) return
    const dt = Math.min(deltaTime || 16.67, 50) / 1000
    age += dt
    for (const d of stars) d.p += d.v * dt
    for (const g of glints) { g.p += g.v * dt; g.rot += g.rv * dt }
    if (meteor) {
      meteor.t += dt
      if (meteor.t >= meteor.dur) meteor = null
    } else if (age >= nextMeteor) {
      spawnMeteor(canvas.width, canvas.height)
      nextMeteor = age + 5.5 + Math.random() * 4
    }
    draw()
  }
  if (!reduce) gsap.ticker.add(tick)
}

const initialSky = $('#stars')
if (initialSky) sky(initialSky)

/* Orbit huruf 3D di sekitar huruf inti */
export function orbit(box, glyphs, colorOf, isVisible = () => true) {
  const els = [...glyphs].map(c => { const s = document.createElement('span'); s.className = 'glyph'; s.textContent = c; s.style.color = colorOf(c); box.append(s); return s })
  let spin = 0
  const draw = () => {
    const R = box.offsetWidth / 2
    if (!R) return
    els.forEach((g, i) => {
      const a = spin + i / els.length * Math.PI * 2, depth = (Math.cos(a) + 1) / 2
      gsap.set(g, {x: Math.sin(a) * R, y: Math.cos(a) * R * .3, scale: .5 + .7 * depth, opacity: .18 + .82 * depth, zIndex: Math.round(depth * 100)})
    })
  }
  draw(); addEventListener('resize', draw)
  const tick = () => { if (isVisible()) { spin -= .0022; draw() } }
  if (!reduce) gsap.ticker.add(tick)
  onCleanup(() => { removeEventListener('resize', draw); gsap.ticker.remove(tick) })
}

/* Kemiringan bintang girih mengikuti penunjuk */
export function tilt(el, isVisible = () => true) {
  if (reduce || !el) return
  const rot = gsap.to(el, {rotation: 360, duration: 240, repeat: -1, ease: 'none'})
  const x = gsap.quickTo(el, 'rotationX', {duration: 1.2}), y = gsap.quickTo(el, 'rotationY', {duration: 1.2})
  const move = e => { if (isVisible()) { y((e.clientX / innerWidth - .5) * 24); x((e.clientY / innerHeight - .5) * -24) } }
  addEventListener('pointermove', move)
  onCleanup(() => { rot.kill(); removeEventListener('pointermove', move); gsap.killTweensOf(el) })
}

export function watch(el) {
  const state = {v: true}
  if (el) {
    const io = new IntersectionObserver(([e]) => { state.v = e.isIntersecting })
    io.observe(el)
    onCleanup(() => io.disconnect())
  }
  return () => state.v
}
