import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, PageType } from '../types';

interface AppContextType {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isAuthenticated: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  contentFilter: string;
  setContentFilter: (filter: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [contentFilter, setContentFilter] = useState('trending');

  const isAuthenticated = currentUser !== null;

  const value: AppContextType = {
    currentPage,
    setCurrentPage,
    currentUser,
    setCurrentUser,
    isAuthenticated,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    contentFilter,
    setContentFilter,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};