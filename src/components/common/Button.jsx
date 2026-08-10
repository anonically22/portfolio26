import React from 'react';
import { cn } from '../../utils/cn.js';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  loading = false, 
  className,
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-sm text-label-lg font-body";
  
  const variants = {
    primary: "bg-text-primary text-surface hover:bg-text-secondary",
    secondary: "bg-surface-alt text-text-primary hover:bg-border",
    ghost: "hover:bg-surface-alt text-text-primary",
    text: "text-text-secondary hover:text-text-primary",
    accent: "bg-accent-primary text-surface hover:bg-accent-primary/90",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-base",
    lg: "h-12 px-6 text-lg",
    icon: "h-10 w-10",
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
