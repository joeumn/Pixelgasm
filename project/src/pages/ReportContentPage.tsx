import React, { useState } from 'react';
import { AlertTriangle, Send, Shield, Flag, Eye, MessageCircle, Camera, User } from 'lucide-react';

const ReportContentPage: React.FC = () => {
  const [reportData, setReportData] = useState({
    type: '',
    category: '',
    contentUrl: '',
    description: '',
    evidence: '',
    reporterEmail: '',
    anonymous: false,
    urgency: 'normal'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const reportTypes = [
    { value: 'content', label: 'Inappropriate Content', icon: Eye },
    { value: 'harassment', label: 'Harassment or Bullying', icon: Shield },
    { value: 'spam', label: 'Spam or Fake Content', icon: Flag },
    { value: 'impersonation', label: 'Impersonation', icon: User },
    { value: 'copyright', label: 'Copyright Violation', icon: Camera },
    { value: 'other', label: 'Other Violation', icon: AlertTriangle }
  ];

  const categories = {
    content: [
      'Underage content',
      'Non-consensual content',
      'Violent or harmful content',
      'Illegal activities',
      'Misleading content'
    ],
    harassment: [
      'Targeted harassment',
      'Threats or intimidation',
      'Doxxing or privacy violation',
      'Hate speech',
      'Bullying behavior'
    ],
    spam: [
      'Fake profiles',
      'Repetitive content',
      'Misleading information',
      'Scam or fraud',
      'Bot activity'
    ],
    impersonation: [
      'Impersonating another user',
      'Fake celebrity account',
      'Stolen identity',
      'Misleading representation'
    ],
    copyright: [
      'Stolen content',
      'Unauthorized use',
      'DMCA violation',
      'Trademark infringement'
    ],
    other: [
      'Terms of service violation',
      'Community guidelines breach',
      'Technical abuse',
      'Other safety concern'
    ]
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate report submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <div className="bg-slate-800 rounded-2xl p-8 border border-green-500/20">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Report Submitted</h2>
            <p className="text-white/70 mb-6">
              Thank you for reporting this content. Our safety team will review your report and take appropriate action.
            </p>
            <div className="bg-slate-700 rounded-lg p-4 mb-6">
              <p className="text-white font-semibold">Report ID: #SR-{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
              <p className="text-white/60 text-sm">Save this ID for future reference</p>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setReportData({
                    type: '',
                    category: '',
                    contentUrl: '',
                    description: '',
                    evidence: '',
                    reporterEmail: '',
                    anonymous: false,
                    urgency: 'normal'
                  });
                }}
                className="w-full bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-700 hover:to-cyan-700 transition-all"
              >
                Submit Another Report
              </button>
              <button
                onClick={() => window.history.back()}
                className="w-full text-white/60 hover:text-white transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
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
            <AlertTriangle className="w-12 h-12 text-red-400" />
            <h1 className="text-4xl font-bold text-white">Report Content</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Help us maintain a safe community by reporting content that violates our guidelines. 
            All reports are reviewed by our safety team.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Report Types */}
            <div className="lg:col-span-1">
              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                <h2 className="text-xl font-bold text-white mb-4">Report Types</h2>
                <div className="space-y-3">
                  {reportTypes.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => setReportData(prev => ({ ...prev, type: value, category: '' }))}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        reportData.type === value
                          ? 'border-red-500 bg-red-500/10'
                          : 'border-slate-600 bg-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5 text-red-400" />
                        <span className="text-white font-semibold">{label}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Safety Tips */}
                <div className="mt-8 bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/20 rounded-lg p-4">
                  <h3 className="text-blue-400 font-semibold mb-2">Safety Tips</h3>
                  <ul className="text-white/80 text-sm space-y-1">
                    <li>• Be specific in your report</li>
                    <li>• Include relevant evidence</li>
                    <li>• Don't engage with the content</li>
                    <li>• Block the user if needed</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Report Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <h2 className="text-2xl font-bold text-white mb-6">Submit Report</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Category Selection */}
                  {reportData.type && (
                    <div>
                      <label className="block text-white font-semibold mb-2">Specific Issue</label>
                      <select
                        value={reportData.category}
                        onChange={(e) => setReportData(prev => ({ ...prev, category: e.target.value }))}
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
                        required
                      >
                        <option value="">Select specific issue</option>
                        {categories[reportData.type as keyof typeof categories]?.map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Content URL */}
                  <div>
                    <label className="block text-white font-semibold mb-2">Content URL or Location</label>
                    <input
                      type="url"
                      value={reportData.contentUrl}
                      onChange={(e) => setReportData(prev => ({ ...prev, contentUrl: e.target.value }))}
                      placeholder="https://pixelgasm.com/content/..."
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                      required
                    />
                    <p className="text-white/60 text-sm mt-1">
                      Provide the direct link to the content you're reporting
                    </p>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-white font-semibold mb-2">Detailed Description</label>
                    <textarea
                      value={reportData.description}
                      onChange={(e) => setReportData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Please provide detailed information about the violation. Include any relevant context or specific timestamps..."
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 resize-none"
                      rows={6}
                      required
                    />
                    <p className="text-white/60 text-sm mt-1">
                      {reportData.description.length}/1000 characters
                    </p>
                  </div>

                  {/* Evidence */}
                  <div>
                    <label className="block text-white font-semibold mb-2">Additional Evidence (Optional)</label>
                    <textarea
                      value={reportData.evidence}
                      onChange={(e) => setReportData(prev => ({ ...prev, evidence: e.target.value }))}
                      placeholder="Provide any additional evidence such as screenshots, timestamps, or other relevant information..."
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 resize-none"
                      rows={3}
                    />
                  </div>

                  {/* Reporter Email */}
                  <div>
                    <label className="block text-white font-semibold mb-2">Your Email (Optional)</label>
                    <input
                      type="email"
                      value={reportData.reporterEmail}
                      onChange={(e) => setReportData(prev => ({ ...prev, reporterEmail: e.target.value }))}
                      placeholder="your@email.com"
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
                    />
                    <p className="text-white/60 text-sm mt-1">
                      We may contact you for additional information about your report
                    </p>
                  </div>

                  {/* Urgency */}
                  <div>
                    <label className="block text-white font-semibold mb-2">Report Priority</label>
                    <select
                      value={reportData.urgency}
                      onChange={(e) => setReportData(prev => ({ ...prev, urgency: e.target.value }))}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-red-500"
                    >
                      <option value="low">Low - General guideline violation</option>
                      <option value="normal">Normal - Content policy violation</option>
                      <option value="high">High - Harmful or illegal content</option>
                      <option value="urgent">Urgent - Immediate safety concern</option>
                    </select>
                  </div>

                  {/* Anonymous Reporting */}
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="anonymous-report"
                      checked={reportData.anonymous}
                      onChange={(e) => setReportData(prev => ({ ...prev, anonymous: e.target.checked }))}
                      className="mt-1 rounded bg-slate-700 border-slate-600 text-red-600 focus:ring-red-500"
                    />
                    <label htmlFor="anonymous-report" className="text-white/80 cursor-pointer">
                      Submit this report anonymously
                      <p className="text-white/60 text-sm mt-1">
                        We won't be able to follow up with you directly if you choose this option
                      </p>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || !reportData.type || !reportData.category}
                    className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white py-4 rounded-lg font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        <span>Submitting Report...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Submit Report</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Information Panel */}
          <div className="mt-12 bg-slate-800 rounded-2xl p-8 border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">What Happens Next?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Review</h3>
                <p className="text-white/60 text-sm">Our safety team reviews all reports within 24 hours</p>
              </div>
              <div className="text-center">
                <div className="bg-green-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Action</h3>
                <p className="text-white/60 text-sm">Appropriate action is taken based on our community guidelines</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Follow-up</h3>
                <p className="text-white/60 text-sm">We may contact you for additional information if needed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportContentPage;