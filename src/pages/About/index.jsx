/**
 * About — multi-subsection page.
 * Phase 0: shell only.
 *
 * Will contain:
 * - Bio / who-you-are statement
 * - Education: Techno India B.Tech CS, LL.B IPR at IIT Kharagpur
 *   (data from /data/education.json)
 * - Experience: Leonard Corporate Solutions, O/o CGPDTM
 *   (data from /data/experience.json)
 * - Hobbies & Philosophy: photography, cycling, video/photo editing
 * - Link out to site2 (anirbaan.anonically) — placeholder/teaser until site2 exists
 */
export default function About() {
  return (
    <section id="about" className="px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-neutral-100">About me</h1>
      <p className="mt-4 text-neutral-500 text-sm">
        Phase 0 shell. Multi-subsection: Bio, Education, Experience, Hobbies &amp; Philosophy,
        + site2 teaser.
      </p>
    </section>
  )
}
