import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../animations/stagger.js';
import { fadeIn } from '../../animations/fade.js';
import siteData from '../../data/site.json';

/**
 * Hero — split layout: typographic statement (left) + hero image (right).
 * Image placeholder: fern-sage colored div, correct aspect ratio.
 * Drop /photos/hero.jpg into public/photos/ to replace the placeholder.
 *
 * TODO — Hero headline options (pick one, then remove this comment block):
 *   Option A: "Anirbaan Sarkar." (pure name, no descriptor)
 *   Option B: "Made by hand, made to last." (craft statement)
 *   Option C: "Looking for the right problem." (intent statement)
 *   Current fallback: the name from site.json, split into stacked words.
 */
export default function Hero() {
  return (
    <section id="hero" className="w-full border-b border-border">
      <motion.div
        className="max-w-5xl mx-auto px-sm md:px-md"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Two-column split: type left, image right */}
        <div className="flex flex-col md:flex-row md:items-stretch gap-0 py-xl md:pt-[100px] md:pb-[80px]">

          {/* Left column — typographic block */}
          <div className="flex flex-col gap-lg md:w-1/2 md:pr-lg">
            {/* Available indicator */}
            <motion.div variants={staggerItem} className="flex items-center gap-xs">
              {siteData.available && (
                <span className="flex items-center gap-2 text-label-sm text-text-muted tracking-widest uppercase">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-fern-dark animate-pulse" />
                  {siteData.availableText}
                </span>
              )}
            </motion.div>

            {/* Display headline — TODO: replace with chosen option above */}
            <motion.div variants={staggerItem}>
              <h1 className="font-display font-normal leading-none text-text-primary"
                  style={{ fontSize: 'clamp(48px, 8vw, 96px)', letterSpacing: '-0.03em' }}>
                {siteData.name.split(' ').map((word, i) => (
                  <span key={i} className="block">{word}</span>
                ))}
                <span className="block text-text-muted italic" style={{ fontSize: '0.65em' }}>
                  Sarkar.
                </span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.div
              variants={staggerItem}
              className="border-t border-border pt-md flex flex-col gap-md"
            >
              <p className="text-body-lg text-text-secondary font-light max-w-sm leading-relaxed">
                {siteData.tagline}
              </p>

              <div className="flex flex-col gap-1">
                <span className="text-label-sm text-text-muted tracking-widest uppercase">Based in</span>
                <span className="text-body-md text-text-primary">{siteData.location}</span>
              </div>
            </motion.div>

            {/* CTA row */}
            <motion.div variants={staggerItem} className="flex items-center gap-md">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-xs text-label-lg text-text-primary border-b border-text-primary pb-px hover:text-text-secondary hover:border-text-secondary transition-colors duration-200"
              >
                View selected work
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href={`mailto:${siteData.email}`}
                className="text-label-lg text-text-muted hover:text-text-primary transition-colors duration-200"
              >
                {siteData.email}
              </a>
            </motion.div>
          </div>

          {/* Right column — hero image placeholder */}
          <motion.div
            variants={staggerItem}
            className="md:w-1/2 relative overflow-hidden"
            style={{ minHeight: '420px' }}
          >
            {/* Placeholder box — fern-sage bg, correct 4:5 portrait ratio.
                Replace with <img src="/photos/hero.jpg" ...> when ready. */}
            <div
              className="absolute inset-0 flex items-end p-md"
              style={{ backgroundColor: 'var(--color-fern-mist)' }}
              aria-label="Hero image placeholder — drop /public/photos/hero.jpg to replace"
              role="img"
            >
              {/* Subtle texture label */}
              <span className="text-label-sm tracking-widest uppercase opacity-30 text-text-primary">
                hero.jpg
              </span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          variants={fadeIn}
          initial="initial"
          animate="animate"
          className="pb-md flex items-center gap-xs opacity-30"
        >
          <div className="w-px h-8 bg-text-muted" />
          <span className="text-caption text-text-muted tracking-widest uppercase">Scroll</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
