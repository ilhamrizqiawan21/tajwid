// Bagian bersama semua halaman: tombol suara, langit berbintang, orbit huruf 3D, catatan materi yang sudah dibuka.
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {sound} from './player.js'
import {stop} from './clip.js'

gsap.registerPlugin(ScrollTrigger)
export {gsap, ScrollTrigger}
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]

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

/* Langit berbintang */
export function sky(canvas, isVisible = () => true) {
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
  if (!reduce) gsap.ticker.add(() => { if (isVisible() && ++f % 3 === 0) { dots.forEach(d => d.p += d.v * 3); draw() } })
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
  if (!reduce) gsap.ticker.add(() => { if (isVisible()) { spin -= .0022; draw() } })
}

/* Kemiringan bintang girih mengikuti penunjuk */
export function tilt(el, isVisible = () => true) {
  if (reduce || !el) return
  gsap.to(el, {rotation: 360, duration: 240, repeat: -1, ease: 'none'})
  const x = gsap.quickTo(el, 'rotationX', {duration: 1.2}), y = gsap.quickTo(el, 'rotationY', {duration: 1.2})
  addEventListener('pointermove', e => { if (isVisible()) { y((e.clientX / innerWidth - .5) * 24); x((e.clientY / innerHeight - .5) * -24) } })
}

export function watch(el) {
  const state = {v: true}
  if (el) new IntersectionObserver(([e]) => { state.v = e.isIntersecting }).observe(el)
  return () => state.v
}
