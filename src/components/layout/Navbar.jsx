import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { id: '01', label: 'HOME', to: '/' },
  { id: '02', label: 'WORK', to: '/work' },
  { id: '03', label: 'SERVICES', to: '/services' },
  { id: '04', label: 'FAQ', to: '/faq' },
  { id: '05', label: 'ABOUT', to: '/about' },
  { id: '06', label: 'CONTACT', to: '/contact' },
]

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [time, setTime] = useState(new Date())
  const location = useLocation()
  
  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  // Live time
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  return (
    <>
      {/* 
        DESKTOP: Left Column 
        MOBILE: Bottom Bar 
      */}
      <nav
        id="navigation"
        className="
          fixed z-40 bg-[var(--color-paper)] border-[var(--color-fern-mist)]
          /* Mobile: Bottom Bar */
          bottom-0 left-0 right-0 h-16 border-t flex items-center justify-between px-4
          /* Desktop: Left Column */
          md:top-0 md:bottom-0 md:right-auto md:w-64 md:h-auto md:border-t-0 md:border-r md:flex-col md:items-start md:justify-start md:px-6 md:py-8
        "
      >
        {/* Logomark / Greeting Placeholder */}
        <div className="flex items-center gap-3 md:mb-12">
          {/* Spiral pinwheel placeholder */}
          <div className="w-6 h-6 rounded-full border border-[var(--color-fern-deep)] flex items-center justify-center text-[8px] font-mono text-[var(--color-fern-deep)]">
            ✱
          </div>
          <Link
            to="/"
            className="text-sm font-semibold tracking-tight text-[var(--color-ink)] hover:text-[var(--color-fern-deep)] transition-colors hidden md:block"
          >
            Anirbaan Sarkar
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex flex-col gap-4 font-mono text-sm w-full">
          {NAV_LINKS.map(({ id, label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 group transition-colors ${
                  isActive ? 'text-[var(--color-fern-deep)]' : 'text-[var(--color-ink)]/70 hover:text-[var(--color-ink)]'
                }`
              }
              end={to === '/'}
            >
              <span className="opacity-50 group-hover:opacity-100 transition-opacity">[{id}]</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        {/* Live Meta (Desktop Bottom, Mobile Hidden or Minimal) */}
        <div className="hidden md:block mt-auto font-mono text-xs text-[var(--color-ink)]/50 uppercase">
          <div>{formattedTime}</div>
          <div>INDIA_IST</div>
        </div>

        {/* Mobile: Current Section & Menu Toggle */}
        <div className="md:hidden flex items-center gap-4 font-mono text-sm text-[var(--color-ink)]">
          <span className="uppercase">
            {NAV_LINKS.find(link => link.to === location.pathname || (link.to !== '/' && location.pathname.startsWith(link.to)))?.label || 'HOME'}
          </span>
        </div>
        
        <button
          className="md:hidden p-2 text-[var(--color-ink)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-[var(--color-paper)] flex flex-col pt-20 px-6 font-mono text-lg gap-6">
          {NAV_LINKS.map(({ id, label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 border-b border-[var(--color-fern-mist)]/30 pb-4 ${
                  isActive ? 'text-[var(--color-fern-deep)]' : 'text-[var(--color-ink)]'
                }`
              }
              end={to === '/'}
            >
              <span className="opacity-50 text-sm">[{id}]</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </>
  )
}
