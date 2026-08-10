import React from 'react';

export default function PhotoPreview({ images = [], className = '' }) {
  // Placeholder array if no images are provided yet
  const placeholders = [1, 2, 3, 4, 5, 6];
  
  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 gap-sm md:gap-lg ${className}`}>
      {images.length > 0 ? (
        images.map((img, i) => (
           <div key={i} className="aspect-[3/2] bg-surface-alt overflow-hidden">
             <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
           </div>
        ))
      ) : (
        placeholders.map((p) => (
           <div key={p} className="aspect-[3/2] bg-surface-alt flex items-center justify-center">
             <span className="text-caption opacity-40">PHOTO</span>
           </div>
        ))
      )}
    </div>
  );
}
