import React, { useState } from 'react';
import { Crown, Camera, DollarSign, Users, Star, Check, Upload, Shield, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

const UpgradeCreatorPage: React.FC = () => {
  const { currentUser, setCurrentUser, setCurrentPage } = useApp();
  const [step, setStep] = useState(1);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [formData, setFormData] = useState({
    displayName: '',
    bio: '',
    category: '',
    experience: '',
    ageVerified: false,
    termsAccepted: false,
    contentGuidelines: false
  });

  const benefits = [
    {
      icon: DollarSign,
      title: 'Earn Money',
      description: 'Monetize your content with subscriptions, tips, and private shows',
      highlight: 'Up to 70% revenue share'
    },
    {
      icon: Users,
      title: 'Build Your Audience',
      description: 'Connect with fans and build a loyal following',
      highlight: 'Advanced fan engagement tools'
    },
    {
      icon: Camera,
      title: 'Premium Features',
      description: 'Access exclusive creator tools and analytics',
      highlight: 'HD streaming & content management'
    },
    {
      icon: TrendingUp,
      title: 'Grow Your Brand',
      description: 'Professional profile customization and promotion',
      highlight: 'Featured creator opportunities'
    }
  ];

  const requirements = [
    'Must be 18+ years old with valid ID verification',
    'Agree to creator terms and content guidelines',
    'Provide tax information for payments',
    'Complete profile with bio and category selection'
  ];

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    
    // Simulate upgrade process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        isCreator: true
      });
    }
    
    setIsUpgrading(false);
    setCurrentPage('creator-settings');
  };

  const renderStep1 = () => (
    <div className="space-y-8">
      {/* Benefits */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Creator Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-slate-700 rounded-xl p-6 border border-slate-600 hover:border-pink-500/50 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-r from-pink-600 to-cyan-600 rounded-lg p-3">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-2">{benefit.title}</h4>
                  <p className="text-white/60 mb-3">{benefit.description}</p>
                  <span className="bg-gradient-to-r from-pink-600 to-cyan-600 bg-clip-text text-transparent font-semibold">
                    {benefit.highlight}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Requirements */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Requirements</h3>
        <div className="bg-slate-700 rounded-xl p-6">
          <ul className="space-y-3">
            {requirements.map((requirement, index) => (
              <li key={index} className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-white/80">{requirement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={() => setStep(2)}
          className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105"
        >
          Start Application
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Create Your Creator Profile</h3>
        <p className="text-white/60 mb-8">Tell us about yourself and what type of content you'll create</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-white font-semibold mb-2">Display Name</label>
          <input
            type="text"
            value={formData.displayName}
            onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
            placeholder="Your creator name"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
            placeholder="Tell your potential fans about yourself and what they can expect from your content..."
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 resize-none"
            rows={4}
          />
          <p className="text-white/60 text-sm mt-1">{formData.bio.length}/500 characters</p>
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Content Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
          >
            <option value="">Select a category</option>
            <option value="solo">Solo Performance</option>
            <option value="couples">Couples Content</option>
            <option value="artistic">Artistic/Creative</option>
            <option value="interactive">Interactive/Gaming</option>
            <option value="fetish">Fetish/Specialized</option>
            <option value="educational">Educational</option>
          </select>
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">Experience Level</label>
          <select
            value={formData.experience}
            onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-pink-500"
          >
            <option value="">Select experience level</option>
            <option value="beginner">Beginner (New to content creation)</option>
            <option value="intermediate">Intermediate (Some experience)</option>
            <option value="advanced">Advanced (Professional creator)</option>
          </select>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setStep(1)}
          className="bg-slate-600 hover:bg-slate-500 text-white px-6 py-3 rounded-lg font-semibold transition-all"
        >
          Back
        </button>
        <button
          onClick={() => setStep(3)}
          disabled={!formData.displayName || !formData.bio || !formData.category || !formData.experience}
          className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Verification & Agreement</h3>
        <p className="text-white/60 mb-8">Complete the final steps to become a creator</p>
      </div>

      <div className="space-y-6">
        {/* Age Verification */}
        <div className="bg-slate-700 rounded-xl p-6">
          <div className="flex items-center space-x-4 mb-4">
            <Shield className="w-8 h-8 text-blue-400" />
            <div>
              <h4 className="text-white font-semibold text-lg">Age Verification</h4>
              <p className="text-white/60">Upload a valid government-issued ID to verify you're 18+</p>
            </div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Upload ID Document</span>
          </button>
        </div>

        {/* Agreements */}
        <div className="space-y-4">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.ageVerified}
              onChange={(e) => setFormData(prev => ({ ...prev, ageVerified: e.target.checked }))}
              className="mt-1 rounded bg-slate-700 border-slate-600 text-pink-600 focus:ring-pink-500"
              aria-describedby="age-verification-help"
            />
            <span className="text-white/80" id="age-verification-help">
              I confirm that I am 18 years of age or older and have uploaded valid identification
            </span>
          </label>

          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.termsAccepted}
              onChange={(e) => setFormData(prev => ({ ...prev, termsAccepted: e.target.checked }))}
              className="mt-1 rounded bg-slate-700 border-slate-600 text-pink-600 focus:ring-pink-500"
              aria-describedby="terms-help"
            />
            <span className="text-white/80" id="terms-help">
              I agree to the{' '}
              <button
                type="button"
                onClick={() => setCurrentPage('terms-of-service')}
                className="text-pink-400 hover:text-pink-300 transition-colors underline"
              >
                Creator Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => setCurrentPage('privacy-policy')}
                className="text-pink-400 hover:text-pink-300 transition-colors underline"
              >
                Privacy Policy
              </button>
            </span>
          </label>

          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.contentGuidelines}
              onChange={(e) => setFormData(prev => ({ ...prev, contentGuidelines: e.target.checked }))}
              className="mt-1 rounded bg-slate-700 border-slate-600 text-pink-600 focus:ring-pink-500"
              aria-describedby="guidelines-help"
            />
            <span className="text-white/80" id="guidelines-help">
              I agree to follow the{' '}
              <button
                type="button"
                onClick={() => setCurrentPage('community-guidelines')}
                className="text-pink-400 hover:text-pink-300 transition-colors underline"
              >
                Community Guidelines
              </button>{' '}
              and understand that violations may result in account suspension
            </span>
          </label>
        </div>

        {/* Revenue Share Info */}
        <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-xl p-6">
          <h4 className="text-green-400 font-semibold mb-3">Your Earnings</h4>
          <div className="flex items-center justify-between mb-4">
            <span className="text-white">You keep:</span>
            <span className="text-green-400 font-bold text-2xl">70%</span>
          </div>
          <div className="w-full bg-slate-600 rounded-full h-3 mb-2">
            <div className="bg-gradient-to-r from-green-500 to-green-400 h-3 rounded-full w-[70%]"></div>
          </div>
          <p className="text-white/60 text-sm">
            Platform fee: 30% • Your earnings: 70% • No hidden fees
          </p>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setStep(2)}
          className="bg-slate-600 hover:bg-slate-500 text-white px-6 py-3 rounded-lg font-semibold transition-all"
        >
          Back
        </button>
        <button
          onClick={handleUpgrade}
          disabled={!formData.ageVerified || !formData.termsAccepted || !formData.contentGuidelines || isUpgrading}
          className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUpgrading ? (
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              <span>Creating Account...</span>
            </div>
          ) : (
            'Become a Creator'
          )}
        </button>
      </div>
    </div>
  );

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

  if (currentUser.isCreator) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">You're Already a Creator!</h2>
          <p className="text-white/60 mb-6">Manage your creator settings and content.</p>
          <button
            onClick={() => setCurrentPage('creator-settings')}
            className="bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
          >
            Go to Creator Settings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Crown className="w-12 h-12 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Become a Creator</h1>
          </div>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Join thousands of creators earning money by sharing their content with fans around the world
          </p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-4 mb-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step >= stepNumber
                      ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                      : 'bg-slate-700 text-white/60'
                  }`}
                >
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div
                    className={`w-20 h-1 mx-2 transition-all ${
                      step > stepNumber ? 'bg-gradient-to-r from-pink-600 to-cyan-600' : 'bg-slate-700'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-white/60">
            <span>Benefits</span>
            <span>Profile</span>
            <span>Verification</span>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800 rounded-2xl p-8">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradeCreatorPage;