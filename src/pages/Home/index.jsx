import { Link } from 'react-router-dom'
import Citation from '../../components/ui/Citation'

/**
 * Home — Landing/Hero page.
 * Phase 2 structure with Frosted Fern design system applied.
 */
export default function Home() {
  return (
    <div id="home" className="w-full">
      {/* SECTION 1 & 2: Greeting & Big Statement */}
      <section className="px-6 py-24 md:py-32 max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-full border border-[var(--color-fern-deep)] flex items-center justify-center text-[10px] font-mono text-[var(--color-fern-deep)]">
            ✱
          </div>
          <span className="font-mono text-sm tracking-wide text-[var(--color-ink)]/70">
            HELLO, WELCOME.
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-[var(--color-ink)] leading-[1.1] mb-12">
          I'm Anirbaan —<br className="hidden md:block" /> developer, designer &<br className="hidden md:block" /> IPR researcher.
        </h1>

        {/* SECTION 3: Capability Tags */}
        <div className="font-mono text-sm md:text-base text-[var(--color-ink)]/80 max-w-2xl leading-relaxed">
          I do <span className="bg-[var(--color-cream)] px-2 py-0.5 rounded text-[var(--color-fern-deep)]">full-stack web</span>, <span className="bg-[var(--color-cream)] px-2 py-0.5 rounded text-[var(--color-fern-deep)]">interaction design</span>, <span className="bg-[var(--color-cream)] px-2 py-0.5 rounded text-[var(--color-fern-deep)]">legal research</span>, and everything in between.
        </div>
      </section>

      {/* SECTION 4: Project Grid */}
      <section className="px-6 py-20 max-w-5xl mx-auto border-t border-[var(--color-fern-mist)]/30">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-2xl font-medium">Selected Work</h2>
          <Citation index="00" label="VIEW ALL WORK" to="/work" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Teaser 1 */}
          <Link to="/work/projects/substrack" className="group block">
            <div className="aspect-[4/3] bg-[var(--color-cream)] rounded-lg mb-4 flex items-center justify-center transition-colors group-hover:bg-[var(--color-fern-sage)]/20">
              <span className="font-mono text-[var(--color-fern-deep)]">IMAGE_PLACEHOLDER</span>
            </div>
            <Citation index="01" label="SUBSTRACK" />
            <p className="mt-2 text-sm text-[var(--color-ink)]/70 font-mono">Subscription tracking app</p>
          </Link>
          
          {/* Teaser 2 */}
          <Link to="/work/projects/workbench" className="group block">
            <div className="aspect-[4/3] bg-[var(--color-cream)] rounded-lg mb-4 flex items-center justify-center transition-colors group-hover:bg-[var(--color-fern-sage)]/20">
              <span className="font-mono text-[var(--color-fern-deep)]">IMAGE_PLACEHOLDER</span>
            </div>
            <Citation index="02" label="WORKBENCH" />
            <p className="mt-2 text-sm text-[var(--color-ink)]/70 font-mono">Internal tooling platform</p>
          </Link>
        </div>
      </section>

      {/* SECTION 5: Stats/Bio Block */}
      <section className="px-6 py-24 bg-[var(--color-cream)] text-[var(--color-ink)]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-medium mb-8 max-w-2xl">
            Still scrolling? Here's my background.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 font-mono text-sm">
            <div>
              <div className="text-[var(--color-fern-deep)] mb-2">EXPERIENCE</div>
              <p className="leading-relaxed opacity-80">Building digital products for X years. Bridging the gap between engineering, design, and intellectual property law.</p>
            </div>
            <div>
              <div className="text-[var(--color-fern-deep)] mb-2">EDUCATION</div>
              <p className="leading-relaxed opacity-80">Degree in Law & Computer Science. Specialized in Intellectual Property Rights.</p>
            </div>
            <div>
              <div className="text-[var(--color-fern-deep)] mb-2">CURRENTLY</div>
              <p className="leading-relaxed opacity-80">Available for freelance opportunities and full-time roles starting late 2026.</p>
            </div>
          </div>
          <div className="mt-12">
            <Citation index="03" label="READ FULL BIO" to="/about" />
          </div>
        </div>
      </section>

      {/* SECTION 6: Philosophies Grid */}
      <section className="px-6 py-24 max-w-5xl mx-auto">
        <h2 className="text-2xl font-medium mb-12">How I think</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          <div>
            <Citation index="01" label="FUNCTION OVER FORM (UNTIL IT MATTERS)" />
            <p className="mt-4 text-lg text-[var(--color-ink)]/80 leading-relaxed">
              Design should serve the content, not overshadow it. But when a moment calls for delight, pull out all the stops.
            </p>
          </div>
          <div>
            <Citation index="02" label="OPEN SOURCE ETHOS" />
            <p className="mt-4 text-lg text-[var(--color-ink)]/80 leading-relaxed">
              Knowledge compounds when shared. I believe in documenting processes, open-sourcing tools, and building in public.
            </p>
          </div>
          <div>
            <Citation index="03" label="DETAILS ARE THE DESIGN" />
            <p className="mt-4 text-lg text-[var(--color-ink)]/80 leading-relaxed">
              The last 10% of polish takes 90% of the time, but it's what separates a good product from an unforgettable one.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7: Closing CTA */}
      <section className="px-6 py-32 bg-[var(--color-ink)] text-[var(--color-paper)]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-medium mb-8">
            Let's build something.
          </h2>
          <Citation index="04" label="SAY_HELLO@EXAMPLE.COM" to="/contact" />
        </div>
      </section>
    </div>
  )
}
