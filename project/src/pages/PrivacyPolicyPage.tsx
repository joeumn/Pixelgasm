import React from 'react';
import { Shield, Eye, Lock, Database, Globe, Mail } from 'lucide-react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="w-12 h-12 text-green-400" />
            <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </p>
          <p className="text-white/50 text-sm mt-4">Last updated: January 20, 2024</p>
        </div>

        {/* Quick Overview */}
        <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/20 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Privacy at a Glance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Encrypted Data</h3>
              <p className="text-white/60 text-sm">All personal information is encrypted and securely stored</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">No Third-Party Sharing</h3>
              <p className="text-white/60 text-sm">We never sell or share your data without consent</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">You Control Your Data</h3>
              <p className="text-white/60 text-sm">Access, modify, or delete your data anytime</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800 rounded-2xl p-8 space-y-8">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Information We Collect</h2>
              <div className="space-y-4 text-white/80">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside space-y-2 text-white/70">
                    <li>Account information (username, email, date of birth)</li>
                    <li>Profile information (bio, preferences, profile pictures)</li>
                    <li>Payment information (processed securely through third-party providers)</li>
                    <li>Identity verification documents (for age verification purposes)</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Usage Information</h3>
                  <ul className="list-disc list-inside space-y-2 text-white/70">
                    <li>Content viewing history and preferences</li>
                    <li>Chat messages and interactions</li>
                    <li>Device information and browser data</li>
                    <li>IP address and location data</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Your Information</h2>
              <div className="space-y-4 text-white/80">
                <p>We use your information to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Provide and improve our services</li>
                  <li>Process payments and transactions</li>
                  <li>Verify your age and identity</li>
                  <li>Personalize your experience</li>
                  <li>Communicate with you about our services</li>
                  <li>Ensure safety and prevent fraud</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Information Sharing</h2>
              <div className="space-y-4 text-white/80">
                <p>We do not sell your personal information. We may share information in these limited circumstances:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>With your explicit consent</li>
                  <li>With service providers who help us operate our platform</li>
                  <li>When required by law or legal process</li>
                  <li>To protect our rights or the safety of users</li>
                  <li>In connection with a business transfer or merger</li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Data Security</h2>
              <div className="space-y-4 text-white/80">
                <p>We implement industry-standard security measures including:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>AES-256 encryption for stored data</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>Multi-factor authentication options</li>
                  <li>Secure data centers with physical access controls</li>
                  <li>Employee background checks and training</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Your Rights and Choices</h2>
              <div className="space-y-4 text-white/80">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Access and review your personal information</li>
                  <li>Correct or update your information</li>
                  <li>Delete your account and personal data</li>
                  <li>Export your data in a portable format</li>
                  <li>Opt out of certain communications</li>
                  <li>Request information about data processing</li>
                </ul>
              </div>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Cookies and Tracking</h2>
              <div className="space-y-4 text-white/80">
                <p>We use cookies and similar technologies to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Remember your preferences and settings</li>
                  <li>Analyze site performance and usage</li>
                  <li>Provide personalized content</li>
                  <li>Ensure security and prevent fraud</li>
                </ul>
                <p className="text-white/70">You can control cookie settings through your browser preferences.</p>
              </div>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. International Data Transfers</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  Your information may be transferred to and processed in countries other than your own. 
                  We ensure appropriate safeguards are in place to protect your data in accordance with 
                  this privacy policy and applicable laws.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Data Retention</h2>
              <div className="space-y-4 text-white/80">
                <p>We retain your information for as long as necessary to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Provide our services to you</li>
                  <li>Comply with legal obligations</li>
                  <li>Resolve disputes and enforce agreements</li>
                  <li>Maintain security and prevent fraud</li>
                </ul>
                <p className="text-white/70">
                  When you delete your account, we will delete your personal information within 30 days, 
                  except where we are required to retain it for legal purposes.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Children's Privacy</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  Our service is intended for users 18 years and older. We do not knowingly collect 
                  personal information from children under 18. If we become aware that we have collected 
                  personal information from a child under 18, we will delete it immediately.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Updates to This Policy</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  We may update this privacy policy from time to time. We will notify you of significant 
                  changes by email or through our platform. Your continued use of our services after 
                  such modifications constitutes acceptance of the updated policy.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-slate-700 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Contact Us About Privacy</h2>
              <div className="space-y-4 text-white/80">
                <p>If you have questions about this privacy policy or your personal information, contact us:</p>
                <div className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <span>privacy@pixelgasm.com</span>
                </div>
                <p className="text-white/60 text-sm">
                  We will respond to your inquiry within 30 days.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;