async page => {
  const origin = new URL(page.url()).origin
  await page.emulateMedia({reducedMotion: 'reduce'})
  await page.goto(origin)
  const initial = await page.locator('html[data-theme=light]').count() > 0
  const toggle = async light => {
    if ((await page.locator('html[data-theme=light]').count() > 0) !== light) await page.click('#theme')
  }
  let checked = 0
  async function verify(path, light) {
    await page.waitForURL(origin + path)
    await page.waitForFunction(expected => {
      const theme = document.documentElement.dataset.theme
      const button = document.querySelector('#theme')
      const meta = document.querySelector('#theme-meta')
      return (theme === 'light') === expected &&
        button?.getAttribute('aria-pressed') === String(expected) &&
        meta?.content === (expected ? '#f7f9fc' : '#10204a')
    }, light, {timeout: 3000})
    checked++
  }
  try {
    for (const light of [true, false]) {
      await toggle(light)
      await verify('/', light)
      await page.click('.chapters.solo a')
      await verify('/bab/huruf-dan-harakat/', light)
      await page.click('nav a[href="/bedah-ayat/"]')
      await verify('/bedah-ayat/', light)
      await page.goBack()
      await verify('/bab/huruf-dan-harakat/', light)
      await page.goForward()
      await verify('/bedah-ayat/', light)
      await page.reload()
      await verify('/bedah-ayat/', light)
      await page.click('.home')
      await verify('/', light)
    }
    return checked
  } finally {
    await toggle(initial)
    await page.emulateMedia({reducedMotion: null})
  }
}
