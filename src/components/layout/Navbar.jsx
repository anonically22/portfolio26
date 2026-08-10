import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import navigationData from '../../data/navigation.json';
import siteData from '../../data/site.json';

/**
 * Navbar — minimal anchor-scroll nav for the single-page experience.
 * Links drive smooth scrolling to sections on the Home page.
 * Scroll-aware: subtle background appears after 40px.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnchorClick = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-sm border-border'
          : 'bg-background border-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-sm md:px-md py-sm flex items-center justify-between">
        {/* Wordmark */}
        <Link
          to="/"
          className="text-label-lg text-text-primary tracking-wide hover:text-text-secondary transition-colors duration-200"
        >
          {siteData.name}
        </Link>

        {/* Anchor navigation */}
        <nav className="flex items-center gap-md" aria-label="Main navigation">
          {navigationData.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="text-label-md text-text-muted hover:text-text-primary transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
