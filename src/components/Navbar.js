import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logoImg from '../assets/logo.png'
import './Navbar.css'

const NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Rooms', path: '/rooms' },
  { name: 'Services', path: '/#services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

const scrollToTop = () => {
  try {
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true, force: true })
  } catch (e) {}
  window.scrollTo(0, 0)
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Route change: close menu + go to top (or to #section)
  useEffect(() => {
    setMenuOpen(false)

    if (location.hash) {
      const t = setTimeout(() => {
        const el = document.getElementById(location.hash.slice(1))
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        else scrollToTop()
      }, 150)
      return () => clearTimeout(t)
    }

    scrollToTop()
  }, [location.pathname, location.hash])

  const handleNavClick = (item, e) => {
    setMenuOpen(false)

    if (item.path.startsWith('/#')) {
      e.preventDefault()
      const targetId = item.path.replace('/#', '')
      if (location.pathname === '/') {
        const target = document.getElementById(targetId)
        if (target) target.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate(item.path)
      }
      return
    }

    if (location.pathname === item.path && !location.hash) {
      e.preventDefault()
      scrollToTop()
    }
  }

  const handleLogoClick = (e) => {
    setMenuOpen(false)
    if (location.pathname === '/' && !location.hash) {
      e.preventDefault()
      scrollToTop()
    }
  }

  const handleBookNow = () => {
    setMenuOpen(false)
    if (location.pathname === '/') {
      const target = document.getElementById('contact')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    navigate('/contact')
  }

  const renderLink = (item, hidden = false) => {
    const common = {
      onClick: (e) => handleNavClick(item, e),
      tabIndex: hidden ? -1 : 0,
    }
    return item.path.startsWith('/#') ? (
      <a href={item.path} {...common}>{item.name}</a>
    ) : (
      <Link to={item.path} {...common}>{item.name}</Link>
    )
  }

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to="/" className="navbar-logo" onClick={handleLogoClick}>
        <img src={logoImg} alt="King 11 Resort" className="navbar-logo-img" />
      </Link>

      <div className="navbar-inner">
        {/* Links are always mounted; CSS collapses them when scrolled */}
        <ul className="navbar-links">
          {NAV_ITEMS.map((item, i) => {
            const collapsible = i !== 0
            const hidden = collapsible && scrolled
            return (
              <li
                key={item.name}
                className={collapsible ? `nav-collapsible ${hidden ? 'is-collapsed' : ''}` : ''}
                aria-hidden={hidden || undefined}
              >
                {renderLink(item, hidden)}
              </li>
            )
          })}
        </ul>

        <button className="navbar-book-btn" onClick={handleBookNow}>
          Book Now
        </button>

        <button
          className="navbar-hamburger navbar-hamburger-desktop"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          tabIndex={scrolled ? 0 : -1}
        >
          <span />
          <span />
          <span />
        </button>

        <button
          className="navbar-hamburger navbar-hamburger-mobile"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            key="dropdown"
            className="navbar-dropdown"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.name}>{renderLink(item)}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar