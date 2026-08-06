import React from 'react';
import Container from '../../components/layout/Container.jsx';
import Section from '../../components/layout/Section.jsx';
import SEO from '../../components/common/SEO.jsx';

import Hero from '../../components/home/Hero.jsx';
import SelectedWork from '../../components/home/SelectedWork.jsx';
import About from '../../components/home/About.jsx';
import Research from '../../components/home/Research.jsx';
import Photography from '../../components/home/Photography.jsx';
import Contact from '../../components/home/Contact.jsx';

export default function Home() {
  return (
    <>
      <SEO title="Index" />
      <Container>
        <Hero 
          headline="Frontend Architect & Product Engineer" 
          subheadline="Crafting resilient interfaces and scalable systems."
          description="Currently exploring the intersection of clean typography, minimal design, and modern frontend architecture."
        />
        
        <Section>
          <SelectedWork />
        </Section>
        
        <Section>
          <About />
        </Section>
        
        <Section>
          <Research />
        </Section>
        
        <Section>
          <Photography />
        </Section>
        
        <Contact />
      </Container>
    </>
  );
}
