import React from 'react';

/**
 * Section component for vertical rhythm and layout spacing.
 */
export default function Section({ children, className = '' }) {
  return (
    <section className={`py-lg md:py-xl ${className}`}>
      {children}
    </section>
  );
}
