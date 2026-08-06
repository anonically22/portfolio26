import React from 'react';
import Container from '../../components/layout/Container.jsx';
import Section from '../../components/layout/Section.jsx';
import SEO from '../../components/common/SEO.jsx';

/**
 * Home Page Placeholder (Phase 1 Architecture).
 */
export default function Home() {
  return (
    <>
      <SEO title="Index" />
      <Container>
        <Section>
          <div className="py-12 border border-dashed border-neutral-800 p-8 rounded text-center">
            <h1 className="text-xl font-medium tracking-tight">Home Architecture Placeholder</h1>
            <p className="text-sm text-muted mt-2">Phase 1 Foundation Ready</p>
          </div>
        </Section>
      </Container>
    </>
  );
}
