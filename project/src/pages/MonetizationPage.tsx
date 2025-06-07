import React, { useState } from 'react';
import { DollarSign, TrendingUp, Calendar, CreditCard, Wallet, Gift, Users, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';

const MonetizationPage: React.FC = () => {
  const { currentUser, setCurrentPage } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock earnings data
  const earningsData = {
    totalEarnings: 15420.50,
    monthlyEarnings: 3250.00,
    weeklyEarnings: 890.50,
    dailyEarnings: 125.75,
    pendingPayouts: 1250.00,
    subscribers: 1247,
    tips: 890.00,
    privateShows: 1560.00,
    contentSales: 800.50
  };

  const revenueStreams = [
    {
      type: 'Subscriptions',
      amount: 1850.00,
      percentage: 42,
      growth: '+12%',
      icon: Users,
      color: 'text-blue-400'
    },
    {
      type: 'Tips',
      amount: 890.00,
      percentage: 28,
      growth: '+8%',
      icon: Gift,
      color: 'text-green-400'
    },
    {
      type: 'Private Shows',
      amount: 750.00,
      percentage: 18,
      growth: '+15%',
      icon: Crown,
      color: 'text-purple-400'
    },
    {
      type: 'Content Sales',
      amount: 510.00,
      percentage: 12,
      growth: '+5%',
      icon: DollarSign,
      color: 'text-yellow-400'
    }
  ];

  const transactions = [
    { id: 1, type: 'tip', from: 'User123', amount: 25.00, date: '2024-01-20', status: 'completed' },
    { id: 2, type: 'subscription', from: 'VipFan', amount: 19.99, date: '2024-01-20', status: 'completed' },
    { id: 3, type: 'private_show', from: 'RegularViewer', amount: 150.00, date: '2024-01-19', status: 'completed' },
    { id: 4, type: 'content', from: 'NewUser', amount: 9.99, date: '2024-01-19', status: 'pending' }
  ];

  const payoutHistory = [
    { date: '2024-01-15', amount: 2100.00, status: 'paid', method: 'Bank Transfer' },
    { date: '2024-01-01', amount: 1850.50, status: 'paid', method: 'PayPal' },
    { date: '2023-12-15', amount: 1950.75, status: 'paid', method: 'Bank Transfer' }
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
          <p className="text-white/60 mb-6">You need a creator account to access monetization features.</p>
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

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Earnings Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-2">${earningsData.totalEarnings.toLocaleString()}</div>
          <div className="text-white/60 text-sm">Total Earnings</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-2">${earningsData.monthlyEarnings.toLocaleString()}</div>
          <div className="text-white/60 text-sm">This Month</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-purple-400 mb-2">${earningsData.weeklyEarnings.toLocaleString()}</div>
          <div className="text-white/60 text-sm">This Week</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-orange-400 mb-2">${earningsData.pendingPayouts.toLocaleString()}</div>
          <div className="text-white/60 text-sm">Pending Payout</div>
        </div>
      </div>

      {/* Revenue Streams */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Revenue Streams</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {revenueStreams.map((stream, index) => (
            <div key={index} className="bg-slate-600 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <stream.icon className={`w-6 h-6 ${stream.color}`} />
                  <span className="text-white font-semibold">{stream.type}</span>
                </div>
                <span className="text-green-400 text-sm font-semibold">{stream.growth}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-white">${stream.amount.toLocaleString()}</span>
                <span className="text-white/60 text-sm">{stream.percentage}%</span>
              </div>
              <div className="w-full bg-slate-500 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-pink-500 to-cyan-500 h-2 rounded-full"
                  style={{ width: `${stream.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Recent Transactions</h3>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-4 bg-slate-600 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${
                  transaction.status === 'completed' ? 'bg-green-400' : 'bg-yellow-400'
                }`}></div>
                <div>
                  <div className="text-white font-semibold capitalize">
                    {transaction.type.replace('_', ' ')} from {transaction.from}
                  </div>
                  <div className="text-white/60 text-sm">{transaction.date}</div>
                </div>
              </div>
              <div className="text-green-400 font-bold">${transaction.amount.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPayouts = () => (
    <div className="space-y-8">
      {/* Payout Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-2">${earningsData.pendingPayouts.toLocaleString()}</div>
          <div className="text-white/60 text-sm">Available for Payout</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-2">15th</div>
          <div className="text-white/60 text-sm">Next Payout Date</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-purple-400 mb-2">70%</div>
          <div className="text-white/60 text-sm">Revenue Share</div>
        </div>
      </div>

      {/* Request Payout */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Request Payout</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-white font-semibold mb-2">Payout Method</label>
            <select className="w-full bg-slate-600 border border-slate-500 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500">
              <option>Bank Transfer</option>
              <option>PayPal</option>
              <option>Cryptocurrency</option>
            </select>
          </div>
          <div>
            <label className="block text-white font-semibold mb-2">Amount</label>
            <input
              type="number"
              placeholder="Enter amount"
              max={earningsData.pendingPayouts}
              className="w-full bg-slate-600 border border-slate-500 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
            />
          </div>
        </div>
        <button className="bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-600 transition-all mt-6">
          Request Payout
        </button>
      </div>

      {/* Payout History */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Payout History</h3>
        <div className="space-y-4">
          {payoutHistory.map((payout, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-slate-600 rounded-lg">
              <div>
                <div className="text-white font-semibold">{payout.date}</div>
                <div className="text-white/60 text-sm">{payout.method}</div>
              </div>
              <div className="text-right">
                <div className="text-green-400 font-bold text-lg">${payout.amount.toLocaleString()}</div>
                <div className="text-green-400 text-sm capitalize">{payout.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPricing = () => (
    <div className="space-y-8">
      {/* Pricing Settings */}
      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-6">Pricing Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-white font-semibold mb-2">Subscription Price (Monthly)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60">$</span>
              <input
                type="number"
                placeholder="19.99"
                className="w-full bg-slate-600 border border-slate-500 rounded-lg py-3 pl-8 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-white font-semibold mb-2">Private Show Rate (per minute)</label>
            <div className="relative">
              <input
                type="number"
                placeholder="60"
                className="w-full bg-slate-600 border border-slate-500 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">tokens</span>
            </div>
          </div>
          <div>
            <label className="block text-white font-semibold mb-2">Minimum Tip Amount</label>
            <div className="relative">
              <input
                type="number"
                placeholder="5"
                className="w-full bg-slate-600 border border-slate-500 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">tokens</span>
            </div>
          </div>
          <div>
            <label className="block text-white font-semibold mb-2">Custom Content Rate</label>
            <div className="relative">
              <input
                type="number"
                placeholder="150"
                className="w-full bg-slate-600 border border-slate-500 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
              />
              <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60">tokens</span>
            </div>
          </div>
        </div>
        <button className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all mt-6">
          Save Pricing
        </button>
      </div>

      {/* Revenue Share Information */}
      <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-xl p-6">
        <h3 className="text-green-400 font-bold text-xl mb-4">Revenue Share Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-white font-semibold mb-3">What You Keep</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-white/80">Subscriptions</span>
                <span className="text-green-400 font-semibold">70%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Tips & Gifts</span>
                <span className="text-green-400 font-semibold">75%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Private Shows</span>
                <span className="text-green-400 font-semibold">70%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Content Sales</span>
                <span className="text-green-400 font-semibold">70%</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Platform Services</h4>
            <ul className="text-white/80 text-sm space-y-1">
              <li>• Payment processing</li>
              <li>• Content hosting & streaming</li>
              <li>• Customer support</li>
              <li>• Marketing & promotion</li>
              <li>• Security & fraud protection</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: DollarSign },
    { id: 'payouts', label: 'Payouts', icon: Wallet },
    { id: 'pricing', label: 'Pricing', icon: CreditCard }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Monetization</h1>
          <p className="text-white/70 text-lg">Track your earnings and manage your revenue streams</p>
        </div>

        {/* Quick Stats */}
        <div className="bg-gradient-to-r from-green-900/30 via-green-800/30 to-green-700/30 border border-green-500/20 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-400">${earningsData.monthlyEarnings.toLocaleString()}</div>
              <div className="text-white/60 text-sm">This Month</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-400">{earningsData.subscribers.toLocaleString()}</div>
              <div className="text-white/60 text-sm">Subscribers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">${earningsData.tips.toLocaleString()}</div>
              <div className="text-white/60 text-sm">Tips This Month</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">70%</div>
              <div className="text-white/60 text-sm">Revenue Share</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-slate-800 rounded-xl mb-8">
          <div className="flex space-x-1 p-1">
            {tabs.map(({ id, label, icon: Icon }) => (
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
        <div className="bg-slate-800 rounded-xl p-8">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'payouts' && renderPayouts()}
          {activeTab === 'pricing' && renderPricing()}
        </div>
      </div>
    </div>
  );
};

export default MonetizationPage;