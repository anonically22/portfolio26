import React from 'react';
import SEO from '../../components/common/SEO.jsx';
import Hero from '../../components/home/Hero.jsx';
import WorkGrid from '../../components/home/WorkGrid.jsx';
import Photography from '../../components/home/Photography.jsx';
import siteData from '../../data/site.json';

/**
 * Home — the full one-scroll experience.
 * Sections: Hero → Work → Photography → Contact (Footer)
 * Tone drifts from technical/professional at top to personal/photographic below.
 */
export default function Home() {
  return (
    <>
      <SEO
        title={`${siteData.name} — ${siteData.role}`}
        description={siteData.description}
      />

      {/* ① Hero — split type + image */}
      <Hero />

      {/* ② Work — JSON-driven project grid, id="work" for nav anchor */}
      <WorkGrid />

      {/* ③ Photography — transition zone + photo grid, id="photography" for nav anchor */}
      <Photography />

      {/* ④ Contact / Footer — id="contact" is set on Footer itself */}
    </>
  );
}
