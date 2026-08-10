import React, { useState } from 'react';
import { cn } from '../../utils/cn.js';

export default function Image({ 
  src, 
  alt, 
  className, 
  aspectRatio = 'auto', 
  objectFit = 'cover',
  ...props 
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  const aspectClasses = {
    'auto': 'aspect-auto',
    'square': 'aspect-square',
    'video': 'aspect-video',
    '4/3': 'aspect-[4/3]',
    '3/2': 'aspect-[3/2]',
    '16/9': 'aspect-[16/9]',
  };

  const fitClasses = {
    'cover': 'object-cover',
    'contain': 'object-contain',
  };

  return (
    <div className={cn("overflow-hidden bg-surface-alt", aspectClasses[aspectRatio], className)}>
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={cn(
          "w-full h-full transition-opacity duration-700 ease-in-out",
          fitClasses[objectFit],
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        loading="lazy"
        {...props}
      />
    </div>
  );
}
