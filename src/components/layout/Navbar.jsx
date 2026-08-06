import React from 'react';
import navigationData from '../../data/navigation.json';
import siteData from '../../data/site.json';

/**
 * Navbar component placeholder.
 * Architecture: Data-driven navigation links loaded from navigation.json.
 */
export default function Navbar() {
  return (
    <header className="py-6 border-b border-border text-xs text-muted">
      {/* Navbar Placeholder Architecture */}
      <div className="flex justify-between items-center max-w-5xl mx-auto px-6">
        <span className="font-medium text-foreground">{siteData.author}</span>
        <nav className="flex gap-6">
          {navigationData.map((item) => (
            <span key={item.id}>{item.label}</span>
          ))}
        </nav>
      </div>
    </header>
  );
}
