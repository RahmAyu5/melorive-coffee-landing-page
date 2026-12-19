import { useEffect, useState } from 'react'

const links = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Menu', href: '#menu' },
  { label: 'Promo', href: '#promo' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('beranda')

  useEffect(() => {
    let frame = 0

    function updateOnScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
        setScrollProgress(Math.min(1, Math.max(0, progress)))
        setHasScrolled(window.scrollY > 16)

        const sections = ['beranda', 'menu', 'promo', 'tentang-kami']
          .map((id) => document.getElementById(id))
          .filter(Boolean)
        const current = sections
          .filter((section) => section.getBoundingClientRect().top <= 140)
          .at(-1)
        setActiveSection(current?.id ?? 'beranda')
      })
    }

    window.addEventListener('scroll', updateOnScroll, { passive: true })
    updateOnScroll()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateOnScroll)
    }
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className={hasScrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="header-inner page-container">
        <a className="wordmark" href="#beranda" onClick={closeMenu}>
          MÉLORIVE
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {links.map((link, index) => (
            <a
              className={activeSection === link.href.slice(1) ? 'nav-link is-current' : 'nav-link'}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="button button-primary header-cta" href="#menu">
            Lihat Menu
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className={menuOpen ? 'menu-icon is-open' : 'menu-icon'}>
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        className={menuOpen ? 'mobile-nav is-open' : 'mobile-nav'}
        id="mobile-navigation"
        hidden={!menuOpen}
      >
        <nav className="mobile-nav-inner page-container" aria-label="Navigasi seluler">
          {links.map((link) => (
            <a className="mobile-nav-link" href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="button button-primary mobile-cta" href="#menu" onClick={closeMenu}>
            Lihat Menu
          </a>
        </nav>
      </div>

      <div className="reading-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
    </header>
  )
}
