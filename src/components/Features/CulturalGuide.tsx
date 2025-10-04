import React, { useState } from 'react';
import { Search, Play, Bookmark, Tag } from 'lucide-react';
import Card from '../UI/Card';
import { CulturalGuide as Guide } from '../../types';

const mockGuides: Guide[] = [
  {
    id: '1',
    country: 'United States',
    category: 'Workplace',
    situation: 'Meeting Etiquette',
    title: 'How to Navigate US Office Meetings',
    content: 'US meetings tend to be more informal than many other countries. Direct communication is valued, and it\'s expected to speak up with ideas or concerns.',
    dosList: [
      'Arrive on time or slightly early',
      'Speak up and share your ideas',
      'Make eye contact when speaking',
      'Follow up with action items via email'
    ],
    dontsList: [
      'Don\'t stay silent if you have input',
      'Don\'t interrupt others while speaking',
      'Don\'t check your phone during meetings',
      'Don\'t agree if you actually disagree'
    ],
    videoUrl: 'https://example.com/meeting-video',
    tags: ['workplace', 'communication', 'meetings', 'professional'],
  },
  {
    id: '2',
    country: 'United States',
    category: 'Social',
    situation: 'Tipping Culture',
    title: 'Understanding Tipping in the US',
    content: 'Tipping is an essential part of US service culture. Most service workers rely on tips as a significant portion of their income.',
    dosList: [
      'Tip 18-20% at restaurants',
      'Tip $1-2 per drink at bars',
      'Tip delivery drivers 15-20%',
      'Tip hairdressers 15-20%'
    ],
    dontsList: [
      'Don\'t tip at fast-food restaurants',
      'Don\'t tip less than 15% unless service was poor',
      'Don\'t forget to tip on the pre-tax amount',
      'Don\'t tip on takeout orders'
    ],
    tags: ['social', 'money', 'restaurants', 'service'],
  },
  {
    id: '3',
    country: 'United States',
    category: 'Social',
    situation: 'Small Talk',
    title: 'Making Small Talk with Americans',
    content: 'Small talk is a way Americans build rapport and show friendliness. It\'s common in elevators, waiting in line, and casual encounters.',
    dosList: [
      'Comment on the weather',
      'Ask about weekend plans',
      'Compliment something non-personal',
      'Keep it light and positive'
    ],
    dontsList: [
      'Don\'t ask about salary or money',
      'Don\'t discuss politics unless you know them well',
      'Don\'t ask overly personal questions',
      'Don\'t share too much personal information'
    ],
    tags: ['social', 'communication', 'networking', 'casual'],
  },
];

export default function CulturalGuide() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [savedGuides, setSavedGuides] = useState<string[]>([]);

  const categories = ['all', 'workplace', 'social', 'daily life', 'legal'];

  const filteredGuides = mockGuides.filter(guide => {
    const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || 
                           guide.category.toLowerCase() === selectedCategory ||
                           guide.tags.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const toggleSaveGuide = (guideId: string) => {
    setSavedGuides(prev => 
      prev.includes(guideId) 
        ? prev.filter(id => id !== guideId)
        : [...prev, guideId]
    );
  };

  return (
    <div className="space-y-lg">
      {/* Search and Filters */}
      <div className="space-y-md">
        <div className="relative">
          <Search className="absolute left-sm top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search guides (e.g., 'workplace', 'tipping', 'meetings')"
            className="w-full pl-10 pr-sm py-sm border border-border rounded-md"
          />
        </div>

        <div className="flex flex-wrap gap-sm">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-sm py-xs rounded-md text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-bg-secondary text-text-muted hover:bg-border'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Guide Cards */}
      <div className="grid gap-lg md:grid-cols-2 lg:grid-cols-3">
        {filteredGuides.map((guide) => (
          <Card 
            key={guide.id} 
            variant="interactive" 
            className="p-lg"
            onClick={() => setSelectedGuide(guide)}
          >
            <div className="flex items-start justify-between mb-sm">
              <div className="flex-1">
                <h3 className="font-semibold text-text mb-1">{guide.title}</h3>
                <div className="flex items-center space-x-sm text-xs text-text-muted">
                  <Tag className="w-3 h-3" />
                  <span>{guide.category}</span>
                  <span>•</span>
                  <span>{guide.situation}</span>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSaveGuide(guide.id);
                }}
                className={`p-xs rounded transition-colors ${
                  savedGuides.includes(guide.id)
                    ? 'text-accent bg-accent-light'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-text-muted mb-md line-clamp-3">
              {guide.content}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {guide.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} className="bg-bg-secondary text-text-muted px-sm py-xs rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>
              {guide.videoUrl && (
                <div className="flex items-center text-xs text-primary">
                  <Play className="w-3 h-3 mr-1" />
                  Video
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filteredGuides.length === 0 && (
        <Card className="p-lg text-center">
          <p className="text-text-muted">
            No guides found matching your search. Try different keywords or browse all categories.
          </p>
        </Card>
      )}

      {/* Guide Detail Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-lg bg-black bg-opacity-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-lg">
              <div className="flex items-center justify-between mb-lg">
                <div>
                  <h3 className="text-xl font-semibold text-text">{selectedGuide.title}</h3>
                  <div className="flex items-center space-x-sm text-sm text-text-muted mt-1">
                    <Tag className="w-4 h-4" />
                    <span>{selectedGuide.category}</span>
                    <span>•</span>
                    <span>{selectedGuide.situation}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedGuide(null)}
                  className="text-text-muted hover:text-text"
                >
                  ×
                </button>
              </div>

              <div className="space-y-lg">
                <p className="text-text-muted">{selectedGuide.content}</p>

                <div className="grid md:grid-cols-2 gap-lg">
                  <div>
                    <h4 className="font-medium text-success mb-sm">✓ Do's</h4>
                    <ul className="space-y-sm">
                      {selectedGuide.dosList.map((item, index) => (
                        <li key={index} className="flex items-start text-sm">
                          <div className="w-2 h-2 bg-success rounded-full mr-sm mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-error mb-sm">✗ Don'ts</h4>
                    <ul className="space-y-sm">
                      {selectedGuide.dontsList.map((item, index) => (
                        <li key={index} className="flex items-start text-sm">
                          <div className="w-2 h-2 bg-error rounded-full mr-sm mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {selectedGuide.videoUrl && (
                  <div>
                    <h4 className="font-medium text-text mb-sm">Watch Video Guide</h4>
                    <button className="btn-primary inline-flex items-center">
                      <Play className="w-4 h-4 mr-sm" />
                      Watch Tutorial
                    </button>
                  </div>
                )}

                <div>
                  <h4 className="font-medium text-text mb-sm">Tags</h4>
                  <div className="flex flex-wrap gap-sm">
                    {selectedGuide.tags.map((tag, index) => (
                      <span key={index} className="bg-accent-light text-accent px-sm py-xs rounded text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-lg border-t border-border">
                  <button 
                    onClick={() => toggleSaveGuide(selectedGuide.id)}
                    className={`btn-${savedGuides.includes(selectedGuide.id) ? 'secondary' : 'primary'} w-full`}
                  >
                    {savedGuides.includes(selectedGuide.id) ? 'Saved to Library' : 'Save to Library'}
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