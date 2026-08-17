import { useParams, Link } from 'react-router-dom'

/**
 * Playground Detail — individual experiment.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Detail view OR embedded live demo/CodePen-style (TBD per entry)
 * - Data sourced from /data/playground.json by slug
 */
export default function PlaygroundDetail() {
  const { slug } = useParams()

  return (
    <section id="playground-detail" className="px-6 py-24 max-w-7xl mx-auto">
      <Link
        to="/work/playground"
        className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors duration-150"
      >
        ← Back to Playground
      </Link>
      <h1 className="text-4xl font-bold text-neutral-100 mt-6">
        Experiment: <span className="text-neutral-400">{slug}</span>
      </h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Detail view or live demo embed goes here.
      </p>
    </section>
  )
}
