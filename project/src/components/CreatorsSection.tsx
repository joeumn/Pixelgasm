import React from 'react';
import { Users, Star, Heart, MessageCircle, Crown, Verified } from 'lucide-react';

interface Creator {
  id: number;
  name: string;
  username: string;
  avatar: string;
  coverImage: string;
  followers: string;
  rating: number;
  contentCount: number;
  isVerified: boolean;
  isPremium: boolean;
  tags: string[];
  description: string;
}

const CreatorsSection: React.FC = () => {
  const creators: Creator[] = [
    {
      id: 1,
      name: "Sophia Rose",
      username: "@sophiarose",
      avatar: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      coverImage: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
      followers: "125K",
      rating: 4.9,
      contentCount: 342,
      isVerified: true,
      isPremium: true,
      tags: ["Artistic", "Premium", "Interactive"],
      description: "Creating beautiful and artistic content that tells a story. Join me for an unforgettable experience."
    },
    {
      id: 2,
      name: "Luna Storm",
      username: "@lunastorm",
      avatar: "https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      coverImage: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
      followers: "89K",
      rating: 4.8,
      contentCount: 256,
      isVerified: true,
      isPremium: false,
      tags: ["Energetic", "Live", "Dancing"],
      description: "High energy performer who loves to connect with fans through live shows and interactive content."
    },
    {
      id: 3,
      name: "Diamond Sky",
      username: "@diamondsky",
      avatar: "https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      coverImage: "https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
      followers: "156K",
      rating: 4.7,
      contentCount: 189,
      isVerified: true,
      isPremium: true,
      tags: ["Glamour", "Fashion", "Premium"],
      description: "Fashion and glamour content creator. Bringing you the finest quality productions and exclusive experiences."
    },
    {
      id: 4,
      name: "Velvet Moon",
      username: "@velvetmoon",
      avatar: "https://images.pexels.com/photos/1337477/pexels-photo-1337477.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      coverImage: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
      followers: "92K",
      rating: 4.9,
      contentCount: 298,
      isVerified: true,
      isPremium: false,
      tags: ["Sensual", "Artistic", "Music"],
      description: "Combining sensuality with art and music. Every piece is crafted with passion and creativity."
    }
  ];

  return (
    <section className="py-16 bg-slate-800">
      {/* Section Header */}
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Creators</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Discover amazing creators who produce exclusive, high-quality content just for you.
          </p>
        </div>

        {/* Creators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {creators.map((creator) => (
            <div
              key={creator.id}
              className="group bg-slate-900 rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300 border border-slate-700 hover:border-pink-500/50"
            >
              {/* Cover Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={creator.coverImage}
                  alt={creator.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                
                {/* Premium Badge */}
                {creator.isPremium && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Crown className="w-4 h-4" />
                    <span>PREMIUM</span>
                  </div>
                )}

                {/* Avatar */}
                <div className="absolute -bottom-8 left-6">
                  <div className="relative">
                    <img
                      src={creator.avatar}
                      alt={creator.name}
                      className="w-16 h-16 rounded-full border-4 border-slate-900 object-cover"
                    />
                    {creator.isVerified && (
                      <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1">
                        <Verified className="w-4 h-4 text-white fill-current" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Creator Info */}
              <div className="p-6 pt-12">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-pink-400 transition-colors">
                      {creator.name}
                    </h3>
                    <p className="text-white/60 text-sm">{creator.username}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-white/60">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold">{creator.rating}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center space-x-6 mb-4 text-sm text-white/60">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{creator.followers} followers</span>
                  </div>
                  <div>
                    <span>{creator.contentCount} videos</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/70 text-sm mb-4 line-clamp-2">
                  {creator.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {creator.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-slate-700 text-white/70 text-xs px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white py-3 rounded-full font-semibold transition-all transform hover:scale-105">
                    Follow
                  </button>
                  <button 
                    className="bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-full transition-colors"
                    title="Like creator"
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                  <button 
                    className="bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-full transition-colors"
                    title="Message creator"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Become a Creator CTA */}
        <div className="bg-gradient-to-r from-pink-900/30 via-purple-900/30 to-cyan-900/30 border border-pink-500/20 rounded-2xl p-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Become a Creator</h3>
          <p className="text-white/80 mb-6 max-w-2xl mx-auto">
            Join our platform and start earning from your content. We provide all the tools and support you need to succeed.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full font-bold transition-all">
              Start Creating
            </button>
            <button className="text-white/80 hover:text-white transition-colors">
              Learn More →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreatorsSection;
