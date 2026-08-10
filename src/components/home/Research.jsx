import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staggerContainer, staggerItem } from '../../animations/stagger.js';
import researchData from '../../data/research.json';

/**
 * Research — Editorial list of research articles and explorations.
 * Mirrors WritingIndex in visual language but for research/technical content.
 */
export default function Research() {
  return (
    <div className="flex flex-col gap-xl">
      {/* Section header */}
      <div className="flex items-baseline justify-between border-b border-border pb-sm">
        <h2 className="text-headline-sm font-display font-light text-text-primary">Research</h2>
        <span className="text-label-sm text-text-muted tracking-widest uppercase">Explorations</span>
      </div>

      {/* Research list */}
      <motion.div
        className="flex flex-col divide-y divide-border"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-80px' }}
      >
        {researchData.map((item) => (
          <motion.div
            key={item.id}
            variants={staggerItem}
            className="group"
          >
            <Link
              to={`/research/${item.slug}`}
              className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-xs py-md hover:bg-surface-alt transition-colors duration-200 -mx-xs px-xs rounded-sm"
            >
              {/* Title + Summary */}
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-body-lg font-light text-text-primary group-hover:text-text-secondary transition-colors">
                  {item.title}
                </h3>
                {item.summary && (
                  <p className="text-body-sm text-text-muted font-light">
                    {item.summary}
                  </p>
                )}
              </div>

              {/* Meta */}
              <div className="flex items-center gap-md shrink-0 md:text-right">
                {item.category && (
                  <span className="text-label-sm text-text-muted tracking-widest uppercase hidden md:block">
                    {item.category}
                  </span>
                )}
                <span className="text-label-sm text-text-muted">{item.date}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
