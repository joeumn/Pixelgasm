import React, { useState } from 'react';
import { Eye, Heart, Users, Star, Zap, Play } from 'lucide-react';

interface LiveCam {
  id: number;
  performerName: string;
  title: string;
  thumbnail: string;
  viewers: string;
  isOnline: boolean;
  rating: number;
  tags: string[];
  isPremium: boolean;
}

const LiveCamsSection: React.FC = () => {
  const [hoveredCam, setHoveredCam] = useState<number | null>(null);

  const liveCams: LiveCam[] = [
    {
      id: 1,
      performerName: "SophiaRose",
      title: "Relaxing Evening Chat",
      thumbnail: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      viewers: "2.3K",
      isOnline: true,
      rating: 4.9,
      tags: ["Chat", "Music", "Dancing"],
      isPremium: false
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
      isPremium: true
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
      isPremium: false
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
      isPremium: true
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
      isPremium: false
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
      isPremium: true
    }
  ];

  const joinStream = (id: number) => {
    console.log(`Joining stream with id: ${id}`);
    // Add your join stream logic here
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <h2 className="text-4xl font-bold text-white">Live Now</h2>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Connect with amazing performers in real-time. Interactive shows, private chats, and exclusive content.
          </p>
        </div>

        {/* Live Cams Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {liveCams.map((cam) => (
            <div
              key={cam.id}
              className="group relative bg-slate-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer border border-slate-700 hover:border-pink-500/50"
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
                    <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      PREMIUM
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
                      <button
                        onClick={() => joinStream(cam.id)}
                        className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
                        aria-label={`Join ${cam.name}'s live stream`}
                        title={`Join ${cam.name}'s live stream`}
                      >
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                          <Play className="w-8 h-8 text-white fill-current" />
                        </div>
                      </button>
                      <button className="bg-gradient-to-r from-pink-600 to-pink-500 text-white px-4 py-2 rounded-full font-semibold hover:from-pink-700 hover:to-pink-600 transition-all">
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
              </div>

              {/* Cam Info */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-pink-400 transition-colors">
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
                  <button className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white text-xs px-3 py-1 rounded-full font-semibold hover:from-cyan-700 hover:to-cyan-600 transition-all">
                    Private
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Features Banner */}
        <div className="bg-gradient-to-r from-purple-900/50 via-pink-900/50 to-cyan-900/50 border border-pink-500/20 rounded-2xl p-8 text-center">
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
    </section>
  );
};

export default LiveCamsSection;