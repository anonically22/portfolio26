import React from 'react';
import { cn } from '../../utils/cn.js';

export default function Text({ 
  children, 
  variant = 'body', 
  color = 'primary',
  className,
  as,
  ...props 
}) {
  const variants = {
    display: "text-display",
    h1: "text-headline-lg",
    h2: "text-headline-md",
    h3: "text-headline-sm",
    h4: "text-headline-sm",
    large: "text-body-lg",
    body: "text-body-md",
    small: "text-body-sm",
    caption: "text-caption",
    'label-lg': "text-label-lg",
    'label-md': "text-label-md",
    'label-sm': "text-label-sm",
  };

  const colors = {
    primary: "text-text-primary",
    secondary: "text-text-secondary",
    muted: "text-text-muted",
    accent: "text-accent-primary",
    error: "text-error",
  };

  const Component = as || (
    ['display', 'h1', 'h2', 'h3', 'h4'].includes(variant) 
      ? variant.replace('display', 'h1') 
      : 'p'
  );

  return (
    <Component 
      className={cn(variants[variant], colors[color], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
