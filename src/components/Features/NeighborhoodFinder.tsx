import React, { useState } from 'react';
import { MapPin, DollarSign, Shield, Bus, Users, Star } from 'lucide-react';
import Card from '../UI/Card';
import { Neighborhood, NeighborhoodPreference } from '../../types';

const mockNeighborhoods: Neighborhood[] = [
  {
    id: '1',
    name: 'Mission District',
    city: 'San Francisco',
    avgRent1BR: 2800,
    avgRent2BR: 3500,
    safetyScore: 7,
    transitScore: 9,
    immigrantCommunities: ['Latino', 'Indian', 'Chinese'],
    keyAmenities: ['Restaurants', 'Public Transit', 'Parks', 'Shopping'],
    description: 'Vibrant neighborhood with diverse culture and excellent food scene',
    popularWithNationalities: ['India', 'Mexico', 'China'],
    matchScore: 92,
  },
  {
    id: '2',
    name: 'Sunset District',
    city: 'San Francisco',
    avgRent1BR: 2400,
    avgRent2BR: 3000,
    safetyScore: 8,
    transitScore: 6,
    immigrantCommunities: ['Chinese', 'Russian', 'Irish'],
    keyAmenities: ['Parks', 'Schools', 'Quiet', 'Family-friendly'],
    description: 'Quiet residential area with good schools and family atmosphere',
    popularWithNationalities: ['China', 'Russia', 'Ireland'],
    matchScore: 85,
  },
  {
    id: '3',
    name: 'South Bay',
    city: 'San Francisco',
    avgRent1BR: 2200,
    avgRent2BR: 2800,
    safetyScore: 9,
    transitScore: 5,
    immigrantCommunities: ['Indian', 'Chinese', 'Korean'],
    keyAmenities: ['Tech Companies', 'Good Schools', 'Shopping Malls'],
    description: 'Tech hub with high concentration of international professionals',
    popularWithNationalities: ['India', 'China', 'Korea'],
    matchScore: 78,
  },
];

