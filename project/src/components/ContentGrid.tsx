import React, { useState } from 'react';
import { Play, Heart, Star, Eye, Crown, Bookmark, MoreVertical } from 'lucide-react';

interface ContentItem {
  id: number;
  title: string;
  creator: string;
  thumbnail: string;
  duration: string;
  views: string;
  rating: number;
  isLive?: boolean;
  isPremium?: boolean;
  isNew?: boolean;
  category: string;
}

const ContentGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('trending');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const categories = [
    { id: 'trending', name: 'Trending', color: 'from-pink-600 to-pink-500' },
    { id: 'new', name: 'New Releases', color: 'from-cyan-600 to-cyan-500' },
    { id: 'popular', name: 'Most Popular', color: 'from-purple-600 to-purple-500' },
    { id: 'premium', name: 'Premium', color: 'from-yellow-600 to-yellow-500' },
    { id: 'live', name: 'Live Now', color: 'from-red-600 to-red-500' }
  ];

  const contentItems: ContentItem[] = [
    {
      id: 1,
      title: "Sunset Dreams",
      creator: "Sophia Rain",
      thumbnail: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "34:22",
      views: "2.1M",
      rating: 4.8,
      isPremium: true,
      isNew: true,
      category: "trending"
    },
    {
      id: 2,
      title: "Midnight Escape",
      creator: "Luna Star",
      thumbnail: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "28:15",
      views: "1.8M",
      rating: 4.9,
      category: "new"
    },
    {
      id: 3,
      title: "Ocean Waves",
      creator: "Marina Blue",
      thumbnail: "https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "42:33",
      views: "3.2M",
      rating: 4.7,
      isPremium: true,
      category: "popular"
    },
    {
      id: 4,
      title: "Golden Hour Sessions",
      creator: "Alex Divine",
      thumbnail: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "25:47",
      views: "1.5M",
      rating: 4.6,
      isLive: true,
      category: "live"
    },
    {
      id: 5,
      title: "Secret Garden",
      creator: "Rose Wilde",
      thumbnail: "https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "31:28",
      views: "2.7M",
      rating: 4.8,
      isNew: true,
      category: "trending"
    },
    {
      id: 6,
      title: "Velvet Nights",
      creator: "Scarlett Moon",
      thumbnail: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "37:19",
      views: "2.3M",
      rating: 4.9,
      isPremium: true,
      category: "premium"
    },
    {
      id: 7,
      title: "Crystal Waters",
      creator: "Diamond Sky",
      thumbnail: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "29:54",
      views: "1.9M",
      rating: 4.7,
      category: "new"
    },
    {
      id: 8,
      title: "Neon Dreams",
      creator: "Violet Storm",
      thumbnail: "https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      duration: "45:12",
      views: "3.8M",
      rating: 4.8,
      isPremium: true,
      category: "popular"
    }
  ];

  const filteredContent = activeCategory === 'trending' 
    ? contentItems 
    : contentItems.filter(item => item.category === activeCategory || 
        (activeCategory === 'premium' && item.isPremium) ||
        (activeCategory === 'new' && item.isNew) ||
        (activeCategory === 'live' && item.isLive));

  return (
    <section className="py-12 bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : 'bg-slate-800 text-white/70 hover:text-white hover:bg-slate-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredContent.map((item) => (
            <div
              key={item.id}
              className="group relative bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-colors"
                    aria-label="Play content"
                    title="Play content"
                  >
                    <Play className="w-8 h-8 text-white fill-current" />
                  </button>
                </div>

                {/* Duration */}
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {item.duration}
                </div>

                {/* Status Badges */}
                <div className="absolute top-2 left-2 flex flex-col space-y-1">
                  {item.isLive && (
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center space-x-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span>LIVE</span>
                    </span>
                  )}
                  {item.isNew && (
                    <span className="bg-gradient-to-r from-pink-600 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      NEW
                    </span>
                  )}
                  {item.isPremium && (
                    <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold flex items-center space-x-1">
                      <Crown className="w-3 h-3" />
                      <span>PREMIUM</span>
                    </span>
                  )}
                </div>

                {/* Quick Actions */}
                {hoveredItem === item.id && (
                  <div className="absolute top-2 right-2 flex flex-col space-y-2">
                    <button 
                      className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors"
                      aria-label="Add to favorites"
                      title="Add to favorites"
                    >
                      <Heart className="w-4 h-4 text-white" />
                    </button>
                    <button 
                      className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors"
                      aria-label="Bookmark this content"
                      title="Bookmark this content"
                    >
                      <Bookmark className="w-4 h-4 text-white" />
                    </button>
                    <button 
                      className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors"
                      aria-label="More options"
                      title="More options"
                    >
                      <MoreVertical className="w-4 h-4 text-white" />
                    </button>
                  </div>
                )}
              </div>

              {/* Content Info */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-lg mb-1 line-clamp-1 group-hover:text-pink-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm mb-3 hover:text-cyan-400 transition-colors cursor-pointer">
                  by {item.creator}
                </p>
                
                <div className="flex items-center justify-between text-xs text-white/50">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>{item.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span>{item.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105">
            Load More Content
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContentGrid;