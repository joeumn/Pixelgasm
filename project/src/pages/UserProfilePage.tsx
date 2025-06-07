import React, { useState } from 'react';
import { User, Settings, Heart, Bookmark, Eye, Calendar, Crown, Star, Edit, Camera, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

const UserProfilePage: React.FC = () => {
  const { currentUser, setCurrentPage } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Please Sign In</h2>
          <button
            onClick={() => setCurrentPage('sign-in')}
            className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const userStats = {
    watchTime: '1,247 hours',
    favorites: 156,
    playlists: 23,
    following: currentUser.following,
    followers: currentUser.followers,
    tokensSpent: 12450
  };

  const watchHistory = [
    {
      id: 1,
      title: "Sunset Dreams",
      creator: "Sophia Rose",
      thumbnail: "https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      watchedAt: "2 hours ago",
      progress: 85
    },
    {
      id: 2,
      title: "Midnight Escape",
      creator: "Luna Storm",
      thumbnail: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      watchedAt: "1 day ago",
      progress: 100
    }
  ];

  const favorites = [
    {
      id: 1,
      title: "Ocean Waves",
      creator: "Marina Blue",
      thumbnail: "https://images.pexels.com/photos/1509428/pexels-photo-1509428.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      addedAt: "3 days ago"
    },
    {
      id: 2,
      title: "Golden Hour",
      creator: "Alex Divine",
      thumbnail: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop",
      addedAt: "1 week ago"
    }
  ];

  const followingCreators = [
    {
      id: 1,
      name: "Sophia Rose",
      username: "@sophiarose",
      avatar: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      isOnline: true,
      isPremium: true
    },
    {
      id: 2,
      name: "Luna Storm",
      username: "@lunastorm",
      avatar: "https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop",
      isOnline: false,
      isPremium: false
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-slate-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-pink-400 mb-1">{userStats.watchTime}</div>
                <div className="text-white/60 text-sm">Watch Time</div>
              </div>
              <div className="bg-slate-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-cyan-400 mb-1">{userStats.favorites}</div>
                <div className="text-white/60 text-sm">Favorites</div>
              </div>
              <div className="bg-slate-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-purple-400 mb-1">{userStats.playlists}</div>
                <div className="text-white/60 text-sm">Playlists</div>
              </div>
              <div className="bg-slate-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">{userStats.following}</div>
                <div className="text-white/60 text-sm">Following</div>
              </div>
              <div className="bg-slate-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-yellow-400 mb-1">{userStats.followers}</div>
                <div className="text-white/60 text-sm">Followers</div>
              </div>
              <div className="bg-slate-700 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-orange-400 mb-1">{userStats.tokensSpent.toLocaleString()}</div>
                <div className="text-white/60 text-sm">Tokens Spent</div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Recent Watch History</h3>
              <div className="space-y-4">
                {watchHistory.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors cursor-pointer">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-20 h-12 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">{item.title}</h4>
                      <p className="text-white/60 text-sm">by {item.creator}</p>
                      <p className="text-white/40 text-xs">{item.watchedAt}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-white/60 text-sm mb-1">{item.progress}%</div>
                      <div className="w-20 bg-slate-600 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-pink-500 to-cyan-500 h-2 rounded-full"
                          style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'favorites':
        return (
          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Favorite Content</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((item) => (
                <div key={item.id} className="bg-slate-700 rounded-lg overflow-hidden hover:bg-slate-600 transition-colors cursor-pointer">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-white/60 text-sm mb-2">by {item.creator}</p>
                    <p className="text-white/40 text-xs">Added {item.addedAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'following':
        return (
          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Following ({followingCreators.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {followingCreators.map((creator) => (
                <div key={creator.id} className="flex items-center space-x-4 p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors cursor-pointer">
                  <div className="relative">
                    <img
                      src={creator.avatar}
                      alt={creator.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {creator.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-700"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-white font-semibold">{creator.name}</h4>
                      {creator.isPremium && <Crown className="w-4 h-4 text-yellow-400" />}
                    </div>
                    <p className="text-white/60 text-sm">{creator.username}</p>
                    <p className="text-white/40 text-xs">{creator.isOnline ? 'Online now' : 'Offline'}</p>
                  </div>
                  <button className="bg-gradient-to-r from-pink-600 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-pink-700 hover:to-pink-600 transition-all">
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Account Settings</h3>
              <div className="space-y-4">
                <button
                  onClick={() => setCurrentPage('account-settings')}
                  className="w-full text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">Profile Settings</h4>
                      <p className="text-white/60 text-sm">Update your profile information and preferences</p>
                    </div>
                    <Settings className="w-5 h-5 text-white/60" />
                  </div>
                </button>

                <button
                  onClick={() => setCurrentPage('privacy-policy')}
                  className="w-full text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">Privacy & Security</h4>
                      <p className="text-white/60 text-sm">Manage your privacy settings and security options</p>
                    </div>
                    <Shield className="w-5 h-5 text-white/60" />
                  </div>
                </button>

                <button
                  onClick={() => setCurrentPage('upgrade-creator')}
                  className="w-full text-left p-4 bg-gradient-to-r from-purple-900/20 to-purple-800/20 border border-purple-500/20 rounded-lg hover:bg-purple-800/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold">Become a Creator</h4>
                      <p className="text-white/60 text-sm">Start earning by sharing your content</p>
                    </div>
                    <Camera className="w-5 h-5 text-purple-400" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-slate-800 rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
            {/* Avatar */}
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.username}
                className="w-32 h-32 rounded-full object-cover border-4 border-slate-700"
              />
              {currentUser.isVerified && (
                <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-2">
                  <Shield className="w-4 h-4 text-white" />
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <h1 className="text-3xl font-bold text-white">{currentUser.username}</h1>
                {currentUser.isPremium && <Crown className="w-6 h-6 text-yellow-400" />}
                {currentUser.isCreator && (
                  <span className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Creator
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-400">{currentUser.tokens.toLocaleString()}</div>
                  <div className="text-white/60 text-sm">Tokens</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{currentUser.following}</div>
                  <div className="text-white/60 text-sm">Following</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">{currentUser.followers}</div>
                  <div className="text-white/60 text-sm">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {Math.floor((Date.now() - new Date(currentUser.joinDate).getTime()) / (1000 * 60 * 60 * 24))}
                  </div>
                  <div className="text-white/60 text-sm">Days</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-white/60 mb-6">
                <Calendar className="w-4 h-4" />
                <span>Joined {new Date(currentUser.joinDate).toLocaleDateString()}</span>
              </div>

              {currentUser.bio && (
                <p className="text-white/80 mb-6">{currentUser.bio}</p>
              )}

              <div className="flex space-x-4">
                <button
                  onClick={() => setCurrentPage('account-settings')}
                  className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all flex items-center space-x-2"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
                {!currentUser.isPremium && (
                  <button
                    onClick={() => setCurrentPage('premium')}
                    className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-yellow-700 hover:to-yellow-600 transition-all flex items-center space-x-2"
                  >
                    <Crown className="w-4 h-4" />
                    <span>Upgrade to Premium</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-slate-800 rounded-xl mb-8">
          <div className="flex space-x-1 p-1">
            {[
              { id: 'overview', label: 'Overview', icon: Eye },
              { id: 'favorites', label: 'Favorites', icon: Heart },
              { id: 'following', label: 'Following', icon: User },
              { id: 'settings', label: 'Settings', icon: Settings }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all ${
                  activeTab === id
                    ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                    : 'text-white/60 hover:text-white hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-semibold">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default UserProfilePage;