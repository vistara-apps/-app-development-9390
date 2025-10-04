import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed';
}

interface ProgressTrackerProps {
  steps: Step[];
  variant?: 'linear' | 'circular';
  percentage?: number;
}

export default function ProgressTracker({ 
  steps, 
  variant = 'linear', 
  percentage 
}: ProgressTrackerProps) {
  if (variant === 'circular' && percentage !== undefined) {
    const circumference = 2 * Math.PI * 40;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex items-center justify-center">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="hsl(215, 20%, 88%)"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="hsl(165, 60%, 45%)"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-semibold text-text">{Math.round(percentage)}%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-sm overflow-x-auto pb-sm">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center min-w-0 flex-shrink-0">
            <div
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                step.status === 'completed'
                  ? 'bg-success border-success text-white'
                  : step.status === 'in-progress'
                  ? 'bg-primary border-primary text-white'
                  : 'bg-white border-border text-text-muted'
              }`}
            >
              {step.status === 'completed' ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="text-xs font-medium">{index + 1}</span>
              )}
            </div>
            <span className="mt-sm text-xs text-text-muted text-center max-w-20">
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className="flex-shrink-0 w-8 h-0.5 bg-border mt-[-16px]" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}