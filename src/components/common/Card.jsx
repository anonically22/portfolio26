import React from 'react';
import { cn } from '../../utils/cn.js';

export default function Card({ 
  children, 
  className,
  elevated = false,
  as: Component = 'div',
  ...props 
}) {
  return (
    <Component 
      className={cn(
        "rounded-md overflow-hidden transition-all duration-300 p-4",
        elevated ? "bg-surface shadow-sm hover:shadow-md border border-border" : "bg-transparent",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
