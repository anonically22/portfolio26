/**
 * Services — freelance/consulting offerings.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Service cards, each with a short description
 * - Offerings: dev, design, possibly IPR-adjacent (content TBD)
 * - Data driven from /data/services.json
 */
export default function Services() {
  return (
    <section id="services" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">Services</h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Service cards driven from <code className="text-neutral-400">/data/services.json</code>. Content TBD.
      </p>
    </section>
  )
}
