import React from 'react';
import NeighborhoodFinder from '../components/Features/NeighborhoodFinder';

export default function Neighborhoods() {
  return (
    <div className="p-lg max-w-6xl mx-auto">
      <div className="mb-lg">
        <h1 className="text-2xl font-bold text-text">Neighborhood Match Engine</h1>
        <p className="text-text-muted mt-1">
          Find the perfect neighborhood based on your preferences and budget
        </p>
      </div>
      
      <NeighborhoodFinder />
    </div>
  );
}