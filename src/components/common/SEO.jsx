import React, { useEffect } from 'react';
import siteData from '../../data/site.json';

/**
 * Lightweight SEO manager updating document title and meta description.
 */
export default function SEO({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} — ${siteData.author}` : siteData.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    const content = description || siteData.description;
    
    if (metaDescription) {
      metaDescription.setAttribute('content', content);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = content;
      document.head.appendChild(meta);
    }
  }, [title, description]);

  return null;
}
