import React, { useState } from 'react';
import { Eye, Heart, Users, Star, Zap, Filter, Grid, List, Crown } from 'lucide-react';

const LiveCamsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('viewers');
  const [filterBy, setFilterBy] = useState('all');
  const [hoveredCam, setHoveredCam] = useState<number | null>(null);

  const liveCams = [
    {
      id: 1,
      performerName: "SophiaRose",
      title: "Relaxing Evening Chat",
      thumbnail: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "2.3K",
      isOnline: true,
      rating: 4.9,
      tags: ["Chat", "Music", "Dancing"],
      isPremium: false,
      privateShowRate: 45
    },
    {
      id: 2,
      performerName: "LunaStorm",
      title: "Midnight Vibes",
      thumbnail: "https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "1.8K",
      isOnline: true,
      rating: 4.8,
      tags: ["Interactive", "Games", "Premium"],
      isPremium: true,
      privateShowRate: 60
    },
    {
      id: 3,
      performerName: "DiamondSky",
      title: "Coffee & Conversation",
      thumbnail: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "3.1K",
      isOnline: true,
      rating: 4.7,
      tags: ["Casual", "Talk", "Q&A"],
      isPremium: false,
      privateShowRate: 40
    },
    {
      id: 4,
      performerName: "VelvetMoon",
      title: "Art & Creativity Session",
      thumbnail: "https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "1.5K",
      isOnline: true,
      rating: 4.9,
      tags: ["Art", "Creative", "Premium"],
      isPremium: true,
      privateShowRate: 75
    },
    {
      id: 5,
      performerName: "CrystalWave",
      title: "Good Morning Show",
      thumbnail: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "2.7K",
      isOnline: true,
      rating: 4.6,
      tags: ["Morning", "Energy", "Fitness"],
      isPremium: false,
      privateShowRate: 35
    },
    {
      id: 6,
      performerName: "NeonDream",
      title: "Late Night Special",
      thumbnail: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "4.2K",
      isOnline: true,
      rating: 4.8,
      tags: ["Special", "Interactive", "Premium"],
      isPremium: true,
      privateShowRate: 80
    }
  ];

  const filteredCams = liveCams.filter(cam => {
    if (filterBy === 'premium' && !cam.isPremium) return false;
    if (filterBy === 'free' && cam.isPremium) return false;
    return true;
  });

  const sortedCams = [...filteredCams].sort((a, b) => {
    switch (sortBy) {
      case 'viewers':
        return parseFloat(b.viewers) - parseFloat(a.viewers);
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.performerName.localeCompare(b.performerName);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <h1 className="text-4xl font-bold text-white">Live Cams</h1>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
          <p className="text-white/70 text-lg">Connect with amazing performers in real-time</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-red-500/20">
            <div className="text-3xl font-bold text-red-400 mb-2">{liveCams.length}</div>
            <div className="text-white/60 text-sm">Live Now</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-green-500/20">
            <div className="text-3xl font-bold text-green-400 mb-2">
              {liveCams.reduce((sum, cam) => sum + parseFloat(cam.viewers), 0).toFixed(1)}K
            </div>
            <div className="text-white/60 text-sm">Total Viewers</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-purple-500/20">
            <div className="text-3xl font-bold text-purple-400 mb-2">
              {liveCams.filter(cam => cam.isPremium).length}
            </div>
            <div className="text-white/60 text-sm">Premium Shows</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-yellow-500/20">
            <div className="text-3xl font-bold text-yellow-400 mb-2">
              {(liveCams.reduce((sum, cam) => sum + cam.rating, 0) / liveCams.length).toFixed(1)}
            </div>
            <div className="text-white/60 text-sm">Avg Rating</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-slate-800 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="all">All Shows</option>
                <option value="free">Free Shows</option>
                <option value="premium">Premium Shows</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
              >
                <option value="viewers">Most Viewers</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>

            <div className="flex bg-slate-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-red-600 text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list' ? 'bg-red-600 text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Live Cams */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {sortedCams.map((cam) => (
              <div
                key={cam.id}
                className="group relative bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-700 hover:border-red-500/50"
                onMouseEnter={() => setHoveredCam(cam.id)}
                onMouseLeave={() => setHoveredCam(null)}
              >
                {/* Live Stream Preview */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={cam.thumbnail}
                    alt={cam.performerName}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Live Indicator */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <div className="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-semibold flex items-center space-x-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span>LIVE</span>
                    </div>
                    {cam.isPremium && (
                      <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center space-x-1">
                        <Crown className="w-3 h-3" />
                        <span>PREMIUM</span>
                      </div>
                    )}
                  </div>

                  {/* Viewer Count */}
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{cam.viewers}</span>
                  </div>

                  {/* Hover Actions */}
                  {hoveredCam === cam.id && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="flex space-x-3">
                        <button className="bg-gradient-to-r from-red-600 to-red-500 text-white px-4 py-2 rounded-full font-semibold hover:from-red-700 hover:to-red-600 transition-all">
                          Join Show
                        </button>
                        <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors">
                          <Heart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span>{cam.rating}</span>
                  </div>

                  {/* Private Show Rate */}
                  <div className="absolute bottom-3 right-3 bg-purple-600/80 text-white text-xs px-2 py-1 rounded-full">
                    {cam.privateShowRate}t/min
                  </div>
                </div>

                {/* Cam Info */}
                <div className="p-4">
                  <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-red-400 transition-colors">
                    {cam.performerName}
                  </h3>
                  <p className="text-white/60 text-sm mb-3 line-clamp-1">
                    {cam.title}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {cam.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="bg-slate-700 text-white/70 text-xs px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-white/50">
                      <Users className="w-3 h-3" />
                      <span>{cam.viewers} viewers</span>
                    </div>
                    <button className="bg-gradient-to-r from-purple-600 to-purple-500 text-white text-xs px-3 py-1 rounded-full font-semibold hover:from-purple-700 hover:to-purple-600 transition-all">
                      Private
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4 mb-12">
            {sortedCams.map((cam) => (
              <div
                key={cam.id}
                className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all cursor-pointer border border-slate-700 hover:border-red-500/50"
              >
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <img
                      src={cam.thumbnail}
                      alt={cam.performerName}
                      className="w-24 h-32 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      <span>LIVE</span>
                    </div>
                    {cam.isPremium && (
                      <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-1 py-0.5 rounded text-xs font-bold">
                        <Crown className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-white font-bold text-xl hover:text-red-400 transition-colors">
                        {cam.performerName}
                      </h3>
                      {cam.isPremium && (
                        <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                          PREMIUM
                        </span>
                      )}
                    </div>
                    <p className="text-white/60 mb-2">{cam.title}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {cam.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-slate-700 text-white/70 text-xs px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-white/50">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{cam.viewers} viewers</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{cam.rating}</span>
                      </div>
                      <div className="text-purple-400">
                        Private: {cam.privateShowRate} tokens/min
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-3 rounded-full font-semibold hover:from-red-700 hover:to-red-600 transition-all mb-2">
                      Join Show
                    </button>
                    <div className="text-white/50 text-sm">{cam.viewers} watching</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Premium Features Banner */}
        <div className="bg-gradient-to-r from-purple-900/50 via-pink-900/50 to-red-900/50 border border-red-500/20 rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Zap className="w-8 h-8 text-yellow-400" />
            <h3 className="text-2xl font-bold text-white">Premium Live Experience</h3>
            <Zap className="w-8 h-8 text-yellow-400" />
          </div>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">
            Unlock exclusive features like HD streaming, private shows, custom requests, and direct messaging with performers.
          </p>
          <button className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg">
            Upgrade to Premium
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveCamsPage;