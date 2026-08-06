import React from 'react';

export default function Heading({ title, description, className = '' }) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {title && <h2 className="text-2xl font-medium tracking-tight">{title}</h2>}
      {description && <p className="opacity-60 max-w-2xl">{description}</p>}
    </div>
  );
}
