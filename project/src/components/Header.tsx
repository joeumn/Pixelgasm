import React, { useState } from 'react';
import { Search, Menu, User, Crown, Heart, Settings, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Header: React.FC = () => {
  const { currentPage, setCurrentPage, currentUser, searchQuery, setSearchQuery, isAuthenticated } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentPage('search');
    }
  };

  const handleSignIn = () => {
    setCurrentPage('sign-in');
    setIsMenuOpen(false);
  };

  const handleSignUp = () => {
    setCurrentPage('sign-up');
    setIsMenuOpen(false);
  };

  const handleNavigation = (page: any) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-slate-900/95 backdrop-blur-sm border-b border-pink-500/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <button onClick={() => setCurrentPage('home')}>
              <img 
                src="/bc18968f-37e3-4dc4-a20a-01473d35e88a.png" 
                alt="PIXELGASM" 
                className="h-8 w-auto cursor-pointer"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavigation('categories')}
              className="text-white hover:text-pink-400 transition-colors font-medium"
            >
              Categories
            </button>
            <button 
              onClick={() => handleNavigation('live-cams')}
              className="text-white hover:text-cyan-400 transition-colors font-medium"
            >
              Live Cams
            </button>
            <button 
              onClick={() => handleNavigation('creators')}
              className="text-white hover:text-pink-400 transition-colors font-medium"
            >
              Creators
            </button>
            <button 
              onClick={() => handleNavigation('premium')}
              className="text-white hover:text-cyan-400 transition-colors font-medium flex items-center space-x-1"
            >
              <Crown className="w-4 h-4" />
              <span>Premium</span>
            </button>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search content, creators, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all"
              />
            </form>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <button 
                  onClick={() => handleNavigation('user-profile')}
                  className="hidden md:flex items-center space-x-1 text-white hover:text-pink-400 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                </button>
                <button className="hidden md:flex items-center space-x-1 text-white hover:text-cyan-400 transition-colors">
                  <Bell className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleNavigation('settings')}
                  className="hidden md:flex items-center space-x-1 text-white hover:text-pink-400 transition-colors"
                >
                  <Settings className="w-5 h-5" />
                </button>
                <div className="flex items-center space-x-2">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.username}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-white text-sm hidden sm:inline">{currentUser.username}</span>
                </div>
              </>
            ) : (
              <>
                <button 
                  onClick={handleSignIn}
                  className="text-white hover:text-pink-400 transition-colors font-medium"
                >
                  Sign In
                </button>
                <button 
                  onClick={handleSignUp}
                  className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-4 py-2 rounded-full hover:from-pink-700 hover:to-cyan-700 transition-all font-medium"
                >
                  Sign Up
                </button>
              </>
            )}
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-700">
            <div className="flex flex-col space-y-4">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
                />
              </form>
              <nav className="flex flex-col space-y-2">
                <button 
                  onClick={() => handleNavigation('categories')}
                  className="text-white hover:text-pink-400 transition-colors py-2 text-left"
                >
                  Categories
                </button>
                <button 
                  onClick={() => handleNavigation('live-cams')}
                  className="text-white hover:text-cyan-400 transition-colors py-2 text-left"
                >
                  Live Cams
                </button>
                <button 
                  onClick={() => handleNavigation('creators')}
                  className="text-white hover:text-pink-400 transition-colors py-2 text-left"
                >
                  Creators
                </button>
                <button 
                  onClick={() => handleNavigation('premium')}
                  className="text-white hover:text-cyan-400 transition-colors py-2 flex items-center space-x-1"
                >
                  <Crown className="w-4 h-4" />
                  <span>Premium</span>
                </button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;