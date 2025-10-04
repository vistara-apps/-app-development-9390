import React from 'react';
import CulturalGuide from '../components/Features/CulturalGuide';

export default function Culture() {
  return (
    <div className="p-lg max-w-6xl mx-auto">
      <div className="mb-lg">
        <h1 className="text-2xl font-bold text-text">Cultural Navigation Coach</h1>
        <p className="text-text-muted mt-1">
          Master social situations and workplace etiquette with confidence
        </p>
      </div>
      
      <CulturalGuide />
    </div>
  );
}