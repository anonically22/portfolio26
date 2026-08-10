import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staggerContainer, staggerItem } from '../../animations/stagger.js';
import projectsData from '../../data/projects.json';

/**
 * SelectedWork — Featured project panels displayed as full-width editorial tiles.
 * Each tile splits into an image half and a text half.
 * Gracefully handles projects with no image by showing a styled placeholder.
 */
export default function SelectedWork() {
  const featuredProjects = projectsData.filter((p) => p.featured);

  return (
    <motion.div
      className="w-full flex flex-col"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      {featuredProjects.map((project, index) => (
        <motion.div
          key={project.id}
          variants={staggerItem}
          className="group w-full flex flex-col md:flex-row border-b border-border"
          style={{ minHeight: '70vh' }}
        >
          {/* Image half */}
          <div
            className="w-full md:w-1/2 relative overflow-hidden"
            style={{ minHeight: '40vh' }}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out group-hover:scale-[1.03]"
              />
            ) : (
              /* Branded placeholder when no image exists yet */
              <div
                className="absolute inset-0 flex items-end p-md transition-colors duration-500"
                style={{ backgroundColor: project.accentColor || 'var(--color-neutral-100)' }}
              >
                <span className="text-[18vw] md:text-[9vw] font-display font-light leading-none text-text-primary opacity-10 select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            )}
          </div>

          {/* Text half */}
          <div className="w-full md:w-1/2 bg-text-primary text-surface flex items-center p-md md:p-xl transition-colors duration-500">
            <div className="w-full max-w-lg flex flex-col gap-md">
              {/* Meta row */}
              <div className="flex items-center justify-between">
                <span className="text-label-sm opacity-50 tracking-widest uppercase">{project.category}</span>
                <span className="text-label-sm opacity-50">{project.year}</span>
              </div>

              {/* Title */}
              <h2 className="text-headline-lg font-display font-light leading-tight">
                {project.title}
              </h2>

              {/* Subtitle */}
              <p className="text-body-md opacity-60 font-light">
                {project.subtitle}
              </p>

              {/* CTA */}
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-xs text-label-lg border-b border-surface/40 pb-px w-fit mt-sm opacity-70 hover:opacity-100 transition-opacity duration-200"
              >
                View case study
                <span>↗</span>
              </Link>
            </div>
          </div>
        </motion.div>
      ))}

      {/* View all link */}
      <div className="flex justify-center py-lg border-b border-border">
        <Link
          to="/projects"
          className="text-label-md text-text-muted hover:text-text-primary transition-colors duration-200 tracking-widest uppercase border-b border-border pb-px"
        >
          View all projects
        </Link>
      </div>
    </motion.div>
  );
}
