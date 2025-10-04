import { useState, createContext, useContext, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (userData: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(() => {
    // Mock user for demo
    const mockUser: User = {
      id: '1',
      email: 'demo@newlander.com',
      name: 'Alex Chen',
      originCountry: 'India',
      destinationCountry: 'United States',
      destinationCity: 'San Francisco',
      arrivalDate: '2024-02-15',
      visaType: 'H1B',
      employmentStatus: 'employed',
      subscriptionTier: 'free',
      subscriptionStatus: 'trial',
      onboardingCompleted: true,
      createdAt: '2024-01-01',
    };
    return mockUser;
  });

  const login = async (email: string, password: string) => {
    // Mock login
    console.log('Login:', email, password);
  };

  const logout = () => {
    setUser(null);
  };

  const signup = async (userData: Partial<User>) => {
    // Mock signup
    console.log('Signup:', userData);
  };

  return {
    user,
    login,
    logout,
    signup,
  };
};

export { AuthContext };