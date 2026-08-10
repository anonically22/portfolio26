import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../../components/common/SEO.jsx';
import { useProject } from '../../hooks/useProject.js';
import { staggerContainer, staggerItem } from '../../animations/stagger.js';

/**
 * ProjectDetail — dynamic single project page.
 * Reads the matching entry from src/data/projects.json by slug.
 * Adding a new project requires ONLY adding an object to projects.json —
 * no new component, no new route.
 */
export default function ProjectDetail() {
  const { slug } = useParams();
  const { project, notFound } = useProject(slug);

  /* ── Not found state ─────────────────────────── */
  if (notFound) {
    return (
      <div className="max-w-5xl mx-auto px-sm md:px-md py-xl flex flex-col gap-md">
        <p className="text-label-sm text-text-muted tracking-widest uppercase">404</p>
        <h1 className="font-display font-normal text-text-primary" style={{ fontSize: 'clamp(36px, 5vw, 64px)' }}>
          Project not found.
        </h1>
        <p className="text-body-md text-text-secondary">
          There's no project at <code className="font-mono text-sm">/projects/{slug}</code>.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-xs text-label-md text-text-primary border-b border-text-primary pb-px w-fit hover:opacity-70 transition-opacity"
        >
          ← Back home
        </Link>
      </div>
    );
  }

  /* ── Loading state ───────────────────────────── */
  if (!project) {
    return (
      <div className="max-w-5xl mx-auto px-sm md:px-md py-xl">
        <div className="animate-pulse h-12 w-48 bg-border rounded" />
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${project.title} — Anirbaan Sarkar`}
        description={project.summary || project.subtitle}
      />

      <motion.article
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="max-w-5xl mx-auto px-sm md:px-md"
      >
        {/* ── Header ── */}
        <motion.div variants={staggerItem} className="pt-xl pb-md border-b border-border">
          {/* Back link */}
          <Link
            to="/"
            onClick={() => {
              // if navigating from within the SPA, scroll to work section
              setTimeout(() => {
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="inline-flex items-center gap-1 text-label-sm text-text-muted hover:text-text-primary transition-colors mb-lg block"
          >
            ← Selected Work
          </Link>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-md mb-md">
            <span className="text-label-sm text-text-muted tracking-widest uppercase">{project.category}</span>
            <span className="text-label-sm text-text-muted">·</span>
            <span className="text-label-sm text-text-muted">{project.year}</span>
            {project.role && (
              <>
                <span className="text-label-sm text-text-muted">·</span>
                <span className="text-label-sm text-text-muted">{project.role}</span>
              </>
            )}
          </div>

          {/* Title */}
          <h1
            className="font-display font-normal text-text-primary leading-none"
            style={{ fontSize: 'clamp(48px, 7vw, 96px)', letterSpacing: '-0.02em' }}
          >
            {project.title}
          </h1>

          {project.summary && (
            <p className="mt-md text-body-lg text-text-secondary font-light max-w-2xl leading-relaxed">
              {project.summary}
            </p>
          )}
        </motion.div>

        {/* ── Cover image ── */}
        {project.cover && (
          <motion.div variants={staggerItem} className="w-full border-b border-border overflow-hidden">
            <img
              src={project.cover}
              alt={`${project.title} cover`}
              loading="lazy"
              className="w-full object-cover"
              style={{ maxHeight: '70vh' }}
            />
          </motion.div>
        )}

        {/* ── Meta + tools sidebar layout ── */}
        <motion.div
          variants={staggerItem}
          className="flex flex-col md:flex-row gap-xl py-xl border-b border-border"
        >
          {/* Description */}
          <div className="md:flex-1">
            {project.description && project.description.split('\n\n').map((para, i) => (
              <p key={i} className="text-body-lg text-text-secondary font-light leading-relaxed mb-md">
                {para}
              </p>
            ))}
          </div>

          {/* Sidebar: tools + links */}
          <aside className="md:w-64 shrink-0 flex flex-col gap-md">
            {project.tools?.length > 0 && (
              <div className="flex flex-col gap-sm">
                <span className="text-label-sm text-text-muted tracking-widest uppercase">Built with</span>
                <ul className="flex flex-col gap-1">
                  {project.tools.map((tool) => (
                    <li key={tool} className="text-body-sm text-text-secondary font-light">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(project.links?.live || project.links?.github) && (
              <div className="flex flex-col gap-sm">
                <span className="text-label-sm text-text-muted tracking-widest uppercase">Links</span>
                <div className="flex flex-col gap-2">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-body-sm text-text-primary border-b border-border pb-px hover:text-text-muted transition-colors w-fit"
                    >
                      Live site ↗
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-body-sm text-text-primary border-b border-border pb-px hover:text-text-muted transition-colors w-fit"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </motion.div>

        {/* ── Gallery ── */}
        {project.gallery?.length > 0 && (
          <motion.div variants={staggerItem} className="py-xl border-b border-border">
            <span className="text-label-sm text-text-muted tracking-widest uppercase mb-lg block">Gallery</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {project.gallery.map((src, i) => (
                <div key={i} className="overflow-hidden bg-surface-alt" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Footer nav ── */}
        <motion.div variants={staggerItem} className="py-xl flex justify-between items-center">
          <Link
            to="/"
            className="text-label-md text-text-muted hover:text-text-primary transition-colors tracking-widest uppercase"
          >
            ← All work
          </Link>
        </motion.div>
      </motion.article>
    </>
  );
}
