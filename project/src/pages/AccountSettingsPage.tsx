import React, { useState } from 'react';
import { User, Mail, Lock, Bell, Shield, Eye, EyeOff, Save, X, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AccountSettingsPage: React.FC = () => {
  const { currentUser, setCurrentUser, setCurrentPage } = useApp();
  const [activeSection, setActiveSection] = useState('profile');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [profileForm, setProfileForm] = useState({
    username: currentUser?.username || '',
    email: currentUser?.email || '',
    bio: currentUser?.bio || '',
    avatar: currentUser?.avatar || ''
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    newMessages: true,
    newFollowers: true,
    creatorUpdates: true,
    promotions: false
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showOnlineStatus: true,
    allowDirectMessages: true,
    showWatchHistory: false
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

  const validatePasswordForm = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return false;
    }
    if (passwordForm.newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return false;
    }
    // Add more validation rules as needed
    setPasswordError('');
    return true;
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setErrorMessage('');

      if (activeSection === 'password') {
        if (!validatePasswordForm()) {
          setIsSaving(false);
          return;
        }
        // Simulate password update API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        // Reset password form
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
      
      // Simulate API call for other sections
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update user data
      if (activeSection === 'profile') {
        setCurrentUser({
          ...currentUser,
          username: profileForm.username,
          email: profileForm.email,
          bio: profileForm.bio,
          avatar: profileForm.avatar
        });
      }
      
      setSuccessMessage('Settings saved successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage('Failed to save settings. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-white font-semibold mb-2">Profile Picture</label>
        <div className="flex items-center space-x-4">
          <img
            src={profileForm.avatar}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover border-4 border-slate-700"
          />
          <div>
            <button className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all">
              Change Photo
            </button>
            <p className="text-white/60 text-sm mt-1">JPG, PNG or GIF. Max size 5MB.</p>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Username</label>
        <input
          type="text"
          value={profileForm.username}
          onChange={(e) => setProfileForm(prev => ({ ...prev, username: e.target.value }))}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
        />
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Email Address</label>
        <input
          type="email"
          value={profileForm.email}
          onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
        />
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Bio</label>
        <textarea
          value={profileForm.bio}
          onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
          placeholder="Tell us about yourself..."
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 resize-none"
          rows={4}
        />
        <p className="text-white/60 text-sm mt-1">{profileForm.bio.length}/500 characters</p>
      </div>
    </div>
  );

  const renderPasswordSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-white font-semibold mb-2">Current Password</label>
        <div className="relative">
          <input
            type={showCurrentPassword ? 'text' : 'password'}
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 pr-12 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
            placeholder="Enter current password"
          />
          <button
            type="button"
            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">New Password</label>
        <div className="relative">
          <input
            type={showNewPassword ? 'text' : 'password'}
            value={passwordForm.newPassword}
            onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 pr-12 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
            placeholder="Enter new password"
          />
          <button
            type="button"
            onClick={() => setShowNewPassword(!showNewPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-white font-semibold mb-2">Confirm New Password</label>
        <input
          type="password"
          value={passwordForm.confirmPassword}
          onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
          placeholder="Confirm new password"
        />
      </div>

      <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/20 rounded-lg p-4">
        <h4 className="text-blue-400 font-semibold mb-2">Password Requirements</h4>
        <ul className="text-white/60 text-sm space-y-1">
          <li>• At least 8 characters long</li>
          <li>• Contains uppercase and lowercase letters</li>
          <li>• Contains at least one number</li>
          <li>• Contains at least one special character</li>
        </ul>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      {[
        { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
        { key: 'pushNotifications', label: 'Push Notifications', description: 'Receive browser push notifications' },
        { key: 'newMessages', label: 'New Messages', description: 'Notify when you receive new messages' },
        { key: 'newFollowers', label: 'New Followers', description: 'Notify when someone follows you' },
        { key: 'creatorUpdates', label: 'Creator Updates', description: 'Notify about updates from creators you follow' },
        { key: 'promotions', label: 'Promotions & Offers', description: 'Receive promotional emails and special offers' }
      ].map(({ key, label, description }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
          <div>
            <h4 className="text-white font-semibold">{label}</h4>
            <p className="text-white/60 text-sm">{description}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notificationSettings[key as keyof typeof notificationSettings]}
              onChange={(e) => setNotificationSettings(prev => ({ ...prev, [key]: e.target.checked }))}
              className="sr-only peer"
              aria-describedby={`${key}-description`}
            />
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-pink-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-pink-600 peer-checked:to-cyan-600"></div>
            <span className="sr-only">{`Toggle ${label}`}</span>
          </label>
        </div>
      ))}
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div className="p-4 bg-slate-700 rounded-lg">
        <h4 className="text-white font-semibold mb-3">Profile Visibility</h4>
        <div className="space-y-2">
          {[
            { value: 'public', label: 'Public', description: 'Anyone can view your profile' },
            { value: 'followers', label: 'Followers Only', description: 'Only your followers can view your profile' },
            { value: 'private', label: 'Private', description: 'Only you can view your profile' }
          ].map(({ value, label, description }) => (
            <label key={value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="profileVisibility"
                value={value}
                checked={privacySettings.profileVisibility === value}
                onChange={(e) => setPrivacySettings(prev => ({ ...prev, profileVisibility: e.target.value }))}
                className="text-pink-600 focus:ring-pink-500"
                title={`Set profile visibility to ${label}`}
                placeholder={label}
                id={`profileVisibility-${value}`}
              />
              <div>
                <div className="text-white font-semibold">{label}</div>
                <div className="text-white/60 text-sm">{description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {[
        { key: 'showOnlineStatus', label: 'Show Online Status', description: 'Let others see when you\'re online' },
        { key: 'allowDirectMessages', label: 'Allow Direct Messages', description: 'Allow other users to send you messages' },
        { key: 'showWatchHistory', label: 'Show Watch History', description: 'Make your watch history visible to others' }
      ].map(({ key, label, description }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
          <div>
            <h4 className="text-white font-semibold">{label}</h4>
            <p className="text-white/60 text-sm">{description}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
      
            <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-pink-600 peer-checked:to-cyan-600"></div>
          </label>
        </div>
      ))}
    </div>
  );

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'password', label: 'Password', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Account Settings</h1>
          <p className="text-white/70 text-lg">Manage your account preferences and security settings</p>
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
              {/* Success Message */}
              {successMessage && (
                <div className="mb-6 bg-green-900/20 border border-green-500/20 rounded-lg p-4 flex items-center space-x-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-semibold">{successMessage}</span>
                </div>
              )}

              {/* Section Header */}
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white">
                  {sections.find(s => s.id === activeSection)?.label} Settings
                </h2>
                <button
                  onClick={() => setCurrentPage('user-profile')}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Section Content */}
              {activeSection === 'profile' && renderProfileSettings()}
              {activeSection === 'password' && renderPasswordSettings()}
              {activeSection === 'notifications' && renderNotificationSettings()}
              {activeSection === 'privacy' && renderPrivacySettings()}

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

export default AccountSettingsPage;