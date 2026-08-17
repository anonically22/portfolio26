/**
 * Projects — Flagship Projects list.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Grid/list of flagship projects driven by /data/projects.json
 * - Each card links to /work/projects/:slug (case study)
 * - Projects: SubsTrack, Workbench, Second Look, + TBD
 */
export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">Flagship Projects</h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Data-driven from <code className="text-neutral-400">/data/projects.json</code>.
        Each entry links to a case-study page.
      </p>
    </section>
  )
}
