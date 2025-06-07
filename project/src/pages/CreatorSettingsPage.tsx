import React, { useState } from 'react';
import { Camera, DollarSign, BarChart3, Users, Settings, Eye, EyeOff, Save, Crown, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CreatorSettingsPage: React.FC = () => {
  const { currentUser, setCurrentPage } = useApp();
  const [activeSection, setActiveSection] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  const [creatorProfile, setCreatorProfile] = useState({
    displayName: 'Sophia Rose',
    bio: 'Creating beautiful and artistic content that tells a story. Join me for an unforgettable experience.',
    tags: ['Artistic', 'Premium', 'Interactive', 'Music'],
    coverImage: 'https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&fit=crop',
    privateShowRate: 60,
    isOnline: true
  });

  const [contentSettings, setContentSettings] = useState({
    autoPublish: true,
    watermark: true,
    qualityPreference: '1080p',
    allowDownloads: false,
    contentRating: 'adult'
  });

  const [monetizationSettings, setMonetizationSettings] = useState({
    subscriptionPrice: 19.99,
    tipMinimum: 5,
    privateShowRate: 60,
    customContentRate: 150,
    revenueShare: 70
  });

  const [privacySettings, setPrivacySettings] = useState({
    showOnlineStatus: true,
    allowPrivateMessages: true,
    requireTokensForPM: false,
    blockAnonymousViewers: false,
    geoBlocking: []
  });

  if (!currentUser || !currentUser.isCreator) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Creator Account Required</h2>
          <p className="text-white/60 mb-6">You need a creator account to access these settings.</p>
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

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
  };

  const renderCreatorProfile = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-white font-semibold mb-2">Cover Image</label>
        <div className="relative h-32 rounded-lg overflow-hidden mb-4">
          <img
            src={creatorProfile.coverImage}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
            <div className="text-center">
              <Upload className="w-8 h-8 text-white mx-auto mb-2" />
              <span className="text-white font-semibold">Upload New Cover</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Display Name</label>
        <input
          type="text"
          value={creatorProfile.displayName}
          onChange={(e) => setCreatorProfile(prev => ({ ...prev, displayName: e.target.value }))}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
        />
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Bio</label>
        <textarea
          value={creatorProfile.bio}
          onChange={(e) => setCreatorProfile(prev => ({ ...prev, bio: e.target.value }))}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white resize-none focus:outline-none focus:border-pink-500"
          rows={4}
        />
        <p className="text-white/60 text-sm mt-1">{creatorProfile.bio.length}/500 characters</p>
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Tags</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {creatorProfile.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-3 py-1 rounded-full text-sm font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
        <input
          type="text"
          placeholder="Add tags (press Enter)"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
        />
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Private Show Rate (tokens/minute)</label>
        <input
          type="number"
          value={creatorProfile.privateShowRate}
          onChange={(e) => setCreatorProfile(prev => ({ ...prev, privateShowRate: parseInt(e.target.value) }))}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
          min="10"
          max="500"
        />
        <p className="text-white/60 text-sm mt-1">Set your rate for private shows</p>
      </div>
    </div>
  );

  const renderContentSettings = () => (
    <div className="space-y-6">
      {[
        { key: 'autoPublish', label: 'Auto-Publish Content', description: 'Automatically publish uploaded content after review' },
        { key: 'watermark', label: 'Add Watermark', description: 'Add your watermark to all content' },
        { key: 'allowDownloads', label: 'Allow Downloads', description: 'Let subscribers download your content' }
      ].map(({ key, label, description }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
          <div>
            <h4 className="text-white font-semibold">{label}</h4>
            <p className="text-white/60 text-sm">{description}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={contentSettings[key as keyof typeof contentSettings]}
              onChange={(e) => setContentSettings(prev => ({ ...prev, [key]: e.target.checked }))}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-pink-600 peer-checked:to-cyan-600"></div>
          </label>
        </div>
      ))}

      <div className="p-4 bg-slate-700 rounded-lg">
        <h4 className="text-white font-semibold mb-3">Quality Preference</h4>
        <div className="space-y-2">
          {['720p', '1080p', '4K'].map((quality) => (
            <label key={quality} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="qualityPreference"
                value={quality}
                checked={contentSettings.qualityPreference === quality}
                onChange={(e) => setContentSettings(prev => ({ ...prev, qualityPreference: e.target.value }))}
                className="text-pink-600 focus:ring-pink-500"
              />
              <span className="text-white">{quality}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMonetizationSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white font-semibold mb-2">Subscription Price ($)</label>
          <input
            type="number"
            value={monetizationSettings.subscriptionPrice}
            onChange={(e) => setMonetizationSettings(prev => ({ ...prev, subscriptionPrice: parseFloat(e.target.value) }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-green-500"
            min="5"
            max="199"
            step="0.01"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Minimum Tip (tokens)</label>
          <input
            type="number"
            value={monetizationSettings.tipMinimum}
            onChange={(e) => setMonetizationSettings(prev => ({ ...prev, tipMinimum: parseInt(e.target.value) }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-green-500"
            min="1"
            max="100"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Private Show Rate (tokens/min)</label>
          <input
            type="number"
            value={monetizationSettings.privateShowRate}
            onChange={(e) => setMonetizationSettings(prev => ({ ...prev, privateShowRate: parseInt(e.target.value) }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-green-500"
            min="10"
            max="500"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Custom Content Rate (tokens)</label>
          <input
            type="number"
            value={monetizationSettings.customContentRate}
            onChange={(e) => setMonetizationSettings(prev => ({ ...prev, customContentRate: parseInt(e.target.value) }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-green-500"
            min="50"
            max="1000"
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-lg p-6">
        <h4 className="text-green-400 font-semibold mb-3">Revenue Share</h4>
        <div className="flex items-center justify-between mb-4">
          <span className="text-white">You keep:</span>
          <span className="text-green-400 font-bold text-xl">{monetizationSettings.revenueShare}%</span>
        </div>
        <div className="w-full bg-slate-600 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full"
            style={{ width: `${monetizationSettings.revenueShare}%` }}
          ></div>
        </div>
        <p className="text-white/60 text-sm mt-2">
          Platform fee: {100 - monetizationSettings.revenueShare}% • Your earnings: {monetizationSettings.revenueShare}%
        </p>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-pink-400 mb-2">$2,847</div>
          <div className="text-white/60">This Month</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-cyan-400 mb-2">1,234</div>
          <div className="text-white/60">Subscribers</div>
        </div>
        <div className="bg-slate-700 rounded-xl p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-2">45.2K</div>
          <div className="text-white/60">Total Views</div>
        </div>
      </div>

      <div className="bg-slate-700 rounded-xl p-6">
        <h4 className="text-white font-semibold mb-4">Content Performance</h4>
        <div className="space-y-4">
          {[
            { title: 'Sunset Dreams', views: '12.5K', earnings: '$245', rating: 4.8 },
            { title: 'Morning Session', views: '8.7K', earnings: '$180', rating: 4.9 },
            { title: 'Exclusive Behind Scenes', views: '15.2K', earnings: '$320', rating: 4.7 }
          ].map((content, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-slate-600 rounded-lg">
              <div>
                <h5 className="text-white font-semibold">{content.title}</h5>
                <p className="text-white/60 text-sm">{content.views} views</p>
              </div>
              <div className="text-right">
                <div className="text-green-400 font-bold">{content.earnings}</div>
                <div className="text-yellow-400 text-sm">★ {content.rating}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const sections = [
    { id: 'profile', label: 'Creator Profile', icon: Camera },
    { id: 'content', label: 'Content Settings', icon: Settings },
    { id: 'monetization', label: 'Monetization', icon: DollarSign },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Crown className="w-8 h-8 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Creator Settings</h1>
          </div>
          <p className="text-white/70 text-lg">Manage your creator profile and monetization settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-xl p-6">
              <nav className="space-y-2">
                {sections.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveSection(id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      activeSection === id
                        ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                        : 'text-white/60 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-semibold">{label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">
                {sections.find(s => s.id === activeSection)?.label}
              </h2>

              {activeSection === 'profile' && renderCreatorProfile()}
              {activeSection === 'content' && renderContentSettings()}
              {activeSection === 'monetization' && renderMonetizationSettings()}
              {activeSection === 'analytics' && renderAnalytics()}

              {/* Save Button */}
              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {isSaving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorSettingsPage;