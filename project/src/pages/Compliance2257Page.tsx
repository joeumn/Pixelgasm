import React from 'react';
import { Shield, FileText, AlertTriangle, CheckCircle, Scale } from 'lucide-react';

const Compliance2257Page: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Scale className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl font-bold text-white">18 U.S.C. § 2257 Compliance</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Record-Keeping Requirements Compliance Statement for Adult Content
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Important Notice */}
          <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/20 rounded-2xl p-8 mb-8">
            <div className="flex items-start space-x-4">
              <AlertTriangle className="w-8 h-8 text-red-400 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Legal Compliance Notice</h2>
                <div className="space-y-3 text-white/80">
                  <p>
                    All content creators and performers featured on this website were 18 years of age or older at the time of content creation.
                  </p>
                  <p>
                    This website and its content comply with 18 U.S.C. § 2257 and 28 C.F.R. § 75 record-keeping requirements.
                  </p>
                  <p>
                    Records required by 18 U.S.C. § 2257 are kept by the Custodian of Records at the address listed below.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="bg-slate-800 rounded-2xl p-8 space-y-8">
            {/* Section 1 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Record-Keeping Requirements</h2>
              <div className="space-y-4 text-white/80">
                <p>
                  Pursuant to 18 U.S.C. § 2257, PIXELGASM maintains records for all performers who appear in sexually explicit content on our platform. These records include:
                </p>
                <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
                  <li>Government-issued photo identification verifying the performer's age</li>
                  <li>Model release forms and contracts</li>
                  <li>Proof of age documentation for all performers</li>
                  <li>Stage names and legal names of all performers</li>
                  <li>Dates of content production</li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Age Verification Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-slate-700 rounded-xl p-6 text-center">
                  <div className="bg-blue-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Document Verification</h3>
                  <p className="text-white/60 text-sm">Government-issued ID verification for all performers</p>
                </div>
                <div className="bg-slate-700 rounded-xl p-6 text-center">
                  <div className="bg-green-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Age Confirmation</h3>
                  <p className="text-white/60 text-sm">Verification that all performers are 18+ years old</p>
                </div>
                <div className="bg-slate-700 rounded-xl p-6 text-center">
                  <div className="bg-purple-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">Secure Storage</h3>
                  <p className="text-white/60 text-sm">All records stored securely per federal requirements</p>
                </div>
              </div>
              <div className="space-y-4 text-white/80">
                <p>Our age verification process includes:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
                  <li>Review of government-issued photo identification</li>
                  <li>Cross-reference of identification information</li>
                  <li>Verification of document authenticity</li>
                  <li>Secure storage of verification records</li>
                  <li>Regular audit of verification procedures</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Custodian of Records</h2>
              <div className="bg-slate-700 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-white font-semibold mb-4">Primary Custodian</h3>
                    <div className="space-y-2 text-white/80">
                      <p className="font-semibold">PIXELGASM Legal Department</p>
                      <p>Custodian of Records</p>
                      <p>123 Digital Avenue</p>
                      <p>Tech City, TC 12345</p>
                      <p>United States</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-4">Record Inspection</h3>
                    <div className="space-y-2 text-white/80">
                      <p><strong>Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM PST</p>
                      <p><strong>Contact:</strong> records@pixelgasm.com</p>
                      <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                      <p className="text-white/60 text-sm mt-4">
                        Records are available for inspection by appointment only. 
                        Please contact us at least 48 hours in advance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Content Categories Covered</h2>
              <div className="space-y-4 text-white/80">
                <p>The following types of content on our platform are subject to 2257 record-keeping requirements:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Covered Content</h4>
                    <ul className="list-disc list-inside space-y-1 text-white/70 text-sm">
                      <li>Live video streaming</li>
                      <li>Pre-recorded video content</li>
                      <li>Photo sets and image galleries</li>
                      <li>Interactive shows and performances</li>
                      <li>Premium subscription content</li>
                    </ul>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Record Types</h4>
                    <ul className="list-disc list-inside space-y-1 text-white/70 text-sm">
                      <li>Performer identification documents</li>
                      <li>Age verification records</li>
                      <li>Model release agreements</li>
                      <li>Content production dates</li>
                      <li>Performer stage and legal names</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Record Inspection Procedures</h2>
              <div className="space-y-4 text-white/80">
                <p>Authorized law enforcement officials may inspect records in accordance with federal law:</p>
                <ol className="list-decimal list-inside space-y-2 text-white/70 ml-4">
                  <li>Contact the Custodian of Records to schedule an appointment</li>
                  <li>Provide proper identification and legal authority for inspection</li>
                  <li>Inspection will be conducted during normal business hours</li>
                  <li>Records will be made available in a timely manner as required by law</li>
                  <li>Copies of records may be provided upon request and payment of reasonable costs</li>
                </ol>
              </div>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Creator Responsibilities</h2>
              <div className="space-y-4 text-white/80">
                <p>All content creators on our platform are required to:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
                  <li>Provide valid government-issued photo identification</li>
                  <li>Verify their age is 18 years or older before creating content</li>
                  <li>Maintain their own copies of identification documents</li>
                  <li>Notify us immediately of any changes to personal information</li>
                  <li>Comply with all applicable laws and regulations</li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Reporting Violations</h2>
              <div className="bg-gradient-to-r from-orange-900/20 to-orange-800/20 border border-orange-500/20 rounded-lg p-6">
                <h3 className="text-orange-400 font-semibold mb-3">Report Suspected Violations</h3>
                <p className="text-white/80 mb-4">
                  If you suspect any content on our platform violates age verification requirements or involves 
                  performers under 18 years of age, please report it immediately:
                </p>
                <div className="space-y-2 text-white/80">
                  <p><strong>Email:</strong> compliance@pixelgasm.com</p>
                  <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                  <p><strong>Priority:</strong> Mark as "URGENT - Age Verification Concern"</p>
                </div>
                <p className="text-white/60 text-sm mt-4">
                  All reports will be investigated immediately and appropriate action will be taken.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Legal References</h2>
              <div className="space-y-4 text-white/80">
                <p>This compliance statement references the following federal regulations:</p>
                <ul className="list-disc list-inside space-y-2 text-white/70 ml-4">
                  <li>18 U.S.C. § 2257 - Record keeping requirements</li>
                  <li>18 U.S.C. § 2257A - Additional record keeping requirements</li>
                  <li>28 C.F.R. § 75 - Record keeping requirements under section 2257</li>
                  <li>28 C.F.R. § 75.1 through 75.9 - Specific regulatory requirements</li>
                </ul>
              </div>
            </section>

            {/* Footer Notice */}
            <section className="border-t border-slate-700 pt-6">
              <div className="text-center">
                <p className="text-white/60 text-sm">
                  This compliance statement was last updated on January 20, 2024. For questions regarding 
                  record-keeping compliance, contact our legal department at compliance@pixelgasm.com
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compliance2257Page;