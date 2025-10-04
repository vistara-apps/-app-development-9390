export interface User {
  id: string;
  email: string;
  name: string;
  originCountry: string;
  destinationCountry: string;
  destinationCity: string;
  arrivalDate: string;
  visaType: string;
  employmentStatus: string;
  subscriptionTier: 'free' | 'basic' | 'premium';
  subscriptionStatus: 'active' | 'trial' | 'expired';
  onboardingCompleted: boolean;
  createdAt: string;
}

export interface DocumentTask {
  id: string;
  userId: string;
  documentType: string;
  status: 'pending' | 'in-progress' | 'completed' | 'blocked';
  priority: number;
  estimatedDays: number;
  prerequisiteDocuments: string[];
  applicationUrl: string;
  requiredItems: string[];
  notes: string;
  completedAt?: string;
  dueDate: string;
}

export interface BankOption {
  id: string;
  bankName: string;
  immigrantFriendly: boolean;
  requiresSSN: boolean;
  minDeposit: number;
  monthlyFee: number;
  features: string[];
  applicationUrl: string;
  countryAvailability: string[];
  creditBuildingOptions: string[];
}

export interface Neighborhood {
  id: string;
  name: string;
  city: string;
  avgRent1BR: number;
  avgRent2BR: number;
  safetyScore: number;
  transitScore: number;
  immigrantCommunities: string[];
  keyAmenities: string[];
  description: string;
  popularWithNationalities: string[];
  matchScore?: number;
}

export interface CulturalGuide {
  id: string;
  country: string;
  category: string;
  situation: string;
  title: string;
  content: string;
  dosList: string[];
  dontsList: string[];
  videoUrl?: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface NeighborhoodPreference {
  maxRent: number;
  workplaceAddress: string;
  maxCommuteMinutes: number;
  importantAmenities: string[];
  preferCommunityPresence: boolean;
  safetyPriority: number;
}