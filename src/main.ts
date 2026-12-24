import './styles.css'
import './theme'
import { initMap } from './map'
import { initScroll } from './scroll'

const svg = document.querySelector<SVGSVGElement>('#map')
const detail = document.querySelector<HTMLElement>('#detail')
if (svg && detail) initMap(svg, detail)
const scroll = document.querySelector<HTMLElement>('.scroll')
if (scroll) initScroll(scroll)

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')

// Sections fade up the first time they scroll into view. Ones already on screen are left alone,
// so nothing the visitor can already see ever disappears.
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target) }
  }, { rootMargin: '0px 0px -10% 0px' })
  for (const s of document.querySelectorAll('section.sec')) {
    if (s.getBoundingClientRect().top < innerHeight) continue
    s.classList.add('reveal')
    io.observe(s)
  }
}
