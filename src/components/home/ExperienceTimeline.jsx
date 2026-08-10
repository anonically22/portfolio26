import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../animations/stagger.js';
import experienceData from '../../data/experience.json';

/**
 * ExperienceTimeline — Vertical timeline of work experience entries.
 * Editorial list format: no graphic timeline decoration, structured by spacing and type.
 */
export default function ExperienceTimeline() {
  return (
    <div className="flex flex-col gap-xl">
      {/* Section header */}
      <div className="flex items-baseline justify-between border-b border-border pb-sm">
        <h2 className="text-headline-sm font-display font-light text-text-primary">Experience</h2>
        <span className="text-label-sm text-text-muted tracking-widest uppercase">Timeline</span>
      </div>

      {/* Timeline entries */}
      <motion.div
        className="flex flex-col divide-y divide-border"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-80px' }}
      >
        {experienceData.map((entry) => (
          <motion.div
            key={entry.id}
            variants={staggerItem}
            className="flex flex-col md:flex-row md:items-start gap-sm md:gap-lg py-md group"
          >
            {/* Period column */}
            <div className="md:w-48 shrink-0">
              <span className="text-label-sm text-text-muted tracking-wide">{entry.period}</span>
            </div>

            {/* Content column */}
            <div className="flex flex-col gap-xs flex-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-body-lg font-light text-text-primary">{entry.role}</h3>
                <span className="text-label-md text-text-secondary">{entry.company}</span>
              </div>
              <p className="text-body-sm text-text-muted font-light leading-relaxed">
                {entry.description}
              </p>

              {/* Tags */}
              {entry.tags && entry.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-xs">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-label-sm text-text-muted bg-surface-alt border border-border px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
