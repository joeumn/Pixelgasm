import React, { useState } from 'react';
import { Users, Shield, Heart, Eye, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const CommunityGuidelinesPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', label: 'Overview', icon: Users },
    { id: 'content', label: 'Content Standards', icon: Eye },
    { id: 'behavior', label: 'Community Behavior', icon: Heart },
    { id: 'safety', label: 'Safety & Security', icon: Shield },
    { id: 'enforcement', label: 'Enforcement', icon: AlertTriangle }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">Our Community Values</h2>
        <p className="text-white/80 text-lg leading-relaxed mb-8">
          PIXELGASM is built on respect, consent, and safety. Our community guidelines ensure everyone can enjoy 
          our platform in a secure and welcoming environment. These guidelines apply to all users, content creators, 
          and moderators.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: Shield,
            title: 'Safety First',
            description: 'All content must be legal, consensual, and age-appropriate'
          },
          {
            icon: Heart,
            title: 'Respect Others',
            description: 'Treat all community members with dignity and respect'
          },
          {
            icon: Eye,
            title: 'Quality Content',
            description: 'Maintain high standards for all uploaded content'
          },
          {
            icon: Users,
            title: 'Inclusive Community',
            description: 'Foster a welcoming environment for all users'
          }
        ].map((value, index) => (
          <div key={index} className="bg-slate-700 rounded-xl p-6 text-center">
            <div className="bg-gradient-to-r from-pink-600 to-cyan-600 rounded-lg p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <value.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg mb-3">{value.title}</h3>
            <p className="text-white/60 text-sm">{value.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/20 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-white mb-4">Welcome to Our Community</h3>
        <p className="text-white/80 leading-relaxed">
          Whether you're here to enjoy content, create and share your own, or connect with like-minded individuals, 
          we want your experience to be positive and safe. By following these guidelines, you help us maintain 
          a platform where creativity and expression can thrive while respecting the rights and dignity of all users.
        </p>
      </div>
    </div>
  );

  const renderContentStandards = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">Content Standards</h2>
        <p className="text-white/80 text-lg leading-relaxed mb-8">
          All content on our platform must meet our quality and safety standards. Here's what we expect from creators and users.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Allowed Content */}
        <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/20 rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-400" />
            <h3 className="text-xl font-bold text-white">Allowed Content</h3>
          </div>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
              <span>Consensual adult content featuring verified performers 18+</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
              <span>Original content created by the uploader</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
              <span>High-quality photos and videos</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
              <span>Educational or artistic adult content</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
              <span>Live streaming with appropriate content warnings</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
              <span>Content with proper age verification documentation</span>
            </li>
          </ul>
        </div>

        {/* Prohibited Content */}
        <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/20 rounded-xl p-6">
          <div className="flex items-center space-x-2 mb-4">
            <XCircle className="w-6 h-6 text-red-400" />
            <h3 className="text-xl font-bold text-white">Prohibited Content</h3>
          </div>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-start space-x-2">
              <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
              <span>Content involving anyone under 18 years of age</span>
            </li>
            <li className="flex items-start space-x-2">
              <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
              <span>Non-consensual content or revenge sharing</span>
            </li>
            <li className="flex items-start space-x-2">
              <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
              <span>Violence, abuse, or harmful activities</span>
            </li>
            <li className="flex items-start space-x-2">
              <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
              <span>Illegal activities or content</span>
            </li>
            <li className="flex items-start space-x-2">
              <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
              <span>Stolen or pirated content</span>
            </li>
            <li className="flex items-start space-x-2">
              <XCircle className="w-4 h-4 text-red-400 mt-1 flex-shrink-0" />
              <span>Spam, misleading, or deceptive content</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Content Quality Standards</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-white font-semibold mb-3">Technical Requirements</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>• Minimum resolution: 720p for videos</li>
              <li>• Clear audio without distortion</li>
              <li>• Proper lighting and visibility</li>
              <li>• Stable camera work</li>
              <li>• Appropriate file formats</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Content Guidelines</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>• Accurate titles and descriptions</li>
              <li>• Appropriate tags and categories</li>
              <li>• Content warnings when necessary</li>
              <li>• Respectful thumbnails</li>
              <li>• Original, non-duplicate content</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBehaviorGuidelines = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">Community Behavior</h2>
        <p className="text-white/80 text-lg leading-relaxed mb-8">
          How we interact with each other shapes our community. These guidelines help ensure positive interactions for everyone.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Respectful Communication</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-green-400 font-semibold mb-3">✓ Encouraged Behavior</h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• Respectful and constructive feedback</li>
                <li>• Supportive comments and interactions</li>
                <li>• Appropriate use of chat features</li>
                <li>• Respecting creators' boundaries</li>
                <li>• Following chat rules during live streams</li>
                <li>• Reporting inappropriate behavior</li>
              </ul>
            </div>
            <div>
              <h4 className="text-red-400 font-semibold mb-3">✗ Prohibited Behavior</h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• Harassment, bullying, or intimidation</li>
                <li>• Hate speech or discriminatory language</li>
                <li>• Spam or repetitive messaging</li>
                <li>• Sharing personal information</li>
                <li>• Impersonation or fake accounts</li>
                <li>• Soliciting off-platform contact</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Creator-Viewer Interactions</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-white font-semibold mb-2">For Viewers</h4>
              <ul className="space-y-1 text-white/70 text-sm">
                <li>• Respect creators' time and effort</li>
                <li>• Follow tipping and payment guidelines</li>
                <li>• Don't make unreasonable demands</li>
                <li>• Respect "no" as an answer</li>
                <li>• Use appropriate language in chats</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">For Creators</h4>
              <ul className="space-y-1 text-white/70 text-sm">
                <li>• Treat all viewers with respect</li>
                <li>• Be clear about boundaries and rules</li>
                <li>• Deliver promised content and services</li>
                <li>• Respond professionally to feedback</li>
                <li>• Use moderation tools appropriately</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Financial Interactions</h3>
          <div className="space-y-3 text-white/80">
            <p>• All financial transactions must go through our platform</p>
            <p>• No soliciting payments outside the platform</p>
            <p>• Be transparent about pricing and services</p>
            <p>• Honor all paid requests and commitments</p>
            <p>• Report any payment-related issues to support</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSafetyGuidelines = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">Safety & Security</h2>
        <p className="text-white/80 text-lg leading-relaxed mb-8">
          Your safety and privacy are our top priorities. Follow these guidelines to protect yourself and others.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Personal Safety</h3>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <span>Never share personal information (real name, address, phone)</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <span>Use stage names and maintain privacy</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <span>Be cautious about location-identifying details</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <span>Report suspicious or threatening behavior</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <span>Trust your instincts and set boundaries</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Account Security</h3>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                <span>Use strong, unique passwords</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                <span>Enable two-factor authentication</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                <span>Keep login credentials private</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                <span>Log out from shared devices</span>
              </li>
              <li className="flex items-start space-x-2">
                <Shield className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                <span>Monitor account activity regularly</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-700 rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Content Protection</h3>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-start space-x-2">
                <Eye className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <span>Watermark your content to prevent theft</span>
              </li>
              <li className="flex items-start space-x-2">
                <Eye className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <span>Keep backup copies of all content</span>
              </li>
              <li className="flex items-start space-x-2">
                <Eye className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <span>Report unauthorized use immediately</span>
              </li>
              <li className="flex items-start space-x-2">
                <Eye className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <span>Understand your intellectual property rights</span>
              </li>
              <li className="flex items-start space-x-2">
                <Eye className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <span>Use platform tools to control access</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/20 rounded-xl p-6">
            <h3 className="text-red-400 font-bold text-lg mb-4">Emergency Situations</h3>
            <p className="text-white/80 mb-4">
              If you encounter immediate threats, harassment, or safety concerns:
            </p>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>• Contact local authorities if in immediate danger</li>
              <li>• Report the incident to our safety team immediately</li>
              <li>• Block and report the problematic user</li>
              <li>• Document evidence (screenshots, messages)</li>
              <li>• Seek support from trusted friends or professionals</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEnforcement = () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-6">Enforcement & Consequences</h2>
        <p className="text-white/80 text-lg leading-relaxed mb-8">
          We take violations of our community guidelines seriously. Here's how we handle enforcement and what consequences users may face.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Reporting Process</h3>
          <div className="space-y-4">
            {[
              { step: 1, title: 'Report Submitted', description: 'User reports violation through our reporting system' },
              { step: 2, title: 'Initial Review', description: 'Our safety team reviews the report within 24 hours' },
              { step: 3, title: 'Investigation', description: 'Detailed investigation of the reported content or behavior' },
              { step: 4, title: 'Decision & Action', description: 'Appropriate action taken based on our guidelines' },
              { step: 5, title: 'Follow-up', description: 'Reporter and affected parties notified of outcome' }
            ].map(({ step, title, description }) => (
              <div key={step} className="flex items-start space-x-3">
                <div className="bg-gradient-to-r from-pink-600 to-cyan-600 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {step}
                </div>
                <div>
                  <h4 className="text-white font-semibold">{title}</h4>
                  <p className="text-white/60 text-sm">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Enforcement Actions</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-yellow-500 pl-4">
              <h4 className="text-yellow-400 font-semibold">Warning</h4>
              <p className="text-white/70 text-sm">First-time minor violations receive a formal warning</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="text-orange-400 font-semibold">Content Removal</h4>
              <p className="text-white/70 text-sm">Violating content is removed from the platform</p>
            </div>
            <div className="border-l-4 border-red-500 pl-4">
              <h4 className="text-red-400 font-semibold">Temporary Suspension</h4>
              <p className="text-white/70 text-sm">Account suspended for 1-30 days depending on severity</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="text-purple-400 font-semibold">Permanent Ban</h4>
              <p className="text-white/70 text-sm">Severe or repeated violations result in permanent account termination</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Appeals Process</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-white font-semibold mb-3">How to Appeal</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>• Submit appeal within 30 days of action</li>
              <li>• Provide detailed explanation of circumstances</li>
              <li>• Include any relevant evidence or context</li>
              <li>• Wait for review team response (5-10 business days)</li>
              <li>• Accept final decision or seek external mediation</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Appeal Outcomes</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>• <span className="text-green-400">Upheld:</span> Original decision reversed</li>
              <li>• <span className="text-yellow-400">Modified:</span> Penalty reduced or changed</li>
              <li>• <span className="text-red-400">Denied:</span> Original decision stands</li>
              <li>• <span className="text-blue-400">Escalated:</span> Sent to senior review team</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/20 rounded-xl p-6">
        <h3 className="text-blue-400 font-bold text-lg mb-4">Fair Enforcement Principles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ul className="space-y-2 text-white/80 text-sm">
            <li>• Consistent application of guidelines</li>
            <li>• Proportional responses to violations</li>
            <li>• Consideration of context and intent</li>
            <li>• Transparency in decision-making</li>
          </ul>
          <ul className="space-y-2 text-white/80 text-sm">
            <li>• Right to appeal and explanation</li>
            <li>• Protection of user privacy during reviews</li>
            <li>• Regular review and update of policies</li>
            <li>• Training for moderation team</li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Users className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl font-bold text-white">Community Guidelines</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Our guidelines help create a safe, respectful, and enjoyable environment for all community members. 
            Please read and follow these guidelines to help us maintain a positive platform.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeSection === section.id
                  ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                  : 'bg-slate-800 text-white/70 hover:text-white hover:bg-slate-700'
              }`}
            >
              <section.icon className="w-5 h-5" />
              <span>{section.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {activeSection === 'overview' && renderOverview()}
          {activeSection === 'content' && renderContentStandards()}
          {activeSection === 'behavior' && renderBehaviorGuidelines()}
          {activeSection === 'safety' && renderSafetyGuidelines()}
          {activeSection === 'enforcement' && renderEnforcement()}
        </div>
      </div>
    </div>
  );
};

export default CommunityGuidelinesPage;