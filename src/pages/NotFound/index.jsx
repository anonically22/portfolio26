import React from 'react';
import Container from '../../components/layout/Container.jsx';
import Section from '../../components/layout/Section.jsx';
import SEO from '../../components/common/SEO.jsx';

/**
 * 404 Page Placeholder (Phase 1 Architecture).
 */
export default function NotFound() {
  return (
    <>
      <SEO title="404 — Page Not Found" />
      <Container>
        <Section>
          <div className="py-12 border border-dashed border-neutral-800 p-8 rounded text-center">
            <h1 className="text-xl font-medium tracking-tight">404 — Page Not Found</h1>
            <p className="text-sm text-muted mt-2">The requested route does not exist.</p>
          </div>
        </Section>
      </Container>
    </>
  );
}
