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
 * Footer — social links, site nav, live IST clock (structure ready, content TBD).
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
      className="border-t border-neutral-800/60 bg-neutral-950 px-6 py-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Brand + clock */}
        <div className="flex flex-col gap-2">
          <Link
            to="/"
            className="text-sm font-semibold text-neutral-100 hover:text-white transition-colors duration-150"
          >
            Anirbaan Sarkar
          </Link>
          {istTime && (
            <span
              id="footer-ist-clock"
              className="text-xs text-neutral-500 font-mono tabular-nums"
              title="Current time in IST"
            >
              {istTime} IST
            </span>
          )}
        </div>

        {/* Nav */}
        <nav aria-label="Footer navigation" className="flex flex-col gap-2">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              id={`footer-nav-${label.toLowerCase()}`}
              className="text-sm text-neutral-500 hover:text-neutral-200 transition-colors duration-150 w-fit"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Socials */}
        <div className="flex items-start gap-4">
          {SOCIAL_LINKS.map(({ id, label, href, icon: Icon }) => (
            <a
              key={id}
              id={id}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-neutral-200 transition-colors duration-150"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-neutral-800/40">
        <p className="text-xs text-neutral-600">
          © {new Date().getFullYear()} Anirbaan Sarkar. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
