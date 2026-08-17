import { useParams, Link } from 'react-router-dom'

/**
 * CaseStudy — individual project deep-dive.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Role, stack, problem, solution, visuals, links
 * - Data sourced from /data/projects.json by slug
 */
export default function CaseStudy() {
  const { slug } = useParams()

  return (
    <section id="case-study" className="px-6 py-24 max-w-7xl mx-auto">
      <Link
        to="/work/projects"
        className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors duration-150"
      >
        ← Back to Projects
      </Link>
      <h1 className="text-4xl font-bold text-neutral-100 mt-6">
        Project: <span className="text-neutral-400">{slug}</span>
      </h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Full case study — role, stack, problem, solution, visuals — goes here.
      </p>
    </section>
  )
}
