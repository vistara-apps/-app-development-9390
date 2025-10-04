import React from 'react';
import { Check, Clock, AlertCircle, X } from 'lucide-react';
import Card from './Card';

interface ChecklistItemProps {
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'blocked';
  dueDate?: string;
  estimatedDays?: number;
  onClick?: () => void;
}

export default function ChecklistItem({
  title,
  description,
  status,
  dueDate,
  estimatedDays,
  onClick
}: ChecklistItemProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
        return <Check className="w-5 h-5 text-success" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-primary" />;
      case 'blocked':
        return <X className="w-5 h-5 text-error" />;
      default:
        return <AlertCircle className="w-5 h-5 text-warning" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'blocked':
        return 'Blocked';
      default:
        return 'Pending';
    }
  };

  return (
    <Card 
      variant="interactive" 
      onClick={onClick}
      className="p-lg"
    >
      <div className="flex items-start space-x-md">
        <div className="flex-shrink-0 mt-1">
          {getStatusIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-medium text-text">{title}</h3>
          <p className="mt-1 text-sm text-text-muted">{description}</p>
          <div className="mt-sm flex items-center space-x-lg text-xs text-text-muted">
            <span className="font-medium">{getStatusText()}</span>
            {estimatedDays && (
              <span>Est. {estimatedDays} days</span>
            )}
            {dueDate && (
              <span>Due: {new Date(dueDate).toLocaleDateString()}</span>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}