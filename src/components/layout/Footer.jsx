import React from 'react';
import socialsData from '../../data/socials.json';
import siteData from '../../data/site.json';

export default function Footer() {
  return (
    <footer className="py-12 text-sm opacity-60 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-w-5xl mx-auto px-6">
        <span>© {new Date().getFullYear()} {siteData.author}</span>
        <div className="flex gap-6">
          {socialsData.map((social) => (
            <a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
