import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { GitFork, ExternalLink, Mail } from 'lucide-react'

const SOCIAL_LINKS = [
  { id: 'footer-github', label: 'GitHub', href: 'https://github.com/anirbaansarkar', icon: GitFork },
  { id: 'footer-linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/anirbaansarkar', icon: ExternalLink },
  { id: 'footer-email', label: 'Email', href: 'mailto:hello@anirbaan.com', icon: Mail },
]

const NAV_LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/**
 * Footer — social links, site nav, live IST clock (Frosted Fern styling).
 */
export default function Footer() {
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const update = () => {
      setIstTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer
      id="site-footer"
      className="bg-[var(--color-ink)] text-[var(--color-paper)] px-6 py-10"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-[var(--color-fern-mist)]/20 pt-12">
        {/* Brand + clock */}
        <div className="flex flex-col gap-4">
          <Link
            to="/"
            className="text-lg font-medium tracking-tight hover:text-[var(--color-fern-mist)] transition-colors duration-150"
          >
            Anirbaan Sarkar
          </Link>
          {istTime && (
            <span
              id="footer-ist-clock"
              className="text-xs text-[var(--color-fern-mist)]/60 font-mono tabular-nums uppercase"
              title="Current time in IST"
            >
              {istTime} / INDIA_IST
            </span>
          )}
        </div>

        {/* Nav */}
        <nav aria-label="Footer navigation" className="flex flex-col gap-3 font-mono text-sm">
          {NAV_LINKS.map(({ label, to }, idx) => (
            <Link
              key={to}
              to={to}
              id={`footer-nav-${label.toLowerCase()}`}
              className="text-[var(--color-paper)]/70 hover:text-[var(--color-fern-mist)] transition-colors duration-150 w-fit flex items-center gap-2"
            >
              <span className="opacity-50">0{idx + 1}_</span>
              {label.toUpperCase()}
            </Link>
          ))}
        </nav>

        {/* Socials */}
        <div className="flex flex-col gap-3 font-mono text-sm">
          {SOCIAL_LINKS.map(({ id, label, href, icon: Icon }) => (
            <a
              key={id}
              id={id}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-paper)]/70 hover:text-[var(--color-fern-mist)] transition-colors duration-150 flex items-center gap-2"
            >
              <Icon className="w-4 h-4" />
              {label.toUpperCase()}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-16 pt-6 border-t border-[var(--color-fern-mist)]/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-[var(--color-paper)]/40">
        <p>
          © {new Date().getFullYear()} ANIRBAAN SARKAR. ALL RIGHTS RESERVED.
        </p>
        <p>
          DESIGN SYSTEM: FROSTED FERN
        </p>
      </div>
    </footer>
  )
}