export default function NeighborhoodFinder() {
  const [step, setStep] = useState<'preferences' | 'results'>('preferences');
  const [preferences, setPreferences] = useState<NeighborhoodPreference>({
    maxRent: 3000,
    workplaceAddress: '',
    maxCommuteMinutes: 45,
    importantAmenities: [],
    preferCommunityPresence: true,
    safetyPriority: 8,
  });
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | null>(null);

  const amenityOptions = [
    'Public Transit', 'Restaurants', 'Shopping', 'Parks', 'Schools', 
    'Nightlife', 'Gyms', 'Libraries', 'Hospitals', 'Parking'
  ];

  const handlePreferencesSubmit = () => {
    setStep('results');
  };

  const toggleAmenity = (amenity: string) => {
    setPreferences(prev => ({
      ...prev,
      importantAmenities: prev.importantAmenities.includes(amenity)
        ? prev.importantAmenities.filter(a => a !== amenity)
        : [...prev.importantAmenities, amenity]
    }));
  };

  if (step === 'preferences') {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="p-lg">
          <h2 className="text-xl font-semibold text-text mb-lg">Find Your Perfect Neighborhood</h2>
          
          <form className="space-y-lg" onSubmit={(e) => { e.preventDefault(); handlePreferencesSubmit(); }}>
            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Maximum Monthly Rent
              </label>
              <div className="relative">
                <DollarSign className="absolute left-sm top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="number"
                  value={preferences.maxRent}
                  onChange={(e) => setPreferences({...preferences, maxRent: Number(e.target.value)})}
                  className="w-full pl-10 pr-sm py-sm border border-border rounded-md"
                  placeholder="3000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Workplace Address (Optional)
              </label>
              <div className="relative">
                <MapPin className="absolute left-sm top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  value={preferences.workplaceAddress}
                  onChange={(e) => setPreferences({...preferences, workplaceAddress: e.target.value})}
                  className="w-full pl-10 pr-sm py-sm border border-border rounded-md"
                  placeholder="Enter your work address"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Maximum Commute Time: {preferences.maxCommuteMinutes} minutes
              </label>
              <input
                type="range"
                min="15"
                max="90"
                value={preferences.maxCommuteMinutes}
                onChange={(e) => setPreferences({...preferences, maxCommuteMinutes: Number(e.target.value)})}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Safety Priority: {preferences.safetyPriority}/10
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={preferences.safetyPriority}
                onChange={(e) => setPreferences({...preferences, safetyPriority: Number(e.target.value)})}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-sm">
                Important Amenities
              </label>
              <div className="grid grid-cols-2 gap-sm">
                {amenityOptions.map((amenity) => (
                  <label key={amenity} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={preferences.importantAmenities.includes(amenity)}
                      onChange={() => toggleAmenity(amenity)}
                      className="mr-sm"
                    />
                    <span className="text-sm">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={preferences.preferCommunityPresence}
                  onChange={(e) => setPreferences({...preferences, preferCommunityPresence: e.target.checked})}
                  className="mr-sm"
                />
                <span className="text-sm">Prefer areas with people from my home country</span>
              </label>
            </div>

            <button type="submit" className="btn-primary w-full">
              Find Neighborhoods
            </button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text">Your Neighborhood Matches</h2>
        <button 
          onClick={() => setStep('preferences')}
          className="btn-secondary text-sm"
        >
          Update Preferences
        </button>
      </div>

      <div className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
        {mockNeighborhoods.map((neighborhood) => (
          <Card 
            key={neighborhood.id} 
            variant="interactive" 
            className="p-lg"
            onClick={() => setSelectedNeighborhood(neighborhood)}
          >
            <div className="flex items-start justify-between mb-md">
              <h3 className="font-semibold text-text">{neighborhood.name}</h3>
              <div className="flex items-center bg-accent-light text-accent px-sm py-xs rounded text-xs">
                <Star className="w-3 h-3 mr-1" />
                {neighborhood.matchScore}% Match
              </div>
            </div>

            <p className="text-sm text-text-muted mb-md">{neighborhood.description}</p>

            <div className="space-y-sm text-sm">
              <div className="flex items-center justify-between">
                <span className="text-text-muted">1BR Rent:</span>
                <span className="font-medium">${neighborhood.avgRent1BR.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">2BR Rent:</span>
                <span className="font-medium">${neighborhood.avgRent2BR.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-md grid grid-cols-3 gap-sm text-center">
              <div>
                <div className="flex items-center justify-center">
                  <Shield className="w-4 h-4 text-success" />
                </div>
                <div className="text-xs text-text-muted mt-1">Safety</div>
                <div className="text-sm font-medium">{neighborhood.safetyScore}/10</div>
              </div>
              <div>
                <div className="flex items-center justify-center">
                  <Bus className="w-4 h-4 text-primary" />
                </div>
                <div className="text-xs text-text-muted mt-1">Transit</div>
                <div className="text-sm font-medium">{neighborhood.transitScore}/10</div>
              </div>
              <div>
                <div className="flex items-center justify-center">
                  <Users className="w-4 h-4 text-accent" />
                </div>
                <div className="text-xs text-text-muted mt-1">Community</div>
                <div className="text-sm font-medium">{neighborhood.immigrantCommunities.length}</div>
              </div>
            </div>

            <div className="mt-md">
              <h4 className="text-xs font-medium text-text-muted mb-sm">AMENITIES</h4>
              <div className="flex flex-wrap gap-1">
                {neighborhood.keyAmenities.slice(0, 3).map((amenity, index) => (
                  <span key={index} className="bg-bg-secondary text-text-muted px-sm py-xs rounded text-xs">
                    {amenity}
                  </span>
                ))}
                {neighborhood.keyAmenities.length > 3 && (
                  <span className="text-xs text-text-muted">
                    +{neighborhood.keyAmenities.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Neighborhood Detail Modal */}
      {selectedNeighborhood && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-lg bg-black bg-opacity-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-lg">
              <div className="flex items-center justify-between mb-lg">
                <h3 className="text-xl font-semibold text-text">
                  {selectedNeighborhood.name}
                </h3>
                <button
                  onClick={() => setSelectedNeighborhood(null)}
                  className="text-text-muted hover:text-text"
                >
                  ×
                </button>
              </div>

              <div className="space-y-lg">
                <p className="text-text-muted">{selectedNeighborhood.description}</p>

                <div className="grid grid-cols-2 gap-lg">
                  <div>
                    <h4 className="font-medium text-text mb-sm">Rent Prices</h4>
                    <div className="space-y-sm text-sm">
                      <div className="flex justify-between">
                        <span>1 Bedroom:</span>
                        <span className="font-medium">${selectedNeighborhood.avgRent1BR.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>2 Bedroom:</span>
                        <span className="font-medium">${selectedNeighborhood.avgRent2BR.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-text mb-sm">Scores</h4>
                    <div className="space-y-sm text-sm">
                      <div className="flex justify-between">
                        <span>Safety:</span>
                        <span className="font-medium">{selectedNeighborhood.safetyScore}/10</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transit:</span>
                        <span className="font-medium">{selectedNeighborhood.transitScore}/10</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-text mb-sm">Immigrant Communities</h4>
                  <div className="flex flex-wrap gap-sm">
                    {selectedNeighborhood.immigrantCommunities.map((community, index) => (
                      <span key={index} className="bg-accent-light text-accent px-sm py-xs rounded text-sm">
                        {community}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-text mb-sm">Key Amenities</h4>
                  <div className="grid grid-cols-2 gap-sm">
                    {selectedNeighborhood.keyAmenities.map((amenity, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-success rounded-full mr-sm" />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-lg border-t border-border">
                  <button className="btn-primary w-full">
                    Save to Favorites
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}