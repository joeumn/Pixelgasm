import React, { useState } from 'react';
import { BarChart3, TrendingUp, Eye, Users, Clock, DollarSign, Calendar, Target } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AnalyticsPage: React.FC = () => {
  const { currentUser, setCurrentPage } = useApp();
  const [timeRange, setTimeRange] = useState('30days');
  const [activeMetric, setActiveMetric] = useState('views');

  // Mock analytics data
  const analyticsData = {
    totalViews: 85300,
    uniqueViewers: 12450,
    avgWatchTime: '12:34',
    totalEarnings: 3250.00,
    subscriberGrowth: 156,
    engagement: 8.5,
    topContent: [
      { title: 'Morning Sunrise Session', views: 12500, earnings: 245.50, rating: 4.9 },
      { title: 'Evening Relaxation', views: 9800, earnings: 189.75, rating: 4.8 },
      { title: 'Weekend Special', views: 8900, earnings: 156.25, rating: 4.7 },
      { title: 'Midnight Dreams', views: 7600, earnings: 134.80, rating: 4.6 },
      { title: 'Sunday Vibes', views: 6200, earnings: 112.30, rating: 4.8 }
    ],
    viewerDemographics: {
      ageGroups: [
        { range: '18-24', percentage: 25 },
        { range: '25-34', percentage: 45 },
        { range: '35-44', percentage: 20 },
        { range: '45+', percentage: 10 }
      ],
      topCountries: [
        { country: 'United States', percentage: 35 },
        { country: 'United Kingdom', percentage: 18 },
        { country: 'Germany', percentage: 12 },
        { country: 'France', percentage: 10 },
        { country: 'Canada', percentage: 8 }
      ]
    },
    monthlyTrends: [
      { month: 'Jan', views: 18500, earnings: 2850 },
      { month: 'Feb', views: 22100, earnings: 3200 },
      { month: 'Mar', views: 19800, earnings: 2950 },
      { month: 'Apr', views: 25600, earnings: 3650 },
      { month: 'May', views: 28900, earnings: 4100 },
      { month: 'Jun', views: 31200, earnings: 4450 }
    ]
  };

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
          <BarChart3 className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Creator Account Required</h2>
          <p className="text-white/60 mb-6">You need a creator account to access analytics.</p>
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

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-4">Analytics</h1>
            <p className="text-white/70 text-lg">Track your performance and audience insights</p>
          </div>
          <div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="7days">Last 7 days</option>
              <option value="30days">Last 30 days</option>
              <option value="90days">Last 90 days</option>
              <option value="year">This year</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-xl p-6 text-center">
            <div className="bg-blue-600 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{analyticsData.totalViews.toLocaleString()}</div>
            <div className="text-white/60 text-sm">Total Views</div>
            <div className="text-green-400 text-sm mt-1">+12% from last period</div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 text-center">
            <div className="bg-purple-600 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{analyticsData.uniqueViewers.toLocaleString()}</div>
            <div className="text-white/60 text-sm">Unique Viewers</div>
            <div className="text-green-400 text-sm mt-1">+8% from last period</div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 text-center">
            <div className="bg-cyan-600 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{analyticsData.avgWatchTime}</div>
            <div className="text-white/60 text-sm">Avg Watch Time</div>
            <div className="text-green-400 text-sm mt-1">+5% from last period</div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 text-center">
            <div className="bg-green-600 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">${analyticsData.totalEarnings.toLocaleString()}</div>
            <div className="text-white/60 text-sm">Total Earnings</div>
            <div className="text-green-400 text-sm mt-1">+15% from last period</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Main Chart */}
            <div className="bg-slate-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Performance Overview</h3>
                <div className="flex space-x-2">
                  {[
                    { id: 'views', label: 'Views', color: 'bg-blue-600' },
                    { id: 'earnings', label: 'Earnings', color: 'bg-green-600' }
                  ].map(({ id, label, color }) => (
                    <button
                      key={id}
                      onClick={() => setActiveMetric(id)}
                      className={`px-3 py-1 rounded-full text-sm font-semibold transition-all ${
                        activeMetric === id
                          ? `${color} text-white`
                          : 'bg-slate-700 text-white/70 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mock Chart */}
              <div className="h-64 bg-slate-700 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">Interactive chart would appear here</p>
                  <p className="text-white/40 text-sm">Showing {activeMetric} over time</p>
                </div>
              </div>
            </div>

            {/* Top Performing Content */}
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">Top Performing Content</h3>
              <div className="space-y-4">
                {analyticsData.topContent.map((content, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-pink-600 to-cyan-600 rounded-lg w-12 h-12 flex items-center justify-center text-white font-bold">
                        #{index + 1}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{content.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-white/60">
                          <span>{content.views.toLocaleString()} views</span>
                          <span>★ {content.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-green-400 font-bold">${content.earnings}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Audience Demographics */}
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">Audience Demographics</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-semibold mb-3">Age Groups</h4>
                  {analyticsData.viewerDemographics.ageGroups.map((group, index) => (
                    <div key={index} className="flex items-center justify-between mb-2">
                      <span className="text-white/80">{group.range}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 bg-slate-600 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-pink-500 to-cyan-500 h-2 rounded-full"
                            style={{ width: `${group.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-white/60 text-sm">{group.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-3">Top Countries</h4>
                  {analyticsData.viewerDemographics.topCountries.map((country, index) => (
                    <div key={index} className="flex items-center justify-between mb-2">
                      <span className="text-white/80">{country.country}</span>
                      <span className="text-white/60 text-sm">{country.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">Monthly Goals</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/80">Views Goal</span>
                    <span className="text-cyan-400">75% complete</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-3">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full w-3/4"></div>
                  </div>
                  <div className="text-white/60 text-sm mt-1">75K / 100K views</div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/80">Earnings Goal</span>
                    <span className="text-green-400">85% complete</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full w-5/6"></div>
                  </div>
                  <div className="text-white/60 text-sm mt-1">$3,400 / $4,000</div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/80">New Subscribers</span>
                    <span className="text-purple-400">60% complete</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-3">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full w-3/5"></div>
                  </div>
                  <div className="text-white/60 text-sm mt-1">120 / 200 subscribers</div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Engagement Rate</span>
                  <span className="text-yellow-400 font-semibold">{analyticsData.engagement}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Subscriber Growth</span>
                  <span className="text-green-400 font-semibold">+{analyticsData.subscriberGrowth}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Content Uploads</span>
                  <span className="text-blue-400 font-semibold">12 this month</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Live Streams</span>
                  <span className="text-purple-400 font-semibold">8 this month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;