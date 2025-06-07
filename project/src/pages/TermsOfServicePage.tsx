import React from 'react';
import { FileText, AlertTriangle, Shield, Crown, Scale } from 'lucide-react';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FileText className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl font-bold text-white">Terms of Service</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Please read these terms carefully before using our platform. By using PIXELGASM, you agree to these terms and conditions.
          </p>
          <p className="text-white/50 text-sm mt-4">Last updated: January 20, 2024</p>
        </div>

        {/* Important Notice */}
        <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/20 rounded-2xl p-8 mb-12">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="w-8 h-8 text-red-400 mt-1 flex-shrink-0" />
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Important Notice</h2>
              <div className="space-y-3 text-white/80">
                <p>• You must be 18 years or older to use this platform</p>
                <p>• This platform contains adult content and is intended for mature audiences only</p>
                <p>• By using our services, you confirm you meet the legal age requirements in your jurisdiction</p>
                <p>• You agree to use our platform responsibly and in accordance with all applicable laws</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800 rounded-2xl p-8 space-y-8">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  By accessing or using PIXELGASM ("the Platform"), you agree to be bound by these Terms of Service 
                  ("Terms"). If you do not agree to these Terms, you may not use our Platform.
                </p>
                <p>
                  These Terms constitute a legally binding agreement between you and PIXELGASM. 
                  We may update these Terms from time to time, and your continued use of the Platform 
                  constitutes acceptance of any changes.
                </p>
              </div>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Eligibility and Age Requirements</h2>
              <div className="space-y-4 text-white/80">
                <p>To use our Platform, you must:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Be at least 18 years old or the age of majority in your jurisdiction</li>
                  <li>Have the legal capacity to enter into this agreement</li>
                  <li>Not be prohibited from using our services under applicable laws</li>
                  <li>Provide accurate and truthful information during registration</li>
                  <li>Maintain the security of your account credentials</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Account Registration and Security</h2>
              <div className="space-y-4 text-white/80">
                <p>When creating an account, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and update your information as necessary</li>
                  <li>Keep your login credentials secure and confidential</li>
                  <li>Notify us immediately of any unauthorized account use</li>
                  <li>Accept responsibility for all activities under your account</li>
                </ul>
                <p className="text-white/70">
                  We reserve the right to suspend or terminate accounts that violate these Terms or 
                  engage in fraudulent or harmful activities.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Acceptable Use Policy</h2>
              <div className="space-y-4 text-white/80">
                <p>You agree NOT to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Upload, share, or distribute illegal, harmful, or offensive content</li>
                  <li>Violate any laws or regulations in your jurisdiction</li>
                  <li>Harass, threaten, or intimidate other users</li>
                  <li>Impersonate others or create fake accounts</li>
                  <li>Attempt to hack, breach, or compromise our security</li>
                  <li>Use automated systems to access our Platform</li>
                  <li>Share content involving minors or non-consensual material</li>
                  <li>Engage in spam, fraud, or other deceptive practices</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Content and Intellectual Property</h2>
              <div className="space-y-4 text-white/80">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Your Content</h3>
                  <ul className="list-disc list-inside space-y-2 text-white/70">
                    <li>You retain ownership of content you upload</li>
                    <li>You grant us a license to display and distribute your content</li>
                    <li>You warrant that you have all necessary rights to your content</li>
                    <li>You are responsible for ensuring your content complies with all laws</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Our Platform</h3>
                  <ul className="list-disc list-inside space-y-2 text-white/70">
                    <li>Our Platform and technology are protected by intellectual property laws</li>
                    <li>You may not copy, modify, or reverse engineer our Platform</li>
                    <li>Our trademarks and branding are our exclusive property</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Creator Terms</h2>
              <div className="space-y-4 text-white/80">
                <p>If you are a content creator, you additionally agree to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Verify your age and identity with valid documentation</li>
                  <li>Comply with all applicable tax obligations</li>
                  <li>Create only legal, consensual content</li>
                  <li>Respect intellectual property rights</li>
                  <li>Maintain professional conduct with viewers</li>
                  <li>Accept our revenue sharing terms (70% creator, 30% platform)</li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Payments and Tokens</h2>
              <div className="space-y-4 text-white/80">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Token System</h3>
                  <ul className="list-disc list-inside space-y-2 text-white/70">
                    <li>Tokens are virtual currency used on our Platform</li>
                    <li>Token purchases are final and non-refundable</li>
                    <li>Tokens have no cash value and cannot be exchanged for money</li>
                    <li>We reserve the right to adjust token values and pricing</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Creator Payments</h3>
                  <ul className="list-disc list-inside space-y-2 text-white/70">
                    <li>Creators earn from token tips, private shows, and subscriptions</li>
                    <li>Payments are processed according to our payment schedule</li>
                    <li>Minimum payout thresholds may apply</li>
                    <li>Tax documentation may be required for payments</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Privacy and Data Protection</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  Your privacy is important to us. Our Privacy Policy explains how we collect, 
                  use, and protect your personal information. By using our Platform, you consent 
                  to our data practices as described in our Privacy Policy.
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Disclaimer of Warranties</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  Our Platform is provided "as is" without warranties of any kind. We do not guarantee 
                  that our Platform will be error-free, secure, or continuously available. You use 
                  our Platform at your own risk.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Limitation of Liability</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  To the maximum extent permitted by law, PIXELGASM shall not be liable for any indirect, 
                  incidental, special, or consequential damages arising from your use of our Platform. 
                  Our total liability shall not exceed the amount you paid us in the past 12 months.
                </p>
              </div>
            </section>

            {/* Section 11 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">11. Termination</h2>
              <div className="space-y-4 text-white/80">
                <p>We may terminate your account if you:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70">
                  <li>Violate these Terms of Service</li>
                  <li>Engage in illegal or harmful activities</li>
                  <li>Fail to pay required fees</li>
                  <li>Use our Platform in a way that harms our business</li>
                </ul>
                <p className="text-white/70">
                  You may terminate your account at any time by contacting customer support.
                </p>
              </div>
            </section>

            {/* Section 12 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">12. Governing Law</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  These Terms are governed by the laws of [Jurisdiction]. Any disputes will be resolved 
                  in the courts of [Jurisdiction]. If any provision of these Terms is found unenforceable, 
                  the remaining provisions will continue in effect.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-slate-700 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
              <div className="space-y-4 text-white/80">
                <p>If you have questions about these Terms of Service, contact us:</p>
                <div className="flex items-center space-x-2">
                  <Scale className="w-5 h-5 text-blue-400" />
                  <span>legal@pixelgasm.com</span>
                </div>
                <p className="text-white/60 text-sm">
                  For general support inquiries, please use our contact form or support email.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;