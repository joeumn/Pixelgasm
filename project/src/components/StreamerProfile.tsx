import React, { useState } from 'react';
import { Heart, Star, Users, Calendar, Crown, MessageCircle, Gift, Bell, BellOff, Camera } from 'lucide-react';

interface StreamerProfileProps {
  streamer: {
    id: number;
    name: string;
    username: string;
    avatar: string;
    isOnline: boolean;
    viewers: number;
    rating: number;
    tags: string[];
    bio: string;
    privateShowRate: number;
    isFollowing: boolean;
  };
}

const StreamerProfile: React.FC<StreamerProfileProps> = ({ streamer }) => {
  const [isFollowing, setIsFollowing] = useState(streamer.isFollowing);
  const [showBio, setShowBio] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleNotificationToggle = () => {
    setNotifications(!notifications);
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700">
      {/* Profile Header */}
      <div className="relative">
        <div className="h-24 bg-gradient-to-r from-pink-900/50 via-purple-900/50 to-cyan-900/50 rounded-t-xl"></div>
        <div className="absolute -bottom-8 left-4">
          <div className="relative">
            <img
              src={streamer.avatar}
              alt={streamer.name}
              className="w-16 h-16 rounded-full border-4 border-slate-800 object-cover"
            />
            {streamer.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-800 flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pt-12 p-4">
        {/* Basic Info */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>{streamer.name}</span>
                <Crown className="w-4 h-4 text-yellow-400" />
              </h3>
              <p className="text-white/60 text-sm">{streamer.username}</p>
            </div>
            <div className="flex items-center space-x-1 text-white/60">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-semibold">{streamer.rating}</span>
            </div>
          </div>

          {/* Online Status & Viewers */}
          <div className="flex items-center space-x-4 text-sm text-white/60 mb-3">
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${streamer.isOnline ? 'bg-green-500' : 'bg-gray-500'}`}></div>
              <span>{streamer.isOnline ? 'Online' : 'Offline'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{streamer.viewers.toLocaleString()} viewers</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-4">
            {streamer.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="bg-slate-700 text-white/70 text-xs px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
            {streamer.tags.length > 3 && (
              <span className="text-white/50 text-xs px-2 py-1">
                +{streamer.tags.length - 3} more
              </span>
            )}
          </div>

          {/* Bio */}
          <div className="mb-4">
            <button
              onClick={() => setShowBio(!showBio)}
              className="text-pink-400 text-sm hover:text-pink-300 transition-colors"
            >
              {showBio ? 'Hide Bio' : 'Show Bio'}
            </button>
            {showBio && (
              <p className="text-white/80 text-sm mt-2 leading-relaxed">
                {streamer.bio}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="flex space-x-2">
            <button
              onClick={handleFollow}
              className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                isFollowing
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gradient-to-r from-pink-600 to-pink-500 text-white hover:from-pink-700 hover:to-pink-600'
              }`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
            <button
              onClick={handleNotificationToggle}
              className={`p-2 rounded-lg transition-colors ${
                notifications
                  ? 'bg-cyan-600 text-white hover:bg-cyan-700'
                  : 'bg-slate-600 text-white/70 hover:bg-slate-500'
              }`}
            >
              {notifications ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            </button>
          </div>

          <button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-600 transition-all flex items-center justify-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>Private Message</span>
          </button>

          <button className="w-full bg-gradient-to-r from-cyan-600 to-cyan-500 text-white py-2 rounded-lg font-semibold hover:from-cyan-700 hover:to-cyan-600 transition-all flex items-center justify-center space-x-2">
            <Gift className="w-4 h-4" />
            <span>Send Gift</span>
          </button>
        </div>

        {/* Private Show Rate */}
        <div className="mt-4 bg-gradient-to-r from-purple-900/20 to-purple-800/20 border border-purple-500/20 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Camera className="w-4 h-4 text-purple-400" />
              <span className="text-white text-sm font-semibold">Private Show</span>
            </div>
            <span className="text-purple-400 font-bold">{streamer.privateShowRate} tokens/min</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 grid grid-cols-2 gap-3 text-center">
          <div className="bg-slate-700 rounded-lg p-2">
            <div className="text-white font-bold">2.4M</div>
            <div className="text-white/60 text-xs">Total Views</div>
          </div>
          <div className="bg-slate-700 rounded-lg p-2">
            <div className="text-white font-bold">245</div>
            <div className="text-white/60 text-xs">Videos</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamerProfile;