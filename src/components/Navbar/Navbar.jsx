import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import MegaMenu from '../MegaMenu/MegaMenu'
import './Navbar.css'

/* ─── Logo ───────────────────────────── */
function LogoMark() {
  return (
    <svg width="52" height="52" viewBox="0 0 40 40" fill="none" className="logo-svg">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--accent-primary)" />
          <stop offset="1" stopColor="var(--accent-secondary)" />
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="1.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <circle cx="20" cy="20" r="19" stroke="url(#lg1)" strokeWidth="0.75" strokeOpacity="0.25" />
      <path d="M20 4 L34 12 L34 28 L20 36 L6 28 L6 12 Z" fill="url(#lg1)" fillOpacity="0.08" stroke="url(#lg1)" strokeWidth="0.5" strokeOpacity="0.35" />
      <path d="M 10 29 L 10 12 L 20 21 L 30 12 L 30 29" stroke="url(#lg1)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
      <circle cx="10" cy="12" r="2.8" fill="var(--accent-primary)" filter="url(#glow)" />
      <circle cx="30" cy="12" r="2.8" fill="var(--accent-secondary)" filter="url(#glow)" />
      <circle cx="20" cy="21" r="1.8" fill="var(--accent-primary)" fillOpacity="0.6" />
      <circle cx="10" cy="29" r="1.5" fill="var(--accent-primary)" fillOpacity="0.4" />
      <circle cx="30" cy="29" r="1.5" fill="var(--accent-secondary)" fillOpacity="0.4" />
    </svg>
  )
}

/* ─── Menu trigger items ─────────────── */
const MEGA_ITEMS = [
  { key: 'products',  label: 'Products' },
  { key: 'solutions', label: 'Solutions' },
  { key: 'resources', label: 'Resources' },
  { key: 'company',   label: 'Company' },
]

/* ─── Navbar ─────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location  = useLocation()
  const closeTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveMenu(null)
  }, [location])

  // Lock body scroll when mega menu is open
  useEffect(() => {
    if (activeMenu) {
      document.documentElement.classList.add('menu-open')
    } else {
      document.documentElement.classList.remove('menu-open')
    }
    return () => document.documentElement.classList.remove('menu-open')
  }, [activeMenu])

  const openMenu = useCallback((key) => {
    clearTimeout(closeTimer.current)
    setActiveMenu(key)
  }, [])

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 180)
  }, [])

  const keepOpen = useCallback(() => {
    clearTimeout(closeTimer.current)
  }, [])

  return (
    <>
      {/* ── Floating pill ── */}
      <motion.div
        className={`nav-wrapper ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="nav-pill">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <LogoMark />
            <div className="logo-wordmark">
              <span className="logo-name">MAAVIN</span>
              <span className="logo-tagline">Software</span>
            </div>
          </Link>

          <div className="pill-sep" />

          {/* Nav links */}
          <div className="nav-links">
            {MEGA_ITEMS.map(({ key, label }) => (
              <div
                key={key}
                className="nav-item"
                onMouseEnter={() => openMenu(key)}
                onMouseLeave={scheduleClose}
              >
                <button className={`nav-link ${activeMenu === key ? 'active' : ''}`}>
                  {label}
                  <motion.svg
                    width="14" height="14" viewBox="0 0 11 11" fill="none"
                    animate={{ rotate: activeMenu === key ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path d="M1.5 3.5l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {activeMenu === key && (
                    <motion.div className="link-dot"
                      initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      transition={{ duration: 0.15 }}
                    />
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* Pricing plain link */}
            <div className="nav-item">
              <Link to="/pricing" className={`nav-link ${location.pathname === '/pricing' ? 'active' : ''}`}>
                Pricing
              </Link>
              <AnimatePresence>
                {location.pathname === '/pricing' && (
                  <motion.div className="link-dot" layoutId="activeDot"
                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right */}
          <div className="nav-right">
            <Link to="/contact" className="cta-pill">
              <span className="cta-dot" />
              Get Started
            </Link>
            <button
              className={`hamburger ${mobileOpen ? 'open' : ''}`}
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </nav>
      </motion.div>

      {/* ── Mega menu (outside pill so hover bridge works) ── */}
      <AnimatePresence>
        {activeMenu && (
          <div onMouseEnter={keepOpen} onMouseLeave={scheduleClose}>
            <MegaMenu type={activeMenu} onClose={() => setActiveMenu(null)} />
          </div>
        )}
      </AnimatePresence>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {[
              { to: '/smartchallan',  icon: '🚦', label: 'SmartChallan',  sub: 'Traffic platform' },
              { to: '/driveinnovate', icon: '💡', label: 'DriveInnovate', sub: 'Innovation platform' },
              { to: '/solutions',     icon: '⚡', label: 'Solutions',     sub: 'By industry' },
              { to: '/pricing',       icon: '💎', label: 'Pricing',       sub: 'Plans & pricing' },
              { to: '/resources',     icon: '📖', label: 'Resources',     sub: 'Docs & guides' },
              { to: '/blog',          icon: '✍',  label: 'Blog',          sub: 'News & insights' },
              { to: '/careers',       icon: '🚀', label: 'Careers',       sub: 'Join the team' },
              { to: '/about',         icon: '◈',  label: 'About',         sub: 'Our story' },
              { to: '/contact',       icon: '✉',  label: 'Contact',       sub: 'Get in touch' },
            ].map(({ to, icon, label, sub }) => (
              <Link key={to} to={to} className="mobile-row">
                <span className="mobile-row-icon">{icon}</span>
                <span className="mobile-row-text">
                  <span className="mobile-row-label">{label}</span>
                  <span className="mobile-row-sub">{sub}</span>
                </span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mobile-row-arrow">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
            <div className="mobile-footer">
              <Link to="/contact" className="cta-pill full-width" onClick={() => setMobileOpen(false)}>
                Get Started →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
