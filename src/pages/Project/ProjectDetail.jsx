import React from 'react';
import { useParams } from 'react-router-dom';
import Container from '../../components/layout/Container.jsx';
import Section from '../../components/layout/Section.jsx';
import SEO from '../../components/common/SEO.jsx';
import { useProject } from '../../hooks/useProject.js';
import NotFound from '../NotFound/index.jsx';

/**
 * Dynamic Single Project Detail Page Placeholder (Phase 1 Architecture).
 */
export default function ProjectDetail() {
  const { slug } = useParams();
  const { project, notFound } = useProject(slug);

  if (notFound) {
    return <NotFound />;
  }

  return (
    <>
      <SEO title={project?.title || 'Project'} description={project?.subtitle} />
      <Container>
        <Section>
          <div className="py-12 border border-dashed border-neutral-800 p-8 rounded">
            <h1 className="text-xl font-medium tracking-tight">{project?.title}</h1>
            <p className="text-sm text-muted mt-1">{project?.subtitle}</p>
            <div className="mt-6 pt-6 border-t border-neutral-800 text-xs font-mono text-muted">
              Loaded content source: src/content/projects/{project?.content}
            </div>
          </div>
        </Section>
      </Container>
    </>
  );
}
