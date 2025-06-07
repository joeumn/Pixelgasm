import React, { useState } from 'react';
import { Shield, AlertCircle, Mail, FileText, Clock, Send } from 'lucide-react';

const DMCAPage: React.FC = () => {
  const [formData, setFormData] = useState({
    type: 'takedown',
    fullName: '',
    email: '',
    company: '',
    copyrightWork: '',
    infringingContent: '',
    contactInfo: '',
    statement: false,
    signature: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle DMCA notice submission
    console.log('DMCA Notice submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="w-12 h-12 text-orange-400" />
            <h1 className="text-4xl font-bold text-white">DMCA Policy</h1>
          </div>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            We respect intellectual property rights and comply with the Digital Millennium Copyright Act (DMCA).
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Overview */}
          <div className="bg-slate-800 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Copyright Protection Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Quick Response</h3>
                <p className="text-white/60 text-sm">We process valid DMCA notices within 24-48 hours</p>
              </div>
              <div className="text-center">
                <div className="bg-green-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Content Protection</h3>
                <p className="text-white/60 text-sm">We protect creators' original content from infringement</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-600 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Fair Process</h3>
                <p className="text-white/60 text-sm">Balanced approach protecting both creators and users</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* DMCA Policy */}
            <div className="bg-slate-800 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">DMCA Policy</h2>
              
              <div className="space-y-6">
                <section>
                  <h3 className="text-lg font-semibold text-white mb-3">Our Commitment</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    PIXELGASM respects the intellectual property rights of others and expects our users to do the same. 
                    We will respond to clear notices of alleged copyright infringement in accordance with the Digital 
                    Millennium Copyright Act (DMCA).
                  </p>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-white mb-3">Copyright Infringement</h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-3">
                    If you believe your copyrighted work has been used without permission, you may submit a DMCA takedown notice.
                  </p>
                  <div className="bg-slate-700 rounded-lg p-4">
                    <h4 className="text-white font-semibold text-sm mb-2">Required Information:</h4>
                    <ul className="text-white/70 text-sm space-y-1">
                      <li>• Description of the copyrighted work</li>
                      <li>• Location of infringing content</li>
                      <li>• Your contact information</li>
                      <li>• Statement of good faith belief</li>
                      <li>• Statement of accuracy</li>
                      <li>• Electronic signature</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-white mb-3">Counter-Notification</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    If you believe your content was removed in error, you may submit a counter-notification. 
                    We will restore the content unless the copyright owner files a court action.
                  </p>
                </section>

                <section>
                  <h3 className="text-lg font-semibold text-white mb-3">Repeat Infringers</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    We will terminate accounts of users who are determined to be repeat infringers in appropriate circumstances.
                  </p>
                </section>

                <div className="bg-gradient-to-r from-orange-900/20 to-orange-800/20 border border-orange-500/20 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-orange-400 font-semibold text-sm mb-1">Important Notice</h4>
                      <p className="text-white/80 text-sm">
                        Misrepresenting infringement claims may result in liability for damages, including costs and attorney fees.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* DMCA Notice Form */}
            <div className="bg-slate-800 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Submit DMCA Notice</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Notice Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="takedown">Copyright Takedown Notice</option>
                    <option value="counter">Counter-Notification</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Company/Organization</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Description of Copyrighted Work *</label>
                  <textarea
                    value={formData.copyrightWork}
                    onChange={(e) => setFormData(prev => ({ ...prev, copyrightWork: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500 resize-none"
                    rows={3}
                    placeholder="Describe the copyrighted work that is being infringed..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Location of Infringing Content *</label>
                  <textarea
                    value={formData.infringingContent}
                    onChange={(e) => setFormData(prev => ({ ...prev, infringingContent: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500 resize-none"
                    rows={3}
                    placeholder="Provide URLs or specific locations of the infringing content..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Contact Information *</label>
                  <textarea
                    value={formData.contactInfo}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactInfo: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500 resize-none"
                    rows={2}
                    placeholder="Address, phone number, and other contact details..."
                    required
                  />
                </div>

                <div>
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.statement}
                      onChange={(e) => setFormData(prev => ({ ...prev, statement: e.target.checked }))}
                      className="mt-1 rounded bg-slate-700 border-slate-600 text-orange-600 focus:ring-orange-500"
                      required
                    />
                    <span className="text-white/80 text-sm">
                      I have a good faith belief that use of the copyrighted material is not authorized by the copyright owner, 
                      its agent, or the law. I swear, under penalty of perjury, that the information in this notification is 
                      accurate and that I am the copyright owner or authorized to act on behalf of the copyright owner.
                    </span>
                  </label>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Electronic Signature *</label>
                  <input
                    type="text"
                    value={formData.signature}
                    onChange={(e) => setFormData(prev => ({ ...prev, signature: e.target.value }))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-orange-500"
                    placeholder="Type your full name as electronic signature"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Submit DMCA Notice</span>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-slate-800 rounded-2xl p-8 mt-8">
            <h2 className="text-2xl font-bold text-white mb-6">DMCA Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Designated Copyright Agent</h3>
                <div className="space-y-2 text-white/80">
                  <p>PIXELGASM Legal Department</p>
                  <p>DMCA Copyright Agent</p>
                  <p>123 Digital Avenue</p>
                  <p>Tech City, TC 12345</p>
                  <div className="flex items-center space-x-2 mt-4">
                    <Mail className="w-4 h-4 text-orange-400" />
                    <span>dmca@pixelgasm.com</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Response Timeline</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
                    <span className="text-white/80 text-sm">Notice received and reviewed (24 hours)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
                    <span className="text-white/80 text-sm">Content removed if valid (24-48 hours)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
                    <span className="text-white/80 text-sm">Notification sent to user (immediately)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DMCAPage;