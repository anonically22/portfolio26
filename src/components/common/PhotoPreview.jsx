import React from 'react';

export default function PhotoPreview({ images = [], className = '' }) {
  // Placeholder array if no images are provided yet
  const placeholders = [1, 2, 3, 4, 5, 6];
  
  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 ${className}`}>
      {images.length > 0 ? (
        images.map((img, i) => (
           <div key={i} className="aspect-square bg-neutral-800 rounded">
             <img src={img} alt={`Preview ${i}`} className="w-full h-full object-cover rounded" />
           </div>
        ))
      ) : (
        placeholders.map((p) => (
           <div key={p} className="aspect-square bg-neutral-800 rounded flex items-center justify-center">
             <span className="text-xs opacity-30">Photo Placeholder</span>
           </div>
        ))
      )}
    </div>
  );
}
