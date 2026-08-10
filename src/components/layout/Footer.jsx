import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../animations/fade.js';
import socialsData from '../../data/socials.json';
import siteData from '../../data/site.json';

/**
 * Footer — Contact section + global footer.
 * id="contact" makes it the anchor target for the nav "Contact" link.
 * SHOW_BANNER flip is the only step between this build and going live.
 */
export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="contact" className="bg-text-primary text-surface mt-auto pt-xl pb-md px-sm md:px-md">
      <div className="w-full max-w-5xl mx-auto flex flex-col gap-xl">

        {/* ── CTA Headline ── */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-60px' }}
        >
          <a
            href={`mailto:${siteData.email}`}
            className="block group"
            aria-label={`Send email to ${siteData.email}`}
          >
            <h2
              className="font-display font-normal leading-none tracking-tight group-hover:opacity-80 transition-opacity duration-300"
              style={{ fontSize: 'clamp(40px, 8vw, 110px)' }}
            >
              Let's work<br />
              <span className="italic opacity-70">together.</span>
              <span className="inline-block ml-4 text-[0.4em] align-top translate-y-2 opacity-60 group-hover:translate-x-2 transition-transform duration-300">
                ↗
              </span>
            </h2>
          </a>
          <p className="mt-md text-body-md opacity-50 font-light">
            {siteData.email}
          </p>
        </motion.div>

        {/* ── Footer links ── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 text-caption border-t border-surface/10 pt-lg">

          {/* Site links */}
          <div className="flex flex-col gap-2 opacity-60">
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:opacity-100 transition-opacity tracking-widest uppercase"
            >
              Home
            </a>
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="hover:opacity-100 transition-opacity tracking-widest uppercase"
            >
              Work
            </a>
            <a
              href="#photography"
              onClick={(e) => { e.preventDefault(); document.querySelector('#photography')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="hover:opacity-100 transition-opacity tracking-widest uppercase"
            >
              Photography
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="opacity-50 hover:opacity-100 transition-opacity flex flex-col gap-1 md:text-center cursor-pointer"
            aria-label="Back to top"
          >
            <span className="tracking-widest uppercase">Back to top</span>
            <div className="h-px w-full bg-surface/30" />
          </button>

          {/* Socials */}
          <div className="flex flex-col md:flex-row gap-4 opacity-60">
            {socialsData.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition-opacity tracking-widest uppercase"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {/* ── Copyright ── */}
        <div className="w-full border-t border-surface/10 pt-4 flex justify-between text-label-sm opacity-30">
          <span>© {new Date().getFullYear()} {siteData.author}</span>
          <span>Built with intention.</span>
        </div>
      </div>
    </footer>
  );
}
