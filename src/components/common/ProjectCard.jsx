import React from 'react';

export default function ProjectCard({ image, title, year, category, status }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Image Placeholder */}
      <div className="w-full aspect-[4/3] bg-neutral-800 rounded">
        {image && <img src={image} alt={title} className="w-full h-full object-cover rounded" />}
      </div>
      
      {/* Meta Info */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-baseline">
          <h3 className="text-lg font-medium">{title}</h3>
          {year && <span className="text-sm opacity-60">{year}</span>}
        </div>
        
        <div className="flex justify-between items-baseline text-sm opacity-60">
          {category && <span>{category}</span>}
          {status && <span>{status}</span>}
        </div>
      </div>
    </div>
  );
}
