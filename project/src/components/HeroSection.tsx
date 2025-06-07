import React, { useState, useEffect } from 'react';
import { Play, Star, Eye, Clock, Bookmark } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const featuredContent = [
    {
      id: 1,
      title: "Summer Paradise Collection",
      description: "Exclusive premium content featuring the hottest creators in stunning 4K quality",
      thumbnail: "https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      duration: "45:32",
      views: "2.4M",
      rating: 4.8,
      isNew: true,
      isPremium: true
    },
    {
      id: 2,
      title: "Midnight Sessions",
      description: "Sensual and artistic content from top-rated creators worldwide",
      thumbnail: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      duration: "32:18",
      views: "1.8M",
      rating: 4.9,
      isNew: false,
      isPremium: true
    },
    {
      id: 3,
      title: "Golden Hour Chronicles",
      description: "Beautiful cinematography meets passion in this exclusive series",
      thumbnail: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
      duration: "28:45",
      views: "3.1M",
      rating: 4.7,
      isNew: true,
      isPremium: false
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredContent.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredContent.length]);

  const currentContent = featuredContent[currentSlide];

  return (
    <section className="relative h-[70vh] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={currentContent.thumbnail}
          alt={currentContent.title}
          className="w-full h-full object-cover transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl">
          {/* Badges */}
          <div className="flex items-center space-x-3 mb-4">
            {currentContent.isNew && (
              <span className="bg-gradient-to-r from-pink-600 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                NEW
              </span>
            )}
            {currentContent.isPremium && (
              <span className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                <Star className="w-3 h-3" />
                <span>PREMIUM</span>
              </span>
            )}
            <div className="flex items-center space-x-2 text-white/80">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm">{currentContent.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span className="text-sm">{currentContent.views}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{currentContent.duration}</span>
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {currentContent.title}
          </h1>

          {/* Description */}
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            {currentContent.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2 transition-all transform hover:scale-105 shadow-lg">
              <Play className="w-5 h-5 fill-current" />
              <span>Watch Now</span>
            </button>
            <button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-6 py-4 rounded-full font-semibold flex items-center space-x-2 transition-all border border-white/20">
              <Bookmark className="w-5 h-5" />
              <span>Add to Playlist</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {featuredContent.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            title={`Go to slide ${index + 1}`}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-gradient-to-r from-pink-500 to-cyan-500'
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;