// Penghitung kunjungan kecil di footer. Memakai layanan hitung publik tanpa akun.
// Satu kunjungan dihitung sekali per sesi peramban; bila layanan gagal, angkanya tidak ditampilkan.
// Untuk mengganti penyedia (mis. GoatCounter), cukup ubah BASE dan cara membaca angkanya di bawah.
const BASE = 'https://countapi.mileshilliard.com/api/v1'
const KEY = 'tajwid_interaktif_ilhamrizqiawan21'
let cachedViews = null

function showViews() {
  const box = document.querySelector('#views')
  const dev = /^(localhost|127\.|\[::1\])/.test(location.hostname)
  if (!box || dev) return
  if (cachedViews !== null) {
    box.textContent = cachedViews
    box.parentElement.style.visibility = 'visible'
    return
  }
  let counted = false
  try { counted = !!sessionStorage.getItem('tajwid.hit') } catch {}
  fetch(`${BASE}/${counted ? 'get' : 'hit'}/${KEY}`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => {
      const n = Number(d.value)
      if (!Number.isFinite(n)) return
      try { sessionStorage.setItem('tajwid.hit', '1') } catch {}
      cachedViews = n.toLocaleString('id-ID')
      const cur = document.querySelector('#views')
      if (cur) {
        cur.textContent = cachedViews
        cur.parentElement.style.visibility = 'visible'
      }
    })
    .catch(() => {})
}

document.addEventListener('astro:page-load', showViews)
if (document.readyState !== 'loading') showViews()
