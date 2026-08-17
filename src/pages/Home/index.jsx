/**
 * Home — Landing/Hero page.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Hero (identity statement, punny/playful tone)
 * - Preview strip: Flagship Projects (2–3 teaser cards → /work/projects)
 * - Preview strip: Playground (teaser → /work/playground)
 * - Preview strip: Publications (teaser → /work/publications)
 * - Hobbies/Philosophy teaser
 * - About teaser → /about
 */
export default function Home() {
  return (
    <section id="home" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">
        Home — Hero
      </h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Identity statement, project previews, and section teasers go here.
      </p>
    </section>
  )
}
