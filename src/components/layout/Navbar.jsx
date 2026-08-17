import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About me', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/**
 * Navbar — fixed top bar with full-screen overlay nav (Phase 0 structure).
 * Overlay interaction/animation is a Phase 2 concern.
 */
export default function Navbar() {
  const [overlayOpen, setOverlayOpen] = useState(false)

  // Lock body scroll while overlay is open
  useEffect(() => {
    if (overlayOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [overlayOpen])

  const closeOverlay = () => setOverlayOpen(false)

  return (
    <>
      {/* Top bar */}
      <header
        id="navbar"
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 border-b border-neutral-800/60 bg-neutral-950/80 backdrop-blur-md"
      >
        <Link
          to="/"
          id="navbar-logo"
          className="text-sm font-semibold tracking-tight text-neutral-100 hover:text-white transition-colors duration-150"
          onClick={closeOverlay}
        >
          Anirbaan Sarkar
        </Link>

        <button
          id="navbar-menu-toggle"
          onClick={() => setOverlayOpen((v) => !v)}
          aria-label={overlayOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={overlayOpen}
          aria-controls="nav-overlay"
          className="p-2 rounded-md text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 transition-colors duration-150"
        >
          {overlayOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Full-screen overlay */}
      {overlayOpen && (
        <nav
          id="nav-overlay"
          role="navigation"
          aria-label="Site navigation"
          className="fixed inset-0 z-30 bg-neutral-950/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 pt-20"
        >
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              id={`nav-link-${label.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={closeOverlay}
              className={({ isActive }) =>
                [
                  'text-3xl sm:text-4xl font-semibold tracking-tight transition-colors duration-150',
                  isActive
                    ? 'text-neutral-100'
                    : 'text-neutral-500 hover:text-neutral-200',
                ].join(' ')
              }
              end={to === '/'}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </>
  )
}
