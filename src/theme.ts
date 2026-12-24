const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')

// Theme toggle. Shared by both pages; the inline script in each page's <head> has already set data-theme before first paint.
const root = document.documentElement
const themeBtn = document.querySelector<HTMLButtonElement>('#theme')
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
const savedTheme = () => { try { return localStorage.getItem('theme') } catch { return null } }

function applyTheme(theme: string) {
  root.dataset.theme = theme
  // the icon itself is swapped in CSS; this keeps the spoken label and tooltip in step
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  themeBtn?.setAttribute('aria-label', label)
  themeBtn?.setAttribute('title', label)
  themeColor?.setAttribute('content', getComputedStyle(root).getPropertyValue('--paper').trim())
}

applyTheme(root.dataset.theme ?? 'light')
themeBtn?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('theme', next) } catch { /* private mode: the choice just won't persist */ }
  themeBtn.classList.add('turned') // from now on, each icon swap plays its turn-in
  // cross-fade between the old and new page where supported; otherwise switch instantly
  if ('startViewTransition' in document && !reduceMotion.matches) document.startViewTransition(() => applyTheme(next))
  else applyTheme(next)
})
// Until the visitor picks a theme, keep following the OS if it changes while the page is open.
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light')
})
