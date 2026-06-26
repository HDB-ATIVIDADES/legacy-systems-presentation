import { createIcons, BarChart3, BookOpen, Box, Brain, Building2, CheckCircle, Code, Code2, Cpu, Database, FileSpreadsheet, FileText, GitBranch, Globe, HardDrive, HeartHandshake, Link2, Map, Package, Palette, RotateCcw, Server, Share2, Shield, Users, Webhook, XCircle, Zap } from 'lucide'

createIcons({
  icons: {
    BarChart3,
    BookOpen,
    Box,
    Brain,
    Building2,
    CheckCircle,
    Code,
    Code2,
    Cpu,
    Database,
    FileSpreadsheet,
    FileText,
    GitBranch,
    Globe,
    HardDrive,
    HeartHandshake,
    Link2,
    Map,
    Package,
    Palette,
    RotateCcw,
    Server,
    Share2,
    Shield,
    Users,
    Webhook,
    XCircle,
    Zap
  }
})

const FADE_ELS = document.querySelectorAll(
  '.section__header, .section__lead, .grid, .blockquote, .reactions, .scene, .traps, .steps, .section__footnote, .examples, .bullet-list, .why-fail, .challenges, .monolito-detail, .compat-list'
)

const fadeObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
    }
  }
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })

for (const el of FADE_ELS) {
  el.classList.add('js-fade-in')
  fadeObserver.observe(el)
}

/* ─── Iceberg parallax ─── */

const ICEBERG_WRAPPER = document.querySelector('.iceberg-wrapper')
const ICEBERG_SVG = ICEBERG_WRAPPER?.querySelector('.iceberg-bg svg')

if (ICEBERG_WRAPPER && ICEBERG_SVG) {
  let svgHeight = 0

  function measureSvg() {
    svgHeight = ICEBERG_SVG.getBoundingClientRect().height
  }

  measureSvg()

  function updateIceberg() {
    if (svgHeight <= 0) return
    const viewH = window.innerHeight
    if (svgHeight <= viewH) return

    const wr = ICEBERG_WRAPPER.getBoundingClientRect()
    const scrollable = wr.height - viewH
    if (scrollable <= 0) return

    const scrolledPast = -wr.top
    const progress = Math.max(0, Math.min(1, scrolledPast / scrollable))
    const maxTranslate = svgHeight - viewH

    ICEBERG_SVG.style.transform = `translateY(${-progress * maxTranslate}px)`
  }

  window.addEventListener('scroll', updateIceberg, { passive: true })
  window.addEventListener('resize', () => { measureSvg(); updateIceberg() })
  updateIceberg()
}
