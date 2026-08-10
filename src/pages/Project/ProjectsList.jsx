import React from 'react';
import Container from '../../components/common/Container.jsx';
import Section from '../../components/common/Section.jsx';
import SEO from '../../components/common/SEO.jsx';
import { useProject } from '../../hooks/useProject.js';

/**
 * Projects Index Page Placeholder (Phase 1 Architecture).
 */
export default function ProjectsList() {
  const { allProjects } = useProject();

  return (
    <>
      <SEO title="Projects" description="Selected projects and case studies." />
      <Container>
        <Section>
          <div className="py-12 border border-dashed border-neutral-800 p-8 rounded">
            <h1 className="text-xl font-medium tracking-tight mb-4">Projects Architecture Placeholder</h1>
            <p className="text-sm text-muted mb-6">Index loaded from projects.json ({allProjects.length} projects registered)</p>
            <ul className="space-y-2 text-sm text-muted">
              {allProjects.map((p) => (
                <li key={p.id}>
                  {p.title} — <span className="font-mono text-xs">/projects/{p.slug}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </Container>
    </>
  );
}
