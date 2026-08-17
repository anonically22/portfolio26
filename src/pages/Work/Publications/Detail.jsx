import { useParams, Link } from 'react-router-dom'

/**
 * Publication Detail — individual paper/chapter.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Title, venue/publisher, date, role/advisor, abstract, DOI/link
 * - Data sourced from /data/publications.json by slug
 */
export default function PublicationDetail() {
  const { slug } = useParams()

  return (
    <section id="publication-detail" className="px-6 py-24 max-w-7xl mx-auto">
      <Link
        to="/work/publications"
        className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors duration-150"
      >
        ← Back to Publications
      </Link>
      <h1 className="text-4xl font-bold text-neutral-100 mt-6">
        Publication: <span className="text-neutral-400">{slug}</span>
      </h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Title, venue, date, role, abstract, DOI/link go here.
      </p>
    </section>
  )
}
