import React from 'react';

/**
 * Container component for standardized max-width and horizontal padding.
 */
export default function Container({ children, className = '' }) {
  return (
    <div className={`max-w-5xl mx-auto px-6 w-full ${className}`}>
      {children}
    </div>
  );
}
