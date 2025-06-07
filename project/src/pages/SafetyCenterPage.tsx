import React, { useState } from 'react';
import { Shield, AlertTriangle, Eye, Lock, UserX, MessageCircle, FileText, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

const SafetyCenterPage: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [activeSection, setActiveSection] = useState('overview');

  const safetyFeatures = [
    {
      icon: Shield,
      title: 'Identity Verification',
      description: 'All creators undergo strict age and identity verification',
      details: 'We require government-issued ID verification for all content creators to ensure they meet our age requirements and community standards.'
    },
    {
      icon: Lock,
      title: 'Data Protection',
      description: 'Your personal information is encrypted and secure',
      details: 'We use industry-standard encryption to protect your personal data and never share your information with third parties without consent.'
    },
    {
      icon: Eye,
      title: 'Content Monitoring',
      description: '24/7 automated and human content moderation',
      details: 'Our team of moderators and AI systems work around the clock to ensure all content meets our community guidelines.'
    },
    {
      icon: UserX,
      title: 'User Controls',
      description: 'Block, report, and control your experience',
      details: 'Easy-to-use tools to block users, report inappropriate content, and customize your privacy settings.'
    }
  ];

  const safetyTips = [
    {
      title: 'Protect Your Personal Information',
      tips: [
        'Never share your real name, address, or phone number in public',
        'Use a stage name or pseudonym for your creator profile',
        'Be cautious about sharing location-specific details',
        'Keep financial information private and secure'
      ]
    },
    {
      title: 'Recognize and Avoid Scams',
      tips: [
        'Never send money or gifts to other users',
        'Be suspicious of users asking for personal information',
        'Report any requests for off-platform communication',
        'Watch out for fake payment confirmations or receipts'
      ]
    },
    {
      title: 'Safe Content Creation',
      tips: [
        'Always verify you\'re 18+ and follow all local laws',
        'Never include identifying information in your content',
        'Use watermarks to protect your intellectual property',
        'Keep backup copies of all your content'
      ]
    },
    {
      title: 'Healthy Boundaries',
      tips: [
        'Set clear limits on what content you will and won\'t create',
        'Take regular breaks from the platform',
        'Don\'t feel pressured to fulfill unreasonable requests',
        'Seek support if you experience harassment or abuse'
      ]
    }
  ];

  const reportingSteps = [
    {
      step: 1,
      title: 'Identify the Issue',
      description: 'Determine what type of violation you\'re reporting (harassment, inappropriate content, etc.)'
    },
    {
      step: 2,
      title: 'Gather Evidence',
      description: 'Take screenshots or note specific details about the incident'
    },
    {
      step: 3,
      title: 'Submit Report',
      description: 'Use our reporting tools or contact support with detailed information'
    },
    {
      step: 4,
      title: 'Follow Up',
      description: 'We\'ll investigate and take appropriate action within 24-48 hours'
    }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">Your Safety is Our Priority</h2>
        <p className="text-white/80 text-lg leading-relaxed mb-8">
          We're committed to creating a safe, secure, and respectful environment for all users. 
          Our comprehensive safety measures, community guidelines, and user tools work together 
          to protect your privacy and ensure a positive experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {safetyFeatures.map((feature, index) => (
          <div key={index} className="bg-slate-700 rounded-xl p-6 border border-slate-600">
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-r from-pink-600 to-cyan-600 rounded-lg p-3">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-white/60 mb-3">{feature.description}</p>
                <p className="text-white/80 text-sm">{feature.details}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/20 rounded-xl p-6">
        <div className="flex items-start space-x-4">
          <AlertTriangle className="w-6 h-6 text-red-400 mt-1 flex-shrink-0" />
          <div>
            <h3 className="text-red-400 font-bold text-lg mb-2">Report Safety Concerns Immediately</h3>
            <p className="text-white/80 mb-4">
              If you encounter harassment, threats, or any safety concerns, please report them immediately. 
              Our team takes all reports seriously and responds quickly to protect our community.
            </p>
            <button
              onClick={() => setCurrentPage('report-content')}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-all"
            >
              Report an Issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSafetyTips = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-4">Safety Tips & Best Practices</h2>
        <p className="text-white/70 text-lg">
          Follow these guidelines to protect yourself and have a safe experience on our platform.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {safetyTips.map((section, index) => (
          <div key={index} className="bg-slate-700 rounded-xl p-6">
            <h3 className="text-white font-bold text-xl mb-4">{section.title}</h3>
            <ul className="space-y-3">
              {section.tips.map((tip, tipIndex) => (
                <li key={tipIndex} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-white/80">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const renderReporting = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-4">How to Report Issues</h2>
        <p className="text-white/70 text-lg">
          If you encounter inappropriate content, harassment, or safety concerns, here's how to report them effectively.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportingSteps.map((step, index) => (
          <div key={index} className="text-center">
            <div className="bg-gradient-to-r from-pink-600 to-cyan-600 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-white font-bold">
              {step.step}
            </div>
            <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
            <p className="text-white/60 text-sm">{step.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-700 rounded-xl p-8">
        <h3 className="text-white font-bold text-xl mb-6">Common Reporting Categories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            'Harassment or bullying',
            'Inappropriate content',
            'Spam or fake accounts',
            'Copyright infringement',
            'Privacy violations',
            'Threats or violence',
            'Underage content',
            'Impersonation',
            'Scams or fraud'
          ].map((category, index) => (
            <div key={index} className="bg-slate-600 rounded-lg p-4 text-center">
              <span className="text-white font-semibold">{category}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={() => setCurrentPage('report-content')}
          className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full font-bold text-lg transition-all"
        >
          Submit a Report
        </button>
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-4">Safety Resources</h2>
        <p className="text-white/70 text-lg">
          Additional resources and support for your safety and wellbeing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-700 rounded-xl p-6">
          <h3 className="text-white font-bold text-xl mb-4">Platform Resources</h3>
          <div className="space-y-4">
            <button
              onClick={() => setCurrentPage('community-guidelines')}
              className="w-full text-left p-4 bg-slate-600 rounded-lg hover:bg-slate-500 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-pink-400" />
                <span className="text-white">Community Guidelines</span>
              </div>
              <ExternalLink className="w-4 h-4 text-white/60" />
            </button>

            <button
              onClick={() => setCurrentPage('privacy-policy')}
              className="w-full text-left p-4 bg-slate-600 rounded-lg hover:bg-slate-500 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <Lock className="w-5 h-5 text-cyan-400" />
                <span className="text-white">Privacy Policy</span>
              </div>
              <ExternalLink className="w-4 h-4 text-white/60" />
            </button>

            <button
              onClick={() => setCurrentPage('terms-of-service')}
              className="w-full text-left p-4 bg-slate-600 rounded-lg hover:bg-slate-500 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-purple-400" />
                <span className="text-white">Terms of Service</span>
              </div>
              <ExternalLink className="w-4 h-4 text-white/60" />
            </button>
          </div>
        </div>

        <div className="bg-slate-700 rounded-xl p-6">
          <h3 className="text-white font-bold text-xl mb-4">External Support</h3>
          <div className="space-y-4">
            <div className="p-4 bg-slate-600 rounded-lg">
              <h4 className="text-white font-semibold mb-2">National Sexual Assault Hotline</h4>
              <p className="text-white/60 text-sm mb-2">24/7 confidential support</p>
              <p className="text-pink-400 font-semibold">1-800-656-4673</p>
            </div>

            <div className="p-4 bg-slate-600 rounded-lg">
              <h4 className="text-white font-semibold mb-2">Crisis Text Line</h4>
              <p className="text-white/60 text-sm mb-2">Free 24/7 crisis support via text</p>
              <p className="text-cyan-400 font-semibold">Text HOME to 741741</p>
            </div>

            <div className="p-4 bg-slate-600 rounded-lg">
              <h4 className="text-white font-semibold mb-2">National Domestic Violence Hotline</h4>
              <p className="text-white/60 text-sm mb-2">24/7 confidential support</p>
              <p className="text-purple-400 font-semibold">1-800-799-7233</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-xl p-6">
        <h3 className="text-green-400 font-bold text-xl mb-4">Mental Health Resources</h3>
        <p className="text-white/80 mb-4">
          Your mental health and wellbeing are important. If you're struggling with mental health issues, 
          please reach out to these professional resources:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-white font-semibold">National Suicide Prevention Lifeline</h4>
            <p className="text-green-400 font-semibold">988</p>
          </div>
          <div>
            <h4 className="text-white font-semibold">SAMHSA National Helpline</h4>
            <p className="text-green-400 font-semibold">1-800-662-4357</p>
          </div>
        </div>
      </div>
    </div>
  );

  const sections = [
    { id: 'overview', label: 'Safety Overview', icon: Shield },
    { id: 'tips', label: 'Safety Tips', icon: Eye },
    { id: 'reporting', label: 'Reporting', icon: AlertTriangle },
    { id: 'resources', label: 'Resources', icon: MessageCircle }
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="w-12 h-12 text-green-400" />
            <h1 className="text-4xl font-bold text-white">Safety Center</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Your safety and security are our top priorities. Learn about our safety features, 
            best practices, and resources to help you stay safe on our platform.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-pink-500 ${
                activeSection === section.id
                  ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                  : 'bg-slate-800 text-white/70 hover:text-white hover:bg-slate-700'
              }`}
              aria-pressed={activeSection === section.id}
            >
              <section.icon className="w-5 h-5" aria-hidden="true" />
              <span>{section.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {activeSection === 'overview' && renderOverview()}
          {activeSection === 'tips' && renderSafetyTips()}
          {activeSection === 'reporting' && renderReporting()}
          {activeSection === 'resources' && renderResources()}
        </div>
      </div>
    </div>
  );
};

export default SafetyCenterPage;