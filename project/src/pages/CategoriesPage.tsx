import React, { useState } from 'react';
import { Search, Grid, List, Filter, TrendingUp, Star, Clock, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CategoriesPage: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      id: 'romantic',
      name: 'Romantic',
      description: 'Sensual and romantic content for intimate moments',
      thumbnail: 'https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 2847,
      trending: true
    },
    {
      id: 'artistic',
      name: 'Artistic',
      description: 'Beautiful and artistic adult content with focus on aesthetics',
      thumbnail: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 1923,
      trending: false
    },
    {
      id: 'interactive',
      name: 'Interactive',
      description: 'Live interactive shows and real-time entertainment',
      thumbnail: 'https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 3156,
      trending: true
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Exclusive high-quality content from top creators',
      thumbnail: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 1456,
      trending: false
    },
    {
      id: 'couples',
      name: 'Couples',
      description: 'Content featuring couples and relationship dynamics',
      thumbnail: 'https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 2234,
      trending: true
    },
    {
      id: 'solo',
      name: 'Solo',
      description: 'Individual performers showcasing their talents',
      thumbnail: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 4567,
      trending: false
    },
    {
      id: 'fetish',
      name: 'Fetish',
      description: 'Specialized content for specific interests and preferences',
      thumbnail: 'https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 1789,
      trending: false
    },
    {
      id: 'vintage',
      name: 'Vintage',
      description: 'Classic and retro adult entertainment content',
      thumbnail: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      contentCount: 892,
      trending: false
    }
  ];

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedCategories = [...filteredCategories].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'content':
        return b.contentCount - a.contentCount;
      case 'popular':
      default:
        return b.contentCount - a.contentCount;
    }
  });

  const handleCategoryClick = (categoryId: string) => {
    setCurrentPage('search');
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Categories</h1>
          <p className="text-white/70 text-lg">Discover content by category and explore your interests</p>
        </div>

        {/* Featured Categories Banner */}
        <div className="bg-gradient-to-r from-pink-900/30 via-purple-900/30 to-cyan-900/30 border border-pink-500/20 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Trending Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {categories.filter(cat => cat.trending).map((category) => (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="bg-slate-800/50 rounded-lg p-4 cursor-pointer hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={category.thumbnail}
                    alt={category.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="text-white font-semibold">{category.name}</h3>
                    <p className="text-white/60 text-sm">{category.contentCount.toLocaleString()} videos</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-slate-800 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              />
            </div>

            {/* Sort and View Options */}
            <div className="flex items-center space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="popular">Most Popular</option>
                <option value="name">Name A-Z</option>
                <option value="content">Most Content</option>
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

        {/* Categories */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedCategories.map((category) => (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="group bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-700 hover:border-pink-500/50"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={category.thumbnail}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {category.trending && (
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>TRENDING</span>
                    </div>
                  )}
                  
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-sm px-2 py-1 rounded flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{category.contentCount.toLocaleString()}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-pink-400 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-white/60 text-sm line-clamp-2 mb-3">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-white/50">
                    <span>{category.contentCount.toLocaleString()} videos</span>
                    {category.trending && (
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>Trending</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedCategories.map((category) => (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all cursor-pointer border border-slate-700 hover:border-pink-500/50"
              >
                <div className="flex items-center space-x-6">
                  <img
                    src={category.thumbnail}
                    alt={category.name}
                    className="w-24 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-white font-bold text-xl hover:text-pink-400 transition-colors">
                        {category.name}
                      </h3>
                      {category.trending && (
                        <span className="bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold flex items-center space-x-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>TRENDING</span>
                        </span>
                      )}
                    </div>
                    <p className="text-white/60 mb-2">{category.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-white/50">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{category.contentCount.toLocaleString()} videos</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-pink-400">
                      {category.contentCount.toLocaleString()}
                    </div>
                    <div className="text-white/50 text-sm">videos</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <div className="text-white/60 text-lg mb-4">No categories found matching your search</div>
            <button
              onClick={() => setSearchQuery('')}
              className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-r from-pink-900/30 via-purple-900/30 to-cyan-900/30 border border-pink-500/20 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Can't Find What You're Looking For?</h3>
          <p className="text-white/70 mb-6 max-w-2xl mx-auto">
            Explore our search feature to find specific content, creators, or use our advanced filters to discover exactly what you want.
          </p>
          <button
            onClick={() => setCurrentPage('search')}
            className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full font-bold transition-all"
          >
            Advanced Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;