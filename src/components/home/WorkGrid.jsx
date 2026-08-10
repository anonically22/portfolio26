import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staggerContainer, staggerItem } from '../../animations/stagger.js';
import projectsData from '../../data/projects.json';

/**
 * WorkGrid — JSON-driven project card grid.
 * Reads from src/data/projects.json. Adding a project = adding one object to that file.
 *
 * Featured projects (featured: true) render as large editorial tiles.
 * Non-featured projects render as compact list rows below.
 */
export default function WorkGrid() {
  const featured = projectsData.filter((p) => p.featured);
  const rest     = projectsData.filter((p) => !p.featured);

  return (
    <section id="work" className="w-full">
      {/* Section label */}
      <div className="max-w-5xl mx-auto px-sm md:px-md pt-xl pb-md border-b border-border">
        <span className="text-label-sm text-text-muted tracking-widest uppercase">
          Selected Work
        </span>
      </div>

      {/* Featured editorial tiles */}
      <motion.div
        className="w-full flex flex-col"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-80px' }}
      >
        {featured.map((project, index) => (
          <motion.div
            key={project.id}
            variants={staggerItem}
            className="group w-full flex flex-col md:flex-row border-b border-border"
            style={{ minHeight: '60vh' }}
          >
            {/* Image half */}
            <div
              className="w-full md:w-1/2 relative overflow-hidden"
              style={{ minHeight: '36vh' }}
            >
              {project.cover && !project.cover.includes('placeholder') ? (
                <img
                  src={project.cover}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out group-hover:scale-[1.03]"
                />
              ) : (
                /* Branded placeholder when no image exists */
                <div
                  className="absolute inset-0 flex items-end p-md transition-colors duration-500"
                  style={{ backgroundColor: project.accentColor || 'var(--color-fern-mist)' }}
                >
                  <span className="text-[18vw] md:text-[9vw] font-display font-light leading-none text-text-primary opacity-10 select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
            </div>

            {/* Text half */}
            <div className="w-full md:w-1/2 bg-text-primary text-surface flex items-center p-md md:p-xl">
              <div className="w-full max-w-lg flex flex-col gap-md">
                {/* Meta row */}
                <div className="flex items-center justify-between">
                  <span className="text-label-sm opacity-50 tracking-widest uppercase">{project.category}</span>
                  <span className="text-label-sm opacity-50">{project.year}</span>
                </div>

                {/* Title */}
                <h2 className="font-display font-normal leading-tight" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
                  {project.title}
                </h2>

                {/* Role + tools */}
                <div className="flex flex-col gap-1">
                  <span className="text-label-sm opacity-40 tracking-widest uppercase">{project.role}</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {project.tools?.map((tool) => (
                      <span key={tool} className="text-caption opacity-50 border border-surface/20 px-2 py-0.5 rounded-sm">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <p className="text-body-md opacity-60 font-light">
                  {project.summary}
                </p>

                {/* CTA */}
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-xs text-label-lg border-b border-surface/30 pb-px w-fit mt-sm opacity-60 hover:opacity-100 transition-opacity duration-200"
                >
                  View case study
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Non-featured projects — compact list */}
      {rest.length > 0 && (
        <motion.div
          className="max-w-5xl mx-auto px-sm md:px-md flex flex-col"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-60px' }}
        >
          {rest.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <Link
                to={`/projects/${project.slug}`}
                className="group flex items-center justify-between py-md border-b border-border hover:pl-sm transition-all duration-200"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-body-lg text-text-primary font-light group-hover:text-text-secondary transition-colors">
                    {project.title}
                  </span>
                  <span className="text-label-sm text-text-muted tracking-wide">{project.category} — {project.year}</span>
                </div>
                <span className="text-text-muted opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
                  ↗
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
