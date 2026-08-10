import React from 'react';
import Container from '../../components/common/Container.jsx';
import Section from '../../components/common/Section.jsx';
import SEO from '../../components/common/SEO.jsx';

/**
 * Contact Page Placeholder (Phase 1 Architecture).
 */
export default function Contact() {
  return (
    <>
      <SEO title="Contact" description="Get in touch for collaborations and inquiries." />
      <Container>
        <Section>
          <div className="py-12 border border-dashed border-neutral-800 p-8 rounded text-center">
            <h1 className="text-xl font-medium tracking-tight">Contact Architecture Placeholder</h1>
            <p className="text-sm text-muted mt-2">Phase 1 Foundation Ready</p>
          </div>
        </Section>
      </Container>
    </>
  );
}
