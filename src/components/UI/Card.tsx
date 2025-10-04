import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'interactive' | 'status';
  status?: 'pending' | 'in-progress' | 'completed' | 'blocked';
  onClick?: () => void;
}

export default function Card({ 
  children, 
  className, 
  variant = 'default', 
  status,
  onClick 
}: CardProps) {
  const baseClasses = 'bg-white rounded-lg border border-border';
  
  const variantClasses = {
    default: 'shadow-card',
    interactive: 'shadow-card hover:shadow-card-hover transition-shadow duration-150 cursor-pointer',
    status: 'shadow-card border-l-4',
  };

  const statusClasses = {
    pending: 'border-l-warning',
    'in-progress': 'border-l-primary',
    completed: 'border-l-success',
    blocked: 'border-l-error',
  };

  return (
    <div
      className={clsx(
        baseClasses,
        variantClasses[variant],
        variant === 'status' && status && statusClasses[status],
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}