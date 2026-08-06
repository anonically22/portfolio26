import React from 'react';
import socialsData from '../../data/socials.json';
import siteData from '../../data/site.json';

/**
 * Footer component placeholder.
 * Architecture: Social links loaded dynamically from socials.json.
 */
export default function Footer() {
  return (
    <footer className="py-12 border-t border-border text-xs text-muted mt-auto">
      {/* Footer Placeholder Architecture */}
      <div className="flex justify-between items-center max-w-5xl mx-auto px-6">
        <span>© {new Date().getFullYear()} {siteData.author}</span>
        <div className="flex gap-4">
          {socialsData.map((social) => (
            <span key={social.id}>{social.label}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
