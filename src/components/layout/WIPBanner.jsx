import { useState } from 'react'
import { X, ArrowUpRight } from 'lucide-react'

const OLD_SITE_URL = 'https://anirbaan-sarkar-2025.vercel.app/'

/**
 * WIPBanner — shown sitewide until the new portfolio is complete.
 * Links back to the live 2025 portfolio on Vercel.
 * Dismissable per session (localStorage).
 */
export default function WIPBanner() {
  const [dismissed, setDismissed] = useState(
    () => sessionStorage.getItem('wip-banner-dismissed') === 'true'
  )

  if (dismissed) return null

  const handleDismiss = () => {
    sessionStorage.setItem('wip-banner-dismissed', 'true')
    setDismissed(true)
  }

  return (
    <div
      id="wip-banner"
      role="banner"
      className="relative z-50 w-full bg-neutral-900 border-b border-neutral-800 text-neutral-300 text-sm"
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0" />
          <span>This site is under construction.</span>
        </span>

        <a
          id="wip-banner-link"
          href={OLD_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-neutral-100 underline underline-offset-2 decoration-neutral-600 hover:decoration-neutral-300 transition-colors duration-200"
        >
          Visit the current portfolio
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <button
        id="wip-banner-dismiss"
        onClick={handleDismiss}
        aria-label="Dismiss banner"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-neutral-500 hover:text-neutral-200 hover:bg-neutral-800 transition-colors duration-150"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
