import React, { useState } from 'react';
import { Cookie, Settings, Shield, Eye, ToggleLeft, ToggleRight } from 'lucide-react';

const CookiePolicyPage: React.FC = () => {
  const [cookieSettings, setCookieSettings] = useState({
    essential: true,
    analytics: true,
    marketing: false,
    preferences: true
  });

  const handleToggle = (type: keyof typeof cookieSettings) => {
    if (type === 'essential') return; // Essential cookies cannot be disabled
    setCookieSettings(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const saveCookieSettings = () => {
    // Save cookie preferences
    console.log('Cookie settings saved:', cookieSettings);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Cookie className="w-12 h-12 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Cookie Policy</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Learn about how we use cookies and similar technologies to enhance your experience on our platform.
          </p>
          <p className="text-white/50 text-sm mt-4">Last updated: January 20, 2024</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Cookie Settings Panel */}
          <div className="bg-slate-800 rounded-2xl p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Cookie Preferences</h2>
              <button
                onClick={saveCookieSettings}
                className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-white px-6 py-2 rounded-lg font-semibold transition-all"
              >
                Save Preferences
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  key: 'essential' as const,
                  title: 'Essential Cookies',
                  description: 'Required for the website to function properly. Cannot be disabled.',
                  icon: Shield,
                  required: true
                },
                {
                  key: 'analytics' as const,
                  title: 'Analytics Cookies',
                  description: 'Help us understand how visitors interact with our website.',
                  icon: Eye,
                  required: false
                },
                {
                  key: 'marketing' as const,
                  title: 'Marketing Cookies',
                  description: 'Used to track visitors across websites for advertising purposes.',
                  icon: Cookie,
                  required: false
                },
                {
                  key: 'preferences' as const,
                  title: 'Preference Cookies',
                  description: 'Remember your settings and preferences for a better experience.',
                  icon: Settings,
                  required: false
                }
              ].map(({ key, title, description, icon: Icon, required }) => (
                <div key={key} className="bg-slate-700 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="bg-yellow-600 rounded-lg p-2">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-white font-semibold">{title}</h3>
                    </div>
                    <button
                      onClick={() => handleToggle(key)}
                      disabled={required}
                      className={`transition-colors ${required ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                    >
                      {cookieSettings[key] ? (
                        <ToggleRight className="w-8 h-8 text-green-400" />
                      ) : (
                        <ToggleLeft className="w-8 h-8 text-slate-400" />
                      )}
                    </button>
                  </div>
                  <p className="text-white/60 text-sm">{description}</p>
                  {required && (
                    <p className="text-yellow-400 text-xs mt-2">Required - Cannot be disabled</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-slate-800 rounded-2xl p-8 space-y-8">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">What Are Cookies?</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  Cookies are small text files that are stored on your device (computer, tablet, or mobile) 
                  when you visit our website. They help us provide you with a better experience by remembering 
                  your preferences and enabling certain functionality.
                </p>
                <p>
                  We use both session cookies (which expire when you close your browser) and persistent cookies 
                  (which remain on your device for a set period or until you delete them).
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Types of Cookies We Use</h2>
              
              <div className="space-y-6">
                <div className="bg-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Essential Cookies</h3>
                  <p className="text-white/80 mb-3">
                    These cookies are necessary for the website to function and cannot be switched off. 
                    They are usually only set in response to actions made by you which amount to a request for services.
                  </p>
                  <div className="text-white/70 text-sm">
                    <p><strong>Examples:</strong></p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Login session management</li>
                      <li>Security and authentication</li>
                      <li>Shopping cart functionality</li>
                      <li>Form submission data</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Analytics Cookies</h3>
                  <p className="text-white/80 mb-3">
                    These cookies help us understand how visitors interact with our website by collecting 
                    and reporting information anonymously.
                  </p>
                  <div className="text-white/70 text-sm">
                    <p><strong>Examples:</strong></p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Page views and user journeys</li>
                      <li>Time spent on pages</li>
                      <li>Popular content identification</li>
                      <li>Error tracking and debugging</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Marketing Cookies</h3>
                  <p className="text-white/80 mb-3">
                    These cookies track your browsing habits to enable us to show advertising which is 
                    more relevant to you and your interests.
                  </p>
                  <div className="text-white/70 text-sm">
                    <p><strong>Examples:</strong></p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Targeted advertising</li>
                      <li>Social media integration</li>
                      <li>Retargeting campaigns</li>
                      <li>Conversion tracking</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Preference Cookies</h3>
                  <p className="text-white/80 mb-3">
                    These cookies remember your settings and preferences to provide you with a more 
                    personalized experience.
                  </p>
                  <div className="text-white/70 text-sm">
                    <p><strong>Examples:</strong></p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Language preferences</li>
                      <li>Theme and display settings</li>
                      <li>Content filtering options</li>
                      <li>Accessibility settings</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Third-Party Cookies</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  We may also use third-party cookies from trusted partners to enhance your experience. 
                  These include:
                </p>
                <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
                  <li><strong>Google Analytics:</strong> For website analytics and performance tracking</li>
                  <li><strong>Payment Processors:</strong> For secure payment processing</li>
                  <li><strong>Social Media Platforms:</strong> For social sharing and login functionality</li>
                  <li><strong>Content Delivery Networks:</strong> For improved website performance</li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Managing Your Cookie Preferences</h2>
              <div className="space-y-4 text-white/80">
                <p>You have several options to manage cookies:</p>
                
                <div className="bg-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Browser Settings</h3>
                  <p className="text-white/80 mb-3">
                    Most browsers allow you to control cookies through their settings. You can:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-white/70">
                    <li>Block all cookies</li>
                    <li>Block third-party cookies only</li>
                    <li>Delete existing cookies</li>
                    <li>Set cookie expiration preferences</li>
                  </ul>
                </div>

                <div className="bg-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Our Cookie Settings</h3>
                  <p className="text-white/80 mb-3">
                    Use our cookie preference panel above to control which types of cookies we use on our website.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Cookie Retention</h2>
              <div className="space-y-4 text-white/80">
                <p>Different types of cookies are retained for different periods:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Session Cookies</h4>
                    <p className="text-white/70 text-sm">Deleted when you close your browser</p>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Persistent Cookies</h4>
                    <p className="text-white/70 text-sm">Retained for 30 days to 2 years depending on purpose</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Impact of Disabling Cookies</h2>
              <div className="bg-gradient-to-r from-orange-900/20 to-orange-800/20 border border-orange-500/20 rounded-xl p-6">
                <p className="text-white/80 mb-4">
                  Disabling certain cookies may impact your experience on our website:
                </p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>You may need to re-enter information on each visit</li>
                  <li>Some features may not work properly</li>
                  <li>Personalized content may not be available</li>
                  <li>Site performance may be reduced</li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Updates to This Policy</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in our practices 
                  or for other operational, legal, or regulatory reasons. We will notify you of any 
                  material changes by posting the updated policy on our website.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-slate-700 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Questions About Cookies?</h2>
              <div className="space-y-4 text-white/80">
                <p>If you have any questions about our use of cookies, please contact us:</p>
                <div className="flex items-center space-x-2">
                  <Cookie className="w-5 h-5 text-yellow-400" />
                  <span>cookies@pixelgasm.com</span>
                </div>
                <p className="text-white/60 text-sm">
                  We'll be happy to explain our cookie practices and help you with your preferences.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicyPage;