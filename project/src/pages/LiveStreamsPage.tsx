import React, { useState } from 'react';
import { Eye, Heart, Users, Star, Search, Filter, Grid, List } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LiveStream } from '../types';

const LiveStreamsPage: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('viewers');
  const [filterBy, setFilterBy] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const liveStreams: LiveStream[] = [
    {
      id: 1,
      performerName: "SophiaRose",
      title: "Relaxing Evening Chat & Music",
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
      title: "Midnight Vibes & Interactive Games",
      thumbnail: "https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "4.1K",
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
      viewers: "1.8K",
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
      viewers: "3.2K",
      isOnline: true,
      rating: 4.9,
      tags: ["Art", "Creative", "Premium"],
      isPremium: true,
      privateShowRate: 75
    },
    {
      id: 5,
      performerName: "CrystalWave",
      title: "Good Morning Energy",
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
      title: "Late Night Special Show",
      thumbnail: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "5.4K",
      isOnline: true,
      rating: 4.8,
      tags: ["Special", "Interactive", "Premium"],
      isPremium: true,
      privateShowRate: 80
    }
  ];

  const filteredStreams = liveStreams.filter(stream => {
    const matchesSearch = stream.performerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         stream.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterBy === 'all' || 
                         (filterBy === 'premium' && stream.isPremium) ||
                         (filterBy === 'free' && !stream.isPremium);
    
    return matchesSearch && matchesFilter;
  });

  const sortedStreams = [...filteredStreams].sort((a, b) => {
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

  const handleStreamClick = (streamId: number) => {
    setCurrentPage('livestream');
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <h1 className="text-4xl font-bold text-white">Live Streams</h1>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
          <p className="text-white/70 text-lg">Connect with amazing performers in real-time</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-slate-800 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search performers, shows..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="all">All Shows</option>
                <option value="free">Free Shows</option>
                <option value="premium">Premium Shows</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="viewers">Most Viewers</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name A-Z</option>
              </select>

              <div className="flex bg-slate-700 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'grid' ? 'bg-pink-600 text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'list' ? 'bg-pink-600 text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Live Streams */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedStreams.map((stream) => (
              <div
                key={stream.id}
                onClick={() => handleStreamClick(stream.id)}
                className="group bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-700 hover:border-pink-500/50"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={stream.thumbnail}
                    alt={stream.performerName}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Live Indicator */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <div className="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-semibold flex items-center space-x-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span>LIVE</span>
                    </div>
                    {stream.isPremium && (
                      <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                        PREMIUM
                      </div>
                    )}
                  </div>

                  {/* Viewer Count */}
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{stream.viewers}</span>
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span>{stream.rating}</span>
                  </div>

                  {/* Private Show Rate */}
                  <div className="absolute bottom-3 right-3 bg-purple-600/80 text-white text-xs px-2 py-1 rounded-full">
                    {stream.privateShowRate}t/min
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-pink-400 transition-colors">
                    {stream.performerName}
                  </h3>
                  <p className="text-white/60 text-sm mb-3 line-clamp-1">
                    {stream.title}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {stream.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="bg-slate-700 text-white/70 text-xs px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-white/50">
                      <Users className="w-3 h-3" />
                      <span>{stream.viewers} viewers</span>
                    </div>
                    <button className="bg-gradient-to-r from-pink-600 to-pink-500 text-white text-xs px-3 py-1 rounded-full font-semibold hover:from-pink-700 hover:to-pink-600 transition-all">
                      Join
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedStreams.map((stream) => (
              <div
                key={stream.id}
                onClick={() => handleStreamClick(stream.id)}
                className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all cursor-pointer border border-slate-700 hover:border-pink-500/50"
              >
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <img
                      src={stream.thumbnail}
                      alt={stream.performerName}
                      className="w-24 h-32 object-cover rounded-lg"
                    />
                    <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      <span>LIVE</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-white font-bold text-xl hover:text-pink-400 transition-colors">
                        {stream.performerName}
                      </h3>
                      {stream.isPremium && (
                        <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                          PREMIUM
                        </span>
                      )}
                    </div>
                    <p className="text-white/60 mb-3">{stream.title}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {stream.tags.map((tag, index) => (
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
                        <span>{stream.viewers} viewers</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{stream.rating}</span>
                      </div>
                      <div className="text-purple-400">
                        Private: {stream.privateShowRate} tokens/min
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all mb-2">
                      Join Show
                    </button>
                    <div className="text-white/50 text-sm">{stream.viewers} watching</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {sortedStreams.length === 0 && (
          <div className="text-center py-12">
            <div className="text-white/60 text-lg mb-4">No live streams found</div>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterBy('all');
              }}
              className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveStreamsPage;