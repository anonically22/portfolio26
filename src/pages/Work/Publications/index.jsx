/**
 * Publications — research papers, IP chapters, ongoing work.
 * Phase 0: shell only.
 *
 * Will contain:
 * - IEEE REACS 2025 (cryptographic forgery detection)
 * - IP chapter (Fundamentals of IPR and Higher Education)
 * - Ongoing: Advanced Cyber Security Threat Detection
 * - Each entry: title, venue/publisher, date, role/advisor, abstract, DOI/link
 * - Data driven from /data/publications.json
 */
export default function Publications() {
  return (
    <section id="publications" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">Publications</h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Data-driven from <code className="text-neutral-400">/data/publications.json</code>.
        Each entry: title, venue, date, role, abstract, DOI/link.
      </p>
    </section>
  )
}
