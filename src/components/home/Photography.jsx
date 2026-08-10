import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../animations/fade.js';
import PhotoGrid from './PhotoGrid.jsx';

/**
 * Photography — the transition zone.
 * Tone shifts here from professional/technical above to personal/photographic.
 * Sits in the natural scroll order of the home page — NOT a separate route.
 *
 * TODO: Replace the placeholder bridge paragraph with actual copy before launch.
 */
export default function Photography() {
  return (
    <section id="photography" className="w-full">
      {/* Section label */}
      <div className="max-w-5xl mx-auto px-sm md:px-md pt-xl pb-md border-b border-border">
        <span className="text-label-sm text-text-muted tracking-widest uppercase">
          Photography
        </span>
      </div>

      {/* ── Transition bridge ── */}
      {/* This paragraph is the seam between Work above and Photography below.
          Looser whitespace and a slightly softer type treatment signal the shift in tone. */}
      <motion.div
        className="max-w-5xl mx-auto px-sm md:px-md py-xl border-b border-border"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-80px' }}
      >
        {/* TODO: Replace with real copy — this is a placeholder */}
        <p
          className="font-display font-normal text-text-secondary leading-relaxed max-w-2xl"
          style={{ fontSize: 'clamp(22px, 3vw, 36px)', letterSpacing: '-0.01em' }}
        >
          Outside the work, I carry a camera. Not to document — more to slow down and look at things properly.
          {' '}
          <span className="text-text-muted">
            {/* Second clause — optional, replace or remove */}
            These are from the in-between moments.
          </span>
        </p>
      </motion.div>

      {/* ── Photo grid ── */}
      <div className="max-w-5xl mx-auto px-sm md:px-md py-xl">
        <PhotoGrid />
      </div>
    </section>
  );
}
