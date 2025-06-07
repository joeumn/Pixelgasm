import React, { useState } from 'react';
import { Camera, DollarSign, BarChart3, Users, Upload, Settings, Crown, TrendingUp, Star, Eye, MessageCircle, Gift } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CreatorHubPage: React.FC = () => {
  const { currentUser, setCurrentPage } = useApp();
  const [activeSection, setActiveSection] = useState('dashboard');

  // Mock creator data
  const creatorStats = {
    totalEarnings: 15420.50,
    monthlyEarnings: 3250.00,
    subscribers: 1247,
    totalViews: 85300,
    avgRating: 4.8,
    contentCount: 156,
    liveViews: 2340,
    tips: 890.00
  };

  const recentContent = [
    {
      id: 1,
      title: "Morning Sunrise Session",
      uploadDate: "2024-01-20",
      views: 2340,
      likes: 189,
      earnings: 125.50,
      status: "published"
    },
    {
      id: 2,
      title: "Evening Relaxation",
      uploadDate: "2024-01-19",
      views: 1890,
      likes: 156,
      earnings: 98.75,
      status: "published"
    },
    {
      id: 3,
      title: "Weekend Special",
      uploadDate: "2024-01-18",
      views: 3560,
      likes: 289,
      earnings: 215.30,
      status: "published"
    }
  ];

  const upcomingPayouts = [
    { date: "Feb 1, 2024", amount: 1250.00, status: "pending" },
    { date: "Jan 15, 2024", amount: 890.50, status: "processing" },
    { date: "Jan 1, 2024", amount: 2100.00, status: "paid" }
  ];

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

  if (!currentUser.isCreator) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Creator Account Required</h2>
          <p className="text-white/60 mb-6">You need a creator account to access the Creator Hub.</p>
          <button
            onClick={() => setCurrentPage('upgrade-creator')}
            className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:from-purple-700 hover:to-purple-600 transition-all"
          >
            Become a Creator
          </button>
        </div>
      </div>
    );
  }

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-2">${creatorStats.totalEarnings.toLocaleString()}</div>
          <div className="text-white/60 text-sm">Total Earnings</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-2">{creatorStats.subscribers.toLocaleString()}</div>
          <div className="text-white/60 text-sm">Subscribers</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-purple-400 mb-2">{creatorStats.totalViews.toLocaleString()}</div>
          <div className="text-white/60 text-sm">Total Views</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-yellow-400 mb-2">{creatorStats.avgRating}</div>
          <div className="text-white/60 text-sm">Average Rating</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => setCurrentPage('upload-content')}
            className="bg-gradient-to-r from-pink-600 to-pink-500 text-white p-4 rounded-lg font-semibold hover:from-pink-700 hover:to-pink-600 transition-all flex items-center space-x-2"
          >
            <Upload className="w-5 h-5" />
            <span>Upload Content</span>
          </button>
          <button
            onClick={() => setCurrentPage('livestream')}
            className="bg-gradient-to-r from-red-600 to-red-500 text-white p-4 rounded-lg font-semibold hover:from-red-700 hover:to-red-600 transition-all flex items-center space-x-2"
          >
            <Camera className="w-5 h-5" />
            <span>Go Live</span>
          </button>
          <button
            onClick={() => setCurrentPage('analytics')}
            className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white p-4 rounded-lg font-semibold hover:from-cyan-700 hover:to-cyan-600 transition-all flex items-center space-x-2"
          >
            <BarChart3 className="w-5 h-5" />
            <span>View Analytics</span>
          </button>
          <button
            onClick={() => setCurrentPage('creator-settings')}
            className="bg-gradient-to-r from-purple-600 to-purple-500 text-white p-4 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-600 transition-all flex items-center space-x-2"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Recent Content */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Recent Content</h3>
        <div className="space-y-4">
          {recentContent.map((content) => (
            <div key={content.id} className="flex items-center justify-between p-4 bg-slate-600 rounded-lg">
              <div>
                <h4 className="text-white font-semibold">{content.title}</h4>
                <p className="text-white/60 text-sm">{content.uploadDate}</p>
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-center">
                  <div className="text-white font-semibold">{content.views.toLocaleString()}</div>
                  <div className="text-white/60">Views</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-semibold">{content.likes}</div>
                  <div className="text-white/60">Likes</div>
                </div>
                <div className="text-center">
                  <div className="text-green-400 font-semibold">${content.earnings}</div>
                  <div className="text-white/60">Earned</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Payouts */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Upcoming Payouts</h3>
        <div className="space-y-4">
          {upcomingPayouts.map((payout, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-slate-600 rounded-lg">
              <div>
                <div className="text-white font-semibold">{payout.date}</div>
                <div className="text-white/60 text-sm capitalize">{payout.status}</div>
              </div>
              <div className="text-green-400 font-bold text-xl">${payout.amount.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Crown className="w-8 h-8 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Creator Hub</h1>
          </div>
          <p className="text-white/70 text-lg">Manage your content, track earnings, and grow your audience</p>
        </div>

        {/* Quick Stats Banner */}
        <div className="bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-cyan-900/30 border border-pink-500/20 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-400">${creatorStats.monthlyEarnings.toLocaleString()}</div>
              <div className="text-white/60 text-sm">This Month</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{creatorStats.liveViews.toLocaleString()}</div>
              <div className="text-white/60 text-sm">Live Views</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-pink-400">{creatorStats.contentCount}</div>
              <div className="text-white/60 text-sm">Content Items</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">${creatorStats.tips.toLocaleString()}</div>
              <div className="text-white/60 text-sm">Tips Received</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-slate-800 rounded-xl p-8">
          {renderDashboard()}
        </div>
      </div>
    </div>
  );
};

export default CreatorHubPage;