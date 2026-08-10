import React from 'react';

export default function ProjectGallery({ children, className = '' }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-md md:gap-lg ${className}`}>
      {children}
    </div>
  );
}
