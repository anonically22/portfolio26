import React from 'react';

export default function Hero({ headline, subheadline, description }) {
  return (
    <div className="flex flex-col gap-6 py-12 md:py-24">
      <h1 className="text-4xl md:text-6xl font-medium tracking-tight max-w-3xl">
        {headline || "Hero Headline Placeholder"}
      </h1>
      
      {subheadline && (
        <h2 className="text-xl md:text-2xl opacity-80 max-w-2xl">
          {subheadline}
        </h2>
      )}
      
      {description && (
        <p className="text-base opacity-60 max-w-xl">
          {description}
        </p>
      )}
      
      {/* Buttons placeholder */}
      <div className="flex gap-4 mt-4">
        <div className="px-6 py-3 bg-neutral-800 rounded">Primary Action</div>
        <div className="px-6 py-3 border border-neutral-800 rounded">Secondary Action</div>
      </div>
    </div>
  );
}
