run import React, { useState } from "react";
import {
  Calendar,
  Star,
  Eye,
  Clock,
  Grid,
  List,
  Zap,
  Heart,
  Bookmark,
} from "lucide-react";

const NewReleasesPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [filterBy, setFilterBy] = useState("all");
  const [timeFilter, setTimeFilter] = useState("today");

  const newReleases = [
    {
      id: 1,
      title: "Morning Sunrise Session",
      creator: "Aurora Belle",
      thumbnail:
        "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "28:45",
      views: "12.5K",
      rating: 4.9,
      uploadDate: "2024-01-20",
      timeAgo: "2 hours ago",
      isPremium: false,
      category: "Solo",
    },
    {
      id: 2,
      title: "Exclusive Behind the Scenes",
      creator: "Sophia Rose",
      thumbnail:
        "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "35:22",
      views: "8.7K",
      rating: 4.8,
      uploadDate: "2024-01-20",
      timeAgo: "4 hours ago",
      isPremium: true,
      category: "Premium",
    },
    {
      id: 3,
      title: "Midnight Fantasy Collection",
      creator: "Luna Storm",
      thumbnail:
        "https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "42:18",
      views: "15.2K",
      rating: 4.7,
      uploadDate: "2024-01-19",
      timeAgo: "1 day ago",
      isPremium: false,
      category: "Fantasy",
    },
    {
      id: 4,
      title: "Interactive Gaming Session",
      creator: "Diamond Sky",
      thumbnail:
        "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "51:33",
      views: "22.1K",
      rating: 4.9,
      uploadDate: "2024-01-19",
      timeAgo: "1 day ago",
      isPremium: true,
      category: "Interactive",
    },
    {
      id: 5,
      title: "Artistic Photo Shoot",
      creator: "Velvet Moon",
      thumbnail:
        "https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "33:12",
      views: "9.8K",
      rating: 4.6,
      uploadDate: "2024-01-18",
      timeAgo: "2 days ago",
      isPremium: false,
      category: "Artistic",
    },
    {
      id: 6,
      title: "Special Request Compilation",
      creator: "Crystal Wave",
      thumbnail:
        "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      duration: "47:29",
      views: "18.4K",
      rating: 4.8,
      uploadDate: "2024-01-18",
      timeAgo: "2 days ago",
      isPremium: true,
      category: "Special",
    },
  ];

  const filteredContent = newReleases.filter((content) => {
    if (filterBy === "premium" && !content.isPremium) return false;
    if (filterBy === "free" && content.isPremium) return false;

    const uploadDate = new Date(content.uploadDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - uploadDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (timeFilter === "today" && diffDays > 1) return false;
    if (timeFilter === "week" && diffDays > 7) return false;
    if (timeFilter === "month" && diffDays > 30) return false;

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Zap className="w-8 h-8 text-pink-400" />
            <h1 className="text-4xl font-bold text-white">New Releases</h1>
          </div>
          <p className="text-white/70 text-lg">
            Fresh content from your favorite creators
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-pink-500/20">
            <div className="text-3xl font-bold text-pink-400 mb-2">42</div>
            <div className="text-white/60 text-sm">New Today</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-cyan-500/20">
            <div className="text-3xl font-bold text-cyan-400 mb-2">187</div>
            <div className="text-white/60 text-sm">This Week</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-purple-500/20">
            <div className="text-3xl font-bold text-purple-400 mb-2">623</div>
            <div className="text-white/60 text-sm">This Month</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 text-center border border-yellow-500/20">
            <div className="text-3xl font-bold text-yellow-400 mb-2">2.1M</div>
            <div className="text-white/60 text-sm">Total Views</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-800 rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-4">
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-pink-500"
                title="Filer by most recent"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="all">All Time</option>
              </select>

              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                title="Filter Premium Content By Category"
              >
                <option value="all">All Content</option>
                <option value="free">Free Content</option>
                <option value="premium">Premium Only</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                title="Sort Premium Content By"
              >
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <div className="flex bg-slate-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                title="View as Grid"
                className={`p-2 rounded transition-colors ${
                  viewMode === "grid"
                    ? "bg-pink-600 text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>

              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded transition-colors ${
                  viewMode === "list"
                    ? "bg-pink-600 text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredContent.map((content) => (
              <div
                key={content.id}
                className="group bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-700 hover:border-pink-500/50"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={content.thumbnail}
                    alt={content.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* New Badge */}
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-pink-600 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                    NEW
                  </div>

                  {/* Premium Badge */}
                  {content.isPremium && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      PREMIUM
                    </div>
                  )}

                  {/* Duration */}
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {content.duration}
                  </div>

                  {/* Time Ago */}
                  <div className="absolute bottom-3 left-3 bg-pink-600/80 text-white text-xs px-2 py-1 rounded flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{content.timeAgo}</span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-white font-semibold text-lg mb-1 line-clamp-2 group-hover:text-pink-400 transition-colors">
                    {content.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-3 hover:text-cyan-400 transition-colors cursor-pointer">
                    by {content.creator}
                  </p>

                  <div className="flex items-center justify-between text-xs text-white/50 mb-3">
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
                    <span className="text-pink-400">{content.category}</span>
                  </div>

                  <div className="flex items-center justify-between">
 <button
 title="Watch Now"
 className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white text-xs px-3 py-1 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all">
                      Watch Now
                    </button>
 <div className="flex space-x-2">
                      <button className="text-white/60 hover:text-pink-400 transition-colors" title="Add to Favorites">
                        <Heart className="w-4 h-4" />
                      </button>
                      <button title="add to favorites" className="text-white/60 hover:text-cyan-400 transition-colors">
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
            {filteredContent.map((content) => (
              <div
                key={content.id}
                className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all cursor-pointer border border-slate-700 hover:border-pink-500/50"
              >
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <img
                      src={content.thumbnail}
                      alt={content.title}
                      className="w-32 h-20 object-cover rounded-lg"
                    />
                    <div className="absolute top-1 left-1 bg-gradient-to-r from-pink-600 to-pink-500 text-white px-2 py-0.5 rounded text-xs font-bold">
                      NEW
                    </div>
                    {content.isPremium && (
                      <div className="absolute top-1 right-1 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-1 py-0.5 rounded text-xs font-bold">
                        PREMIUM
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-white font-bold text-xl mb-2 hover:text-pink-400 transition-colors">
                      {content.title}
                    </h3>
                    <p className="text-white/60 mb-2">by {content.creator}</p>
                    <div className="flex items-center space-x-4 text-sm text-white/50">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{content.timeAgo}</span>
                      </div>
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
                    </div>
                  </div>

                  <div className="text-center">
 <button
 title="Watch Now"
 className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-bold hover:from-pink-700 hover:to-cyan-700 transition-all mb-2">
                      Watch Now
                    </button>
 <div className="flex space-x-2 justify-center">
                      <button className="text-white/60 hover:text-pink-400 transition-colors" title="Add to Favorites">
                        <Heart className="w-5 h-5" />
                      </button>
                      <button title="add to favorites" className="text-white/60 hover:text-cyan-400 transition-colors">
                        <Bookmark className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105">
            Load More Releases
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewReleasesPage;
