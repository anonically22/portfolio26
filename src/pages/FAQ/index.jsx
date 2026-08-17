/**
 * FAQ — frequently asked questions.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Accordion or list format
 * - Real questions people ask (content TBD)
 * - Data driven from /data/faq.json
 */
export default function FAQ() {
  return (
    <section id="faq" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">FAQ</h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Accordion/list driven from <code className="text-neutral-400">/data/faq.json</code>. Content TBD.
      </p>
    </section>
  )
}
