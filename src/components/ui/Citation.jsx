import { Link } from 'react-router-dom'

export default function Citation({ index, label, to }) {
  // If no `to` is provided, render as a span (decorative). If provided, render as a Link.
  const Content = (
    <span className="font-mono text-xs font-medium tracking-wide uppercase group-hover:text-[var(--color-fern-deep)] transition-colors">
      {index}_{label}
    </span>
  )

  if (to) {
    return (
      <Link to={to} className="group inline-flex items-center">
        {Content}
      </Link>
    )
  }

  return <span className="group inline-flex items-center">{Content}</span>
}
