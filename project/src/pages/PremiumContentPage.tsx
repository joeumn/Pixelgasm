import React, { useState } from 'react';
import { Crown, Star, Eye, Clock, Filter, Grid, List, Lock, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PremiumContentPage: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');

  const premiumContent = [
    {
      id: 1,
      title: "Exclusive Paradise Series - Episode 12",
      creator: "Sophia Rose",
      thumbnail: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "45:32",
      views: "1.2M",
      rating: 4.9,
      uploadDate: "2024-01-15",
      isNew: true,
      category: "Series"
    },
    {
      id: 2,
      title: "Behind the Scenes: Luxury Collection",
      creator: "Luna Storm",
      thumbnail: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "38:21",
      views: "890K",
      rating: 4.8,
      uploadDate: "2024-01-12",
      isNew: false,
      category: "Behind Scenes"
    },
    {
      id: 3,
      title: "VIP Member Special: Golden Hour",
      creator: "Diamond Sky",
      thumbnail: "https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "52:18",
      views: "1.5M",
      rating: 4.9,
      uploadDate: "2024-01-10",
      isNew: false,
      category: "VIP Special"
    },
    {
      id: 4,
      title: "Exclusive Interview & Performance",
      creator: "Velvet Moon",
      thumbnail: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "41:15",
      views: "750K",
      rating: 4.7,
      uploadDate: "2024-01-08",
      isNew: false,
      category: "Interview"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Crown className="w-8 h-8 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Premium Content</h1>
          </div>
          <p className="text-white/70 text-lg">Exclusive high-quality content for premium members</p>
        </div>

        {/* Premium Banner */}
        <div className="bg-gradient-to-r from-yellow-900/30 via-yellow-800/30 to-yellow-700/30 border border-yellow-500/20 rounded-2xl p-8 mb-8">
          <div className="text-center">
            <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Unlock Premium Experience</h2>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Get access to exclusive content, 4K quality, early releases, and behind-the-scenes footage from top creators.
            </p>
            <button 
              onClick={() => setCurrentPage('premium')}
              className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105"
            >
              Upgrade to Premium
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-800 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-yellow-500"
              >
                <option value="all">All Premium</option>
                <option value="series">Series</option>
                <option value="behind-scenes">Behind Scenes</option>
                <option value="vip-special">VIP Special</option>
                <option value="interview">Interviews</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-yellow-500"
              >
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="duration">Longest Duration</option>
              </select>
            </div>

            <div className="flex bg-slate-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-yellow-600 text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list' ? 'bg-yellow-600 text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {premiumContent.map((content) => (
              <div
                key={content.id}
                className="group bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer border border-yellow-500/20 hover:border-yellow-500/50"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={content.thumbnail}
                    alt={content.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Premium Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Premium Badge */}
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                    <Crown className="w-3 h-3" />
                    <span>PREMIUM</span>
                  </div>

                  {/* New Badge */}
                  {content.isNew && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-600 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      NEW
                    </div>
                  )}

                  {/* Duration */}
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {content.duration}
                  </div>

                  {/* Lock Icon */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Lock className="w-12 h-12 text-yellow-400" />
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-white font-semibold text-lg mb-1 line-clamp-2 group-hover:text-yellow-400 transition-colors">
                    {content.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-3 hover:text-yellow-400 transition-colors cursor-pointer">
                    by {content.creator}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-white/50">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>{content.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span>{content.rating}</span>
                      </div>
                    </div>
                    <span className="text-yellow-400">{content.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {premiumContent.map((content) => (
              <div
                key={content.id}
                className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all cursor-pointer border border-yellow-500/20 hover:border-yellow-500/50"
              >
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <img
                      src={content.thumbnail}
                      alt={content.title}
                      className="w-32 h-20 object-cover rounded-lg"
                    />
                    <div className="absolute top-1 left-1 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-2 py-0.5 rounded text-xs font-bold flex items-center space-x-1">
                      <Crown className="w-2 h-2" />
                      <span>PREMIUM</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-white font-bold text-xl hover:text-yellow-400 transition-colors">
                        {content.title}
                      </h3>
                      {content.isNew && (
                        <span className="bg-gradient-to-r from-pink-600 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="text-white/60 mb-2">by {content.creator}</p>
                    <div className="flex items-center space-x-4 text-sm text-white/50">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{content.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{content.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{content.rating}</span>
                      </div>
                      <span className="text-yellow-400">{content.category}</span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-6 py-3 rounded-full font-bold hover:from-yellow-700 hover:to-yellow-600 transition-all mb-2">
                      Watch Now
                    </button>
                    <button className="text-white/60 hover:text-yellow-400 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PremiumContentPage;