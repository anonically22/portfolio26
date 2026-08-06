import React from 'react';

export default function ProjectGrid({ children, className = '' }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 ${className}`}>
      {children}
    </div>
  );
}
