// Bagian bersama semua halaman: tombol suara, tema gelap/terang, langit statis, orbit huruf 3D, transisi navigasi.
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

const SUN_SVG = '<circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 2.5v2m0 11v2m7.5-7.5h-2m-11 0h-2m12.8-5.3-1.4 1.4m-7.8 7.8-1.4 1.4m9.2 0-1.4-1.4m-7.8-7.8-1.4-1.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
const MOON_SVG = '<path d="M13.8 12.9A6.2 6.2 0 0 1 7.1 6.2c0-.9.2-1.8.6-2.6a6.8 6.8 0 1 0 8.7 8.7c-.8.4-1.7.6-2.6.6Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'

function setDocumentTheme(doc, light) {
  const root = doc.documentElement
  if (light) root.dataset.theme = 'light'
  else delete root.dataset.theme
  const meta = $('#theme-meta', doc)
  if (meta) meta.content = light ? '#f7f9fc' : '#10204a'
}

function applyTheme(mode) {
  const light = mode === 'light'
  setDocumentTheme(document, light)
  const tb = $('#theme')
  if (tb) {
    tb.setAttribute('aria-pressed', light)
    tb.title = light ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'
    tb.setAttribute('aria-label', light ? 'Tema terang, aktifkan mode gelap' : 'Tema gelap, aktifkan mode terang')
    const ico = $('.ico', tb)
    if (ico) ico.innerHTML = light ? SUN_SVG : MOON_SVG
    const sp = $('span', tb)
    if (sp) sp.textContent = light ? 'Terang' : 'Gelap'
  }
  const canvas = $('#stars')
  if (!light && canvas) sky(canvas)
}

const savedTheme = (() => { try { return localStorage.getItem('tajwid.theme') === 'light' ? 'light' : 'dark' } catch { return 'dark' } })()
applyTheme(savedTheme)
const themeBtn = $('#theme')
if (themeBtn) {
  themeBtn.onclick = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    try { localStorage.setItem('tajwid.theme', next) } catch {}
    applyTheme(next)
  }
}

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

document.addEventListener('astro:before-swap', event => {
  setDocumentTheme(event.newDocument, document.documentElement.dataset.theme === 'light')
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

/* Langit galaksi & bintang statis (digambar sekali saat inisialisasi/resize tanpa loop animasi) */
export function sky(canvas) {
  if (!canvas || canvas.dataset.sky || document.documentElement.dataset.theme === 'light') return
  canvas.dataset.sky = '1'
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  let lastW = 0, lastH = 0

  const tints = ['#f4ecd8', '#f4ecd8', '#f6dc9a', '#b9c4e4', '#7fb6f2', '#8fe3d8']
  const pick = () => tints[(Math.random() * tints.length) | 0]

  const galacticPoint = (w, h, bandBias = .62) => {
    if (Math.random() > bandBias) return [Math.random() * w, Math.random() * h]
    const t = Math.random() * 1.2 - .1
    const spread = ((Math.random() + Math.random() + Math.random()) / 3 - .5) * .56
    const cx = t * w - spread * h * .35
    const cy = (1 - t * .72 - .14) * h + spread * h * .9
    return [(cx + w) % w, (cy + h) % h]
  }

  const paint = (force = false) => {
    if (document.documentElement.dataset.theme === 'light') return
    const r = Math.min(devicePixelRatio || 1, 2)
    const cssW = canvas.offsetWidth || innerWidth
    const cssH = canvas.offsetHeight || innerHeight
    if (!force && lastW && Math.abs(cssW - lastW) < 24 && Math.abs(cssH - lastH) < 24) return
    lastW = cssW; lastH = cssH
    const w = Math.round(cssW * r), h = Math.round(cssH * r), area = cssW * cssH
    if (!w || !h) return
    canvas.width = w; canvas.height = h
    ctx.clearRect(0, 0, w, h)

    ctx.strokeStyle = 'rgba(185, 196, 228, 0.11)'
    ctx.lineWidth = Math.max(.8, .85 * r)
    const anchors = [[.13, .2], [.83, .24], [.19, .76], [.85, .79]]
    for (const [ax, ay] of anchors) {
      const pts = Array.from({length: 4}, (_, k) => [
        (ax + (k - 1.5) * .045 + (Math.random() - .5) * .03) * w,
        (ay + Math.sin(k * 1.6) * .038 + (Math.random() - .5) * .025) * h
      ])
      ctx.beginPath()
      pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
      ctx.stroke()
      for (const [x, y] of pts) {
        ctx.fillStyle = '#f6dc9a'
        ctx.globalAlpha = .45
        ctx.beginPath()
        ctx.arc(x, y, 1.45 * r, 0, 6.28)
        ctx.fill()
      }
    }

    const dustCount = Math.min(480, Math.max(180, Math.round(area / 2800)))
    for (let i = 0; i < dustCount; i++) {
      const [x, y] = galacticPoint(w, h, .68)
      ctx.fillStyle = pick()
      ctx.globalAlpha = .16 + Math.random() * .22
      ctx.beginPath()
      ctx.arc(x, y, (Math.random() * .6 + .45) * r, 0, 6.28)
      ctx.fill()
    }

    const count = Math.min(180, Math.max(70, Math.round(area / 7500)))
    for (let i = 0; i < count; i++) {
      const [x, y] = galacticPoint(w, h, .55)
      const depth = Math.random()
      ctx.fillStyle = pick()
      ctx.globalAlpha = .25 + Math.random() * .35
      ctx.beginPath()
      ctx.arc(x, y, (depth * .8 + .7) * r, 0, 6.28)
      ctx.fill()
    }

    const glintCount = Math.min(10, Math.max(4, Math.round(cssW / 180)))
    for (let i = 0; i < glintCount; i++) {
      const [x, y] = galacticPoint(w, h, .6)
      const arm = (Math.random() * 1.8 + 2.8) * r
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(Math.random() * 1.57)
      ctx.fillStyle = Math.random() > .35 ? '#f6dc9a' : '#f4ecd8'
      ctx.globalAlpha = .34
      ctx.beginPath()
      ctx.moveTo(0, -arm); ctx.lineTo(arm * .22, -arm * .22)
      ctx.lineTo(arm, 0); ctx.lineTo(arm * .22, arm * .22)
      ctx.lineTo(0, arm); ctx.lineTo(-arm * .22, arm * .22)
      ctx.lineTo(-arm, 0); ctx.lineTo(-arm * .22, -arm * .22)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }
    ctx.globalAlpha = 1
  }

  paint(true)
  addEventListener('resize', () => paint(false))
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
    const daylight = document.documentElement.dataset.theme === 'light'
    els.forEach((g, i) => {
      const a = spin + i / els.length * Math.PI * 2, depth = (Math.cos(a) + 1) / 2
      gsap.set(g, {
        x: Math.sin(a) * R,
        y: Math.cos(a) * R * (daylight ? .97 : .3),
        scale: daylight ? .8 + .22 * depth : .5 + .7 * depth,
        opacity: daylight ? 1 : .18 + .82 * depth,
        zIndex: Math.round(depth * 100)
      })
    })
  }
  draw(); addEventListener('resize', draw)
  const tick = () => { if (isVisible()) { spin -= .0022; draw() } }
  if (!reduce) gsap.ticker.add(tick)
  themeBtn?.addEventListener('click', draw)
  onCleanup(() => {
    removeEventListener('resize', draw)
    themeBtn?.removeEventListener('click', draw)
    gsap.ticker.remove(tick)
  })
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
