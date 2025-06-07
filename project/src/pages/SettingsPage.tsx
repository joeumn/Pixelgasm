import React, { useState } from 'react';
import { Settings, User, Bell, Shield, Eye, Palette, Globe, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';

const SettingsPage: React.FC = () => {
  const { currentUser, setCurrentPage } = useApp();
  const [activeSection, setActiveSection] = useState('general');

  const [settings, setSettings] = useState({
    // General Settings
    language: 'en',
    timezone: 'UTC-8',
    dateFormat: 'MM/DD/YYYY',
    
    // Display Settings
    theme: 'dark',
    autoplay: true,
    quality: 'auto',
    subtitles: false,
    
    // Notification Settings
    emailNotifications: true,
    pushNotifications: true,
    newContent: true,
    liveStreams: true,
    messages: true,
    
    // Privacy Settings
    profileVisibility: 'public',
    onlineStatus: true,
    watchHistory: false,
    allowMessages: true,
    
    // Content Settings
    contentFilter: 'off',
    autoDownload: false,
    downloadQuality: '1080p',
    streamingQuality: 'auto'
  });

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

  const handleSettingChange = (section: string, key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white font-semibold mb-2">Language</label>
          <select
            value={settings.language}
            onChange={(e) => handleSettingChange('general', 'language', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="ja">日本語</option>
          </select>
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Timezone</label>
          <select
            value={settings.timezone}
            onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
          >
            <option value="UTC-8">Pacific Time (UTC-8)</option>
            <option value="UTC-5">Eastern Time (UTC-5)</option>
            <option value="UTC+0">Greenwich Mean Time (UTC+0)</option>
            <option value="UTC+1">Central European Time (UTC+1)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Date Format</label>
        <select
          value={settings.dateFormat}
          onChange={(e) => handleSettingChange('general', 'dateFormat', e.target.value)}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
        >
          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
        </select>
      </div>
    </div>
  );

  const renderDisplaySettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-white font-semibold mb-2">Theme</label>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: 'dark', label: 'Dark Theme', description: 'Easy on the eyes' },
            { value: 'light', label: 'Light Theme', description: 'Classic bright interface' }
          ].map(({ value, label, description }) => (
            <div
              key={value}
              onClick={() => handleSettingChange('display', 'theme', value)}
              className={`cursor-pointer p-4 rounded-lg border-2 transition-all ${
                settings.theme === value
                  ? 'border-pink-500 bg-pink-500/10'
                  : 'border-slate-600 bg-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="text-white font-semibold">{label}</div>
              <div className="text-white/60 text-sm">{description}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white font-semibold mb-2">Video Quality</label>
          <select
            value={settings.quality}
            onChange={(e) => handleSettingChange('display', 'quality', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
          >
            <option value="auto">Auto (Recommended)</option>
            <option value="4k">4K Ultra HD</option>
            <option value="1080p">1080p Full HD</option>
            <option value="720p">720p HD</option>
            <option value="480p">480p</option>
          </select>
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Streaming Quality</label>
          <select
            value={settings.streamingQuality}
            onChange={(e) => handleSettingChange('display', 'streamingQuality', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
          >
            <option value="auto">Auto</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low (Data Saver)</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {[
          { key: 'autoplay', label: 'Autoplay Videos', description: 'Automatically play next video in playlist' },
          { key: 'subtitles', label: 'Show Subtitles', description: 'Display subtitles when available' }
        ].map(({ key, label, description }) => (
          <div key={key} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
            <div>
              <h4 className="text-white font-semibold">{label}</h4>
              <p className="text-white/60 text-sm">{description}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings[key as keyof typeof settings] as boolean}
                onChange={(e) => handleSettingChange('display', key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-pink-600 peer-checked:to-cyan-600"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      {[
        { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
        { key: 'pushNotifications', label: 'Push Notifications', description: 'Browser push notifications' },
        { key: 'newContent', label: 'New Content', description: 'Notify when creators you follow upload new content' },
        { key: 'liveStreams', label: 'Live Streams', description: 'Notify when followed creators go live' },
        { key: 'messages', label: 'Messages', description: 'Notify when you receive new messages' }
      ].map(({ key, label, description }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
          <div>
            <h4 className="text-white font-semibold">{label}</h4>
            <p className="text-white/60 text-sm">{description}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings[key as keyof typeof settings] as boolean}
              onChange={(e) => handleSettingChange('notifications', key, e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-pink-600 peer-checked:to-cyan-600"></div>
          </label>
        </div>
      ))}
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-white font-semibold mb-2">Profile Visibility</label>
        <select
          value={settings.profileVisibility}
          onChange={(e) => handleSettingChange('privacy', 'profileVisibility', e.target.value)}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
        >
          <option value="public">Public</option>
          <option value="followers">Followers Only</option>
          <option value="private">Private</option>
        </select>
      </div>

      <div className="space-y-4">
        {[
          { key: 'onlineStatus', label: 'Show Online Status', description: 'Let others see when you\'re online' },
          { key: 'watchHistory', label: 'Public Watch History', description: 'Make your watch history visible to others' },
          { key: 'allowMessages', label: 'Allow Direct Messages', description: 'Allow other users to send you messages' }
        ].map(({ key, label, description }) => (
          <div key={key} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
            <div>
              <h4 className="text-white font-semibold">{label}</h4>
              <p className="text-white/60 text-sm">{description}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings[key as keyof typeof settings] as boolean}
                onChange={(e) => handleSettingChange('privacy', key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-pink-600 peer-checked:to-cyan-600"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const sections = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'display', label: 'Display & Playback', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Settings</h1>
          <p className="text-white/70 text-lg">Customize your PIXELGASM experience</p>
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

              {/* Quick Actions */}
              <div className="mt-8 pt-6 border-t border-slate-700">
                <h3 className="text-white font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setCurrentPage('account-settings')}
                    className="w-full text-left p-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors flex items-center space-x-2"
                  >
                    <User className="w-4 h-4 text-white/60" />
                    <span className="text-white text-sm">Account Settings</span>
                  </button>
                  <button
                    onClick={() => setCurrentPage('privacy-policy')}
                    className="w-full text-left p-3 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors flex items-center space-x-2"
                  >
                    <Shield className="w-4 h-4 text-white/60" />
                    <span className="text-white text-sm">Privacy Policy</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-8">
                {sections.find(s => s.id === activeSection)?.label} Settings
              </h2>

              {activeSection === 'general' && renderGeneralSettings()}
              {activeSection === 'display' && renderDisplaySettings()}
              {activeSection === 'notifications' && renderNotificationSettings()}
              {activeSection === 'privacy' && renderPrivacySettings()}

              {/* Save Button */}
              <div className="mt-8 flex justify-end">
                <button className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-all">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;