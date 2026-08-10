import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../animations/fade.js';
import siteData from '../../data/site.json';

/**
 * About — Oversized typographic statement section.
 * Typography-first design: massive viewport-relative display type carries the visual weight.
 */
export default function About() {
  return (
    <motion.div
      className="flex flex-col gap-lg py-xl w-full"
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: '-100px' }}
    >
      {/* Oversized role statement */}
      <h2
        className="font-display font-light leading-none tracking-tight text-text-primary"
        style={{ fontSize: 'clamp(52px, 10vw, 120px)', letterSpacing: '-0.04em' }}
      >
        <span className="block">DESIGN</span>
        <span className="block">FIRST</span>
        <span className="block text-text-muted">DEVELOPER</span>
      </h2>

      {/* Statement body */}
      <div className="flex flex-col md:flex-row md:justify-between gap-md border-t border-border pt-md">
        <p className="text-body-lg text-text-secondary font-light max-w-lg leading-relaxed">
          I build interfaces that bridge the gap between a designer's vision and engineering precision.
          Every decision — typographic, spatial, interactive — is intentional.
        </p>

        <div className="flex flex-col gap-sm shrink-0 md:text-right">
          <span className="text-label-sm text-text-muted tracking-widest uppercase">Specialties</span>
          <ul className="flex flex-col gap-1 text-body-sm text-text-secondary font-light">
            <li>React · Vite · TypeScript</li>
            <li>Framer Motion · CSS Architecture</li>
            <li>Figma · Design Systems</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
