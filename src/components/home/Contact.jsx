import React from 'react';
import Heading from '../common/Heading.jsx';
import socialsData from '../../data/socials.json';

export default function Contact() {
  return (
    <div className="flex flex-col md:flex-row justify-between gap-12 py-12 md:py-24 border-t border-neutral-800">
      <div className="flex flex-col gap-6 max-w-md">
        <Heading title="Let's Connect" description="Currently open for new opportunities and collaborations." />
        <a href="mailto:hello@example.com" className="text-xl font-medium hover:opacity-70 transition-opacity">
          hello@example.com
        </a>
      </div>
      
      <div className="flex flex-col gap-4">
        <span className="text-sm opacity-60 uppercase tracking-widest">Socials</span>
        <div className="flex flex-col gap-2">
          {socialsData.map(social => (
            <a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer" className="text-base hover:opacity-70 transition-opacity">
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
