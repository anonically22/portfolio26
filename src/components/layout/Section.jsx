import React from 'react';

/**
 * Section component for vertical rhythm and layout spacing.
 */
export default function Section({ children, className = '' }) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      {children}
    </section>
  );
}
