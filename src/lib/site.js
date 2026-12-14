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
  if (canvas) sky(canvas, watch($('.hero, .bab-hero')))
})

addEventListener('pagehide', stop)

/* Langit berbintang */
export function sky(canvas, isVisible = () => true) {
  if (!canvas || canvas.dataset.sky) return
  canvas.dataset.sky = '1'
  const ctx = canvas.getContext('2d')
  let dots = []
  const size = () => {
    const r = devicePixelRatio || 1
    canvas.width = canvas.offsetWidth * r; canvas.height = canvas.offsetHeight * r
    dots = Array.from({length: Math.round(canvas.width * canvas.height / 9000 / r)}, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height, s: (Math.random() * 1.4 + .3) * r, p: Math.random() * 6.28, v: Math.random() * .03 + .005}))
    draw()
  }
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#f6dc9a'
    for (const d of dots) { ctx.globalAlpha = .25 + .55 * (Math.sin(d.p) * .5 + .5); ctx.beginPath(); ctx.arc(d.x, d.y, d.s, 0, 6.28); ctx.fill() }
  }
  size(); addEventListener('resize', size)
  let f = 0
  const tick = () => { if (isVisible() && ++f % 3 === 0) { dots.forEach(d => d.p += d.v * 3); draw() } }
  if (!reduce) gsap.ticker.add(tick)
  onCleanup(() => { removeEventListener('resize', size); gsap.ticker.remove(tick) })
}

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
