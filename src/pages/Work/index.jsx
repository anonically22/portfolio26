import { Link } from 'react-router-dom'

/**
 * Work — index page.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Preview block: Flagship Projects → /work/projects
 * - Preview block: Playground → /work/playground
 * - Preview block: Publications → /work/publications
 */
export default function Work() {
  const subsections = [
    { label: 'Flagship Projects', to: '/work/projects', description: 'Case-study depth work.' },
    { label: 'Playground', to: '/work/playground', description: 'Experiments, animations, interactive builds.' },
    { label: 'Publications', to: '/work/publications', description: 'Research papers, IP chapters, ongoing work.' },
  ]

  return (
    <section id="work" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">Work</h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Three subsections, each with its own full page.
      </p>
      <ul className="mt-10 flex flex-col gap-4">
        {subsections.map(({ label, to, description }) => (
          <li key={to}>
            <Link
              to={to}
              className="block p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 hover:border-neutral-600 transition-colors duration-150"
            >
              <span className="text-neutral-200 font-semibold">{label}</span>
              <span className="block text-xs text-neutral-500 mt-1">{description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
