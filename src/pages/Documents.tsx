import React from 'react';
import DocumentTimeline from '../components/Features/DocumentTimeline';

export default function Documents() {
  return (
    <div className="p-lg max-w-6xl mx-auto">
      <div className="mb-lg">
        <h1 className="text-2xl font-bold text-text">Smart Document Timeline</h1>
        <p className="text-text-muted mt-1">
          Track your essential documents with personalized guidance and deadlines
        </p>
      </div>
      
      <DocumentTimeline />
    </div>
  );
}