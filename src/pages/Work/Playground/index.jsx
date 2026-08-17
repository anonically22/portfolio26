/**
 * Playground — experiments/animations/interactive builds.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Grid of experiments: thumbnail + one-line description
 * - Data-driven from /data/playground.json
 * - Adding a new experiment = new JSON entry, no code change
 * - Each entry → detail view or live demo/embed (TBD)
 */
export default function Playground() {
  return (
    <section id="playground" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">Playground</h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Data-driven from <code className="text-neutral-400">/data/playground.json</code>.
        Grid of experiments — thumbnail + one-liner — goes here.
      </p>
    </section>
  )
}
