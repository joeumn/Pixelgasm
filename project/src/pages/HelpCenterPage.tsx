import React, { useState } from 'react';
import { Search, HelpCircle, MessageCircle, Book, Shield, CreditCard, User, ChevronDown, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const HelpCenterPage: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics', icon: Book },
    { id: 'account', name: 'Account & Profile', icon: User },
    { id: 'payments', name: 'Payments & Billing', icon: CreditCard },
    { id: 'creators', name: 'Creator Support', icon: MessageCircle },
    { id: 'safety', name: 'Safety & Privacy', icon: Shield }
  ];

  const popularArticles = [
    {
      id: 1,
      title: 'How to create an account',
      category: 'account',
      views: '15.2K',
      description: 'Step-by-step guide to creating your PIXELGASM account'
    },
    {
      id: 2,
      title: 'Purchasing and using tokens',
      category: 'payments',
      views: '12.8K',
      description: 'Everything you need to know about our token system'
    },
    {
      id: 3,
      title: 'Becoming a creator',
      category: 'creators',
      views: '9.5K',
      description: 'How to start earning money as a content creator'
    },
    {
      id: 4,
      title: 'Privacy and security settings',
      category: 'safety',
      views: '8.1K',
      description: 'Keep your account safe and secure'
    }
  ];

  const faqs = [
    {
      id: 1,
      question: 'How do I reset my password?',
      answer: 'You can reset your password by clicking "Forgot Password" on the sign-in page. Enter your email address and we\'ll send you a reset link.',
      category: 'account'
    },
    {
      id: 2,
      question: 'What payment methods do you accept?',
      answer: 'We accept major credit cards (Visa, Mastercard, American Express), PayPal, and cryptocurrency payments (Bitcoin, Ethereum).',
      category: 'payments'
    },
    {
      id: 3,
      question: 'How much can I earn as a creator?',
      answer: 'Creator earnings vary based on content quality, audience size, and engagement. You keep 70% of all earnings from subscriptions, tips, and private shows.',
      category: 'creators'
    },
    {
      id: 4,
      question: 'Is my personal information safe?',
      answer: 'Yes, we use industry-standard encryption and security measures to protect your personal information. We never share your data with third parties without your consent.',
      category: 'safety'
    },
    {
      id: 5,
      question: 'How do I delete my account?',
      answer: 'You can delete your account from the Account Settings page. Note that this action is permanent and cannot be undone.',
      category: 'account'
    },
    {
      id: 6,
      question: 'Can I get a refund for tokens?',
      answer: 'Token purchases are generally non-refundable. However, we may consider refunds in exceptional circumstances. Contact support for assistance.',
      category: 'payments'
    }
  ];

  const filteredFAQs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const filteredArticles = activeCategory === 'all'
    ? popularArticles
    : popularArticles.filter(article => article.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Help Center</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
            Find answers to common questions, browse helpful articles, or contact our support team
          </p>

          {/* Search */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-12 pr-6 text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all text-lg"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <button
            onClick={() => setCurrentPage('contact-us')}
            className="bg-slate-800 rounded-xl p-6 text-center hover:bg-slate-700 transition-all border border-slate-700 hover:border-pink-500/50"
          >
            <MessageCircle className="w-12 h-12 text-pink-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Contact Support</h3>
            <p className="text-white/60">Get personalized help from our support team</p>
          </button>

          <button
            onClick={() => setCurrentPage('community-guidelines')}
            className="bg-slate-800 rounded-xl p-6 text-center hover:bg-slate-700 transition-all border border-slate-700 hover:border-cyan-500/50"
          >
            <Book className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Community Guidelines</h3>
            <p className="text-white/60">Learn about our community rules and policies</p>
          </button>

          <button
            onClick={() => setCurrentPage('safety-center')}
            className="bg-slate-800 rounded-xl p-6 text-center hover:bg-slate-700 transition-all border border-slate-700 hover:border-purple-500/50"
          >
            <Shield className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Safety Center</h3>
            <p className="text-white/60">Information about staying safe on our platform</p>
          </button>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full font-semibold transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                    : 'bg-slate-800 text-white/70 hover:text-white hover:bg-slate-700'
                }`}
              >
                <category.icon className="w-4 h-4" />
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Popular Articles */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Popular Articles</h2>
            <div className="space-y-4">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all cursor-pointer border border-slate-700 hover:border-pink-500/50"
                >
                  <h3 className="text-white font-bold text-lg mb-2 hover:text-pink-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-white/60 mb-3">{article.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-pink-400 capitalize">{article.category}</span>
                    <span className="text-white/40">{article.views} views</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-700 transition-colors"
                    aria-expanded={expandedFAQ === faq.id}
                    aria-controls={`faq-content-${faq.id}`}
                  >
                    <h3 className="text-white font-semibold">{faq.question}</h3>
                    {expandedFAQ === faq.id ? (
                      <ChevronDown className="w-5 h-5 text-white/60 flex-shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-white/60 flex-shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {expandedFAQ === faq.id && (
                    <div className="px-6 pb-6" id={`faq-content-${faq.id}`}>
                      <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Still Need Help */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-pink-900/30 via-purple-900/30 to-cyan-900/30 border border-pink-500/20 rounded-2xl p-8">
            <HelpCircle className="w-16 h-16 text-pink-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Still Need Help?</h3>
            <p className="text-white/70 mb-6 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is here to help you with any questions or issues.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setCurrentPage('contact-us')}
                className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full font-bold transition-all"
              >
                Contact Support
              </button>
              <button
                onClick={() => setCurrentPage('community-guidelines')}
                className="text-white/80 hover:text-white transition-colors"
              >
                View Guidelines →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;