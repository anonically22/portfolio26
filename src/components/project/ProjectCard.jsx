import React from 'react';

export default function ProjectCard({ image, title, year, category, status }) {
  return (
    <div className="flex flex-col gap-sm">
      {/* Image Placeholder */}
      <div className="w-full aspect-[4/3] bg-neutral-800 rounded-sm">
        {image && <img src={image} alt={title} className="w-full h-full object-cover rounded-sm" />}
      </div>
      
      {/* Meta Info */}
      <div className="flex flex-col gap-xs">
        <div className="flex justify-between items-baseline">
          <h3 className="text-body-lg font-medium">{title}</h3>
          {year && <span className="text-body-sm opacity-60">{year}</span>}
        </div>
        
        <div className="flex justify-between items-baseline text-body-sm opacity-60">
          {category && <span>{category}</span>}
          {status && <span>{status}</span>}
        </div>
      </div>
    </div>
  );
}
