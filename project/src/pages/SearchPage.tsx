import React, { useState, useEffect } from 'react';
import { Search, Filter, Grid, List, Star, Eye, Clock, Heart, Bookmark, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

const SearchPage: React.FC = () => {
  const { searchQuery, setSearchQuery } = useApp();
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery || '');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [filterBy, setFilterBy] = useState('all');
  const [durationFilter, setDurationFilter] = useState('all');
  const [qualityFilter, setQualityFilter] = useState('all');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const trendingSearches = [
    "Sophia Rose", "Live Cams", "Premium", "New Releases", "Interactive",
    "Behind Scenes", "VIP Special", "Artistic", "Solo", "Couples"
  ];

  const mockResults = [
    {
      id: 1,
      title: "Sophia Rose - Exclusive Performance",
      creator: "Sophia Rose",
      thumbnail: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "34:22",
      views: "2.1M",
      rating: 4.8,
      isPremium: true,
      isNew: false,
      category: "Solo",
      tags: ["exclusive", "performance", "premium"],
      type: "video"
    },
    {
      id: 2,
      title: "Luna Storm - Interactive Gaming",
      creator: "Luna Storm",
      thumbnail: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "28:15",
      views: "1.8M",
      rating: 4.9,
      isPremium: false,
      isNew: true,
      category: "Interactive",
      tags: ["gaming", "interactive", "live"],
      type: "video"
    },
    {
      id: 3,
      title: "Diamond Sky",
      creator: "Diamond Sky",
      thumbnail: "https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "Live",
      views: "3.2K",
      rating: 4.7,
      isPremium: false,
      isNew: false,
      category: "Live",
      tags: ["live", "cam", "interactive"],
      type: "creator",
      isOnline: true
    }
  ];

  useEffect(() => {
    if (searchQuery) {
      performSearch(searchQuery);
    }
  }, [searchQuery]);

  const performSearch = (query: string) => {
    setIsLoading(true);
    // Simulate search API call
    setTimeout(() => {
      const filtered = mockResults.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.creator.toLowerCase().includes(query.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      );
      setResults(filtered);
      setIsLoading(false);
    }, 1000);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearchQuery);
    performSearch(localSearchQuery);
  };

  const handleTrendingClick = (trend: string) => {
    setLocalSearchQuery(trend);
    setSearchQuery(trend);
    performSearch(trend);
  };

  const filteredResults = results.filter(result => {
    if (filterBy === 'videos' && result.type !== 'video') return false;
    if (filterBy === 'creators' && result.type !== 'creator') return false;
    if (filterBy === 'premium' && !result.isPremium) return false;
    if (filterBy === 'free' && result.isPremium) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Search</h1>
          <form onSubmit={handleSearch} className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search content, creators, categories..."
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-12 pr-6 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all text-lg"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
            >
              Search
            </button>
          </form>
        </div>

        {/* Trending Searches */}
        {!searchQuery && (
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-5 h-5 text-pink-400" />
              <h2 className="text-xl font-semibold text-white">Trending Searches</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {trendingSearches.map((trend, index) => (
                <button
                  key={index}
                  onClick={() => handleTrendingClick(trend)}
                  className="bg-slate-800 hover:bg-gradient-to-r hover:from-pink-600 hover:to-cyan-600 text-white px-4 py-2 rounded-full text-sm transition-all border border-slate-700 hover:border-transparent"
                >
                  {trend}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchQuery && (
          <>
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Search Results for "{searchQuery}"
                </h2>
                <p className="text-white/60">
                  {isLoading ? 'Searching...' : `${filteredResults.length} results found`}
                </p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-slate-800 rounded-xl p-6 mb-8">
              <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                <div className="flex items-center space-x-4">
                  <select
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value)}
                    className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-pink-500"
                  >
                    <option value="all">All Results</option>
                    <option value="videos">Videos</option>
                    <option value="creators">Creators</option>
                    <option value="premium">Premium Only</option>
                    <option value="free">Free Content</option>
                  </select>

                  <select
                    value={durationFilter}
                    onChange={(e) => setDurationFilter(e.target.value)}
                    className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="all">Any Duration</option>
                    <option value="short">Under 10 min</option>
                    <option value="medium">10-30 min</option>
                    <option value="long">30+ min</option>
                  </select>

                  <select
                    value={qualityFilter}
                    onChange={(e) => setQualityFilter(e.target.value)}
                    className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="all">Any Quality</option>
                    <option value="hd">HD (720p+)</option>
                    <option value="fullhd">Full HD (1080p+)</option>
                    <option value="4k">4K Ultra HD</option>
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-yellow-500"
                  >
                    <option value="relevance">Most Relevant</option>
                    <option value="newest">Newest First</option>
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>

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

            {/* Results */}
            {isLoading ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 border-4 border-pink-500/20 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white/60">Searching for "{searchQuery}"...</p>
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-white/60 text-lg mb-4">No results found for "{searchQuery}"</div>
                <p className="text-white/40 mb-6">Try different keywords or browse our trending searches</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setLocalSearchQuery('');
                    setResults([]);
                  }}
                  className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
                >
                  Clear Search
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredResults.map((result) => (
                  <div
                    key={result.id}
                    className="group bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-700 hover:border-pink-500/50"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={result.thumbnail}
                        alt={result.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-col space-y-1">
                        {result.type === 'creator' && result.isOnline && (
                          <div className="bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold flex items-center space-x-1">
                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                            <span>LIVE</span>
                          </div>
                        )}
                        {result.isNew && (
                          <div className="bg-gradient-to-r from-pink-600 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                            NEW
                          </div>
                        )}
                        {result.isPremium && (
                          <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                            PREMIUM
                          </div>
                        )}
                      </div>

                      {/* Duration or Live indicator */}
                      <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        {result.duration}
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="text-white font-semibold text-lg mb-1 line-clamp-2 group-hover:text-pink-400 transition-colors">
                        {result.title}
                      </h3>
                      <p className="text-white/60 text-sm mb-3 hover:text-cyan-400 transition-colors cursor-pointer">
                        {result.type === 'creator' ? 'Creator Profile' : `by ${result.creator}`}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-white/50 mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-1">
                            <Eye className="w-3 h-3" />
                            <span>{result.views}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-400 fill-current" />
                            <span>{result.rating}</span>
                          </div>
                        </div>
                        <span className="text-pink-400">{result.category}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <button className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white text-xs px-3 py-1 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all">
                          {result.type === 'creator' ? 'View Profile' : 'Watch Now'}
                        </button>
                        <div className="flex space-x-2">
                          <button className="text-white/60 hover:text-pink-400 transition-colors">
                            <Heart className="w-4 h-4" />
                          </button>
                          <button className="text-white/60 hover:text-cyan-400 transition-colors">
                            <Bookmark className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredResults.map((result) => (
                  <div
                    key={result.id}
                    className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all cursor-pointer border border-slate-700 hover:border-pink-500/50"
                  >
                    <div className="flex items-center space-x-6">
                      <div className="relative">
                        <img
                          src={result.thumbnail}
                          alt={result.title}
                          className="w-32 h-20 object-cover rounded-lg"
                        />
                        {result.type === 'creator' && result.isOnline && (
                          <div className="absolute top-1 left-1 bg-red-600 text-white text-xs px-2 py-0.5 rounded font-bold flex items-center space-x-1">
                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                            <span>LIVE</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-white font-bold text-xl hover:text-pink-400 transition-colors">
                            {result.title}
                          </h3>
                          {result.isNew && (
                            <span className="bg-gradient-to-r from-pink-600 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                              NEW
                            </span>
                          )}
                          {result.isPremium && (
                            <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                              PREMIUM
                            </span>
                          )}
                        </div>
                        <p className="text-white/60 mb-2">
                          {result.type === 'creator' ? 'Creator Profile' : `by ${result.creator}`}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-white/50">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{result.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{result.views}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span>{result.rating}</span>
                          </div>
                          <span className="text-pink-400">{result.category}</span>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <button className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-bold hover:from-pink-700 hover:to-cyan-700 transition-all mb-2">
                          {result.type === 'creator' ? 'View Profile' : 'Watch Now'}
                        </button>
                        <div className="flex space-x-2 justify-center">
                          <button className="text-white/60 hover:text-pink-400 transition-colors">
                            <Heart className="w-5 h-5" />
                          </button>
                          <button className="text-white/60 hover:text-cyan-400 transition-colors">
                            <Bookmark className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchPage;