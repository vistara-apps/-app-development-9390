import React from 'react';
import BankingLaunchpad from '../components/Features/BankingLaunchpad';

export default function Banking() {
  return (
    <div className="p-lg max-w-6xl mx-auto">
      <div className="mb-lg">
        <h1 className="text-2xl font-bold text-text">Banking & Credit Launchpad</h1>
        <p className="text-text-muted mt-1">
          Find immigrant-friendly banks and start building your credit history
        </p>
      </div>
      
      <BankingLaunchpad />
    </div>
  );
}