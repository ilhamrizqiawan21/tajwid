// Bedah Ayat: karaoke per kata, multi-hukum per kata, putar surah berurutan, kecepatan 0,75x, dan sorot hukum.
import {gsap, reduce, onPage, onCleanup, $, $$} from './site.js'
import {wordRules} from './analysis.js'
import {lessons, groups} from './lessons.js'
import {play, stop, words} from './clip.js'
import {sound} from './player.js'
import verses from '../verses.json'

onPage(() => {
  const root = $('.bedah')
  if (!root) return
  document.documentElement.classList.add('ready')

  const list = $('.ayat'), finding = $('.finding'), tagsBox = $('.bedah-tags'), statusEl = $('.bedah-status')
  const playSurahBtn = $('#play-surah'), rateBtn = $('#bedah-rate'), colorsBtn = $('#bedah-colors')
  let surah = new URLSearchParams(location.search).get('surah') || '1'
  if (!['1', '112', '113'].includes(surah)) surah = '1'
  let switchSeq = 0, switchTl = null, surahRunId = 0
  let rate = 1, showColors = true, activeFilter = null

  const surahRefs = () => Object.keys(wordRules).filter(r => r.split('.')[0] === surah)
  const setStatus = (msg = '') => { if (statusEl) statusEl.textContent = msg }
  const clearHighlights = () => {
    $$('.ayat li', root).forEach(li => li.classList.remove('playing'))
    $$('.ayat .w', root).forEach(w => w.classList.remove('now'))
    $$('[data-full]', root).forEach(b => b.removeAttribute('aria-busy'))
    $('[data-hear-word]', finding)?.removeAttribute('aria-busy')
    playSurahBtn?.removeAttribute('aria-busy')
    if (playSurahBtn) playSurahBtn.textContent = 'Putar surah'
  }

  function stopPlayback() {
    surahRunId++
    stop()
    clearHighlights()
  }

  function applyFilter() {
    root.classList.toggle('filtering', activeFilter !== null)
    $$('[data-filter]', tagsBox).forEach(b => {
      const id = b.dataset.filter === '' ? null : +b.dataset.filter
      b.setAttribute('aria-pressed', id === activeFilter)
    })
    let count = 0
    $$('.ayat li', root).forEach(li => {
      const ref = li.dataset.ref
      $$('.w', li).forEach(w => {
        const i = +w.dataset.i
        const hit = activeFilter !== null && wordRules[ref][i].some(x => x.id === activeFilter)
        w.classList.toggle('match', hit)
        if (hit) count++
      })
    })
    if (activeFilter !== null) setStatus(`${lessons[activeFilter].title}: ${count} kata pada surah ini.`)
    else setStatus('')
  }

  function renderTags() {
    const refs = surahRefs()
    const ids = [...new Set(refs.flatMap(r => wordRules[r].flatMap(items => items.map(x => x.id))))]
    if (activeFilter !== null && !ids.includes(activeFilter)) activeFilter = null
    tagsBox.innerHTML = `<button type="button" class="tag-chip" data-filter="" aria-pressed="${activeFilter === null}">Semua hukum</button>` +
      ids.map(id => `<button type="button" class="tag-chip" data-filter="${id}" aria-pressed="${activeFilter === id}" style="--c:${lessons[id].color}"><i></i>${lessons[id].title}</button>`).join('')
    $$('[data-filter]', tagsBox).forEach(b => {
      b.onclick = () => {
        const next = b.dataset.filter === '' ? null : +b.dataset.filter
        activeFilter = activeFilter === next ? null : next
        applyFilter()
      }
    })
    applyFilter()
  }

  async function playSingleWord(ref, i, wBtn, hearBtn) {
    if (!sound.on) { setStatus('Suara dimatikan. Aktifkan Suara di bilah atas untuk mendengar bacaan.'); return }
    stopPlayback()
    setStatus('')
    wBtn?.classList.add('now')
    hearBtn?.setAttribute('aria-busy', 'true')
    const ok = await play({
      ref, range: [i, i + 1], rate,
      onWord: () => wBtn?.classList.add('now'),
      onEnd: () => { wBtn?.classList.remove('now'); hearBtn?.removeAttribute('aria-busy') }
    })
    if (!ok) {
      wBtn?.classList.remove('now')
      hearBtn?.removeAttribute('aria-busy')
      setStatus('Audio kata gagal diputar. Coba lagi.')
    }
  }

  function explain(ref, i, wBtn) {
    $$('.w', list).forEach(x => x.setAttribute('aria-pressed', x === wBtn))
    const items = wordRules[ref][i]
    const primary = lessons[items[0].id]
    finding.style.setProperty('--c', primary.color)
    finding.innerHTML = `
      <div class="finding-head">
        <p class="f-word" lang="ar">${words(ref)[i]}</p>
        <button type="button" class="play small" data-hear-word>Dengar kata</button>
      </div>
      <ul class="rule-list">
        ${items.map(item => {
          const l = lessons[item.id], g = groups[l.group]
          return `<li class="rule-card" style="--c:${l.color}">
            <span class="rule-bab">${g.name}</span>
            <h2>${l.title}</h2>
            <p>${item.note}</p>
            <a href="/bab/${g.slug}/#${l.slug}">Pelajari ${l.title}</a>
          </li>`
        }).join('')}
      </ul>`
    const hearBtn = $('[data-hear-word]', finding)
    hearBtn.onclick = () => {
      if (hearBtn.hasAttribute('aria-busy')) { stopPlayback(); return }
      playSingleWord(ref, i, wBtn, hearBtn)
    }
    if (!reduce) {
      gsap.killTweensOf(finding)
      gsap.fromTo(finding, {opacity: .4, y: 6}, {opacity: 1, y: 0, duration: .26, ease: 'power2.out', clearProps: 'transform,opacity'})
    }
    playSingleWord(ref, i, wBtn, hearBtn)
    if (matchMedia('(max-width:820px)').matches) finding.scrollIntoView({block: 'nearest', behavior: reduce ? 'auto' : 'smooth'})
  }

  function wireList() {
    $$('li', list).forEach(li => {
      const ref = li.dataset.ref, btn = $('[data-full]', li)
      const light = i => $$('.w', li).forEach(w => w.classList.toggle('now', +w.dataset.i === i))
      btn.onclick = async () => {
        if (btn.hasAttribute('aria-busy')) { stopPlayback(); return }
        if (!sound.on) { setStatus('Suara dimatikan. Aktifkan Suara di bilah atas untuk mendengar bacaan.'); return }
        stopPlayback()
        setStatus('')
        li.classList.add('playing')
        btn.setAttribute('aria-busy', 'true')
        const ok = await play({
          ref, rate,
          onWord: light,
          onEnd: () => { btn.removeAttribute('aria-busy'); li.classList.remove('playing'); light(-1) }
        })
        if (!ok) {
          btn.removeAttribute('aria-busy'); li.classList.remove('playing'); light(-1)
          setStatus('Audio ayat gagal diputar. Coba lagi.')
        }
      }
      $$('.w', li).forEach(w => w.onclick = () => explain(ref, +w.dataset.i, w))
    })
  }

  async function playSurah() {
    if (playSurahBtn.hasAttribute('aria-busy')) { stopPlayback(); setStatus(''); return }
    if (!sound.on) { setStatus('Suara dimatikan. Aktifkan Suara di bilah atas untuk mendengar bacaan.'); return }
    stopPlayback()
    const runId = ++surahRunId
    playSurahBtn.setAttribute('aria-busy', 'true')
    playSurahBtn.textContent = 'Hentikan surah'
    const items = $$('li', list)
    for (const li of items) {
      if (runId !== surahRunId) break
      const ref = li.dataset.ref
      const light = i => $$('.w', li).forEach(w => w.classList.toggle('now', +w.dataset.i === i))
      li.classList.add('playing')
      $('[data-full]', li)?.setAttribute('aria-busy', 'true')
      li.scrollIntoView({block: 'nearest', behavior: reduce ? 'auto' : 'smooth'})
      setStatus(`Memutar ${verses[ref].name} ayat ${ref.split('.')[1]} dari ${items.length}`)
      const finished = await new Promise(resolve => {
        play({
          ref, rate,
          onWord: light,
          onEnd: ok => resolve(!!ok)
        }).then(started => { if (!started) resolve(false) })
      })
      li.classList.remove('playing')
      $('[data-full]', li)?.removeAttribute('aria-busy')
      light(-1)
      if (!finished || runId !== surahRunId) break
    }
    if (runId === surahRunId) {
      clearHighlights()
      setStatus('')
    }
  }

  function swapDOM() {
    const refs = surahRefs()
    list.innerHTML = refs.map(ref => `<li data-ref="${ref}">
        <div class="line" lang="ar" dir="rtl">${words(ref).map((w, i) => `<button type="button" class="w" data-i="${i}" style="--c:${lessons[wordRules[ref][i][0].id].color}">${w}</button>`).join(' ')}
          <span class="num" lang="ar">${(+ref.split('.')[1]).toLocaleString('ar-EG')}</span></div>
        <button type="button" class="play small" data-full>Putar ayat ${ref.split('.')[1]}</button></li>`).join('')
    finding.innerHTML = '<p class="hint">Ketuk salah satu kata pada ayat untuk mendengar bacaannya dan melihat semua hukum tajwidnya.</p>'
    finding.style.removeProperty('--c')
    document.title = `Bedah Ayat ${verses[surah + '.1'].name} · Tajwid Interaktif`
    wireList()
    renderTags()
  }

  function render(animate = true) {
    stopPlayback()
    const seq = ++switchSeq
    switchTl?.kill()
    $$('[data-surah]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.surah === surah))
    if (!animate || reduce) {
      swapDOM()
      gsap.set([list, finding], {clearProps: 'transform,opacity'})
      return
    }
    switchTl = gsap.timeline()
      .to([list, finding], {opacity: 0, y: -4, duration: .14, ease: 'power2.in'})
      .call(() => {
        if (seq !== switchSeq) return
        swapDOM()
        gsap.set([list, finding], {opacity: 1, y: 0})
        gsap.fromTo($$('li', list), {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: .3, stagger: .035, ease: 'power2.out', clearProps: 'transform,opacity'})
        gsap.fromTo(finding, {opacity: 0, y: 8}, {opacity: 1, y: 0, duration: .28, ease: 'power2.out', clearProps: 'transform,opacity'})
      })
  }

  $$('[data-surah]', root).forEach(b => b.onclick = () => {
    if (surah === b.dataset.surah) return
    surah = b.dataset.surah
    activeFilter = null
    history.replaceState(null, '', '?surah=' + surah)
    render(true)
  })

  playSurahBtn.onclick = playSurah
  rateBtn.onclick = () => {
    rate = rate === 1 ? .75 : 1
    rateBtn.setAttribute('aria-pressed', rate !== 1)
    rateBtn.textContent = rate === 1 ? 'Lambat 0,75×' : 'Kecepatan 0,75×'
  }
  colorsBtn.onclick = () => {
    showColors = !showColors
    colorsBtn.setAttribute('aria-pressed', showColors)
    root.classList.toggle('plain-colors', !showColors)
  }

  onCleanup(() => { stopPlayback(); switchTl?.kill(); gsap.killTweensOf([list, finding]) })

  if (surah === '1' && list.children.length > 0) {
    wireList()
    renderTags()
  } else {
    render(false)
  }
})
