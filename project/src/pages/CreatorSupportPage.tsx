import React, { useState } from 'react';
import { MessageCircle, Book, Video, Users, Search, ChevronRight, PlayCircle, FileText, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CreatorSupportPage: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const supportCategories = [
    { id: 'all', name: 'All Topics', icon: HelpCircle },
    { id: 'getting-started', name: 'Getting Started', icon: PlayCircle },
    { id: 'content-creation', name: 'Content Creation', icon: Video },
    { id: 'monetization', name: 'Monetization', icon: Users },
    { id: 'technical', name: 'Technical Help', icon: FileText }
  ];

  const helpArticles = [
    {
      id: 1,
      title: 'How to Get Started as a Creator',
      category: 'getting-started',
      description: 'Complete guide to setting up your creator account and uploading your first content',
      readTime: '5 min read',
      popularity: 'Most Popular'
    },
    {
      id: 2,
      title: 'Optimizing Your Content for Maximum Views',
      category: 'content-creation',
      description: 'Tips and strategies to increase visibility and engagement on your content',
      readTime: '8 min read',
      popularity: 'Trending'
    },
    {
      id: 3,
      title: 'Understanding Revenue Streams',
      category: 'monetization',
      description: 'Learn about different ways to earn money on the platform',
      readTime: '6 min read',
      popularity: 'Essential'
    },
    {
      id: 4,
      title: 'Setting Up Live Streaming',
      category: 'technical',
      description: 'Technical guide to broadcasting live content',
      readTime: '10 min read',
      popularity: 'Updated'
    },
    {
      id: 5,
      title: 'Building Your Subscriber Base',
      category: 'content-creation',
      description: 'Proven strategies to grow your audience and retain subscribers',
      readTime: '7 min read',
      popularity: 'Popular'
    },
    {
      id: 6,
      title: 'Payment and Payout Information',
      category: 'monetization',
      description: 'Everything you need to know about getting paid',
      readTime: '4 min read',
      popularity: 'Essential'
    }
  ];

  const videoTutorials = [
    {
      id: 1,
      title: 'Creator Onboarding Walkthrough',
      duration: '12:34',
      thumbnail: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      description: 'Step-by-step guide to setting up your creator profile'
    },
    {
      id: 2,
      title: 'Content Upload Best Practices',
      duration: '8:45',
      thumbnail: 'https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      description: 'Learn how to upload and optimize your content'
    },
    {
      id: 3,
      title: 'Live Streaming Tutorial',
      duration: '15:22',
      thumbnail: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      description: 'Complete guide to going live and engaging with viewers'
    }
  ];

  const faqs = [
    {
      question: 'How do I become a verified creator?',
      answer: 'To become verified, you need to upload valid government-issued ID, maintain consistent content uploads, and have at least 100 subscribers.'
    },
    {
      question: 'What are the payout requirements?',
      answer: 'You need a minimum of $50 in earnings to request a payout. Payouts are processed twice monthly on the 1st and 15th.'
    },
    {
      question: 'Can I delete content after uploading?',
      answer: 'Yes, you can delete your content at any time from your creator dashboard. Deleted content cannot be recovered.'
    },
    {
      question: 'How do I handle copyright issues?',
      answer: 'Only upload original content that you own. If you receive a copyright claim, respond through our dispute process within 7 days.'
    }
  ];

  const filteredArticles = activeCategory === 'all' 
    ? helpArticles 
    : helpArticles.filter(article => article.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Creator Support</h1>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Everything you need to succeed as a creator. Find guides, tutorials, and answers to common questions.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for help articles, tutorials, and guides..."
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
            <p className="text-white/60">Get personalized help from our creator success team</p>
          </button>

          <button
            onClick={() => setCurrentPage('community-guidelines')}
            className="bg-slate-800 rounded-xl p-6 text-center hover:bg-slate-700 transition-all border border-slate-700 hover:border-cyan-500/50"
          >
            <Book className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Creator Guidelines</h3>
            <p className="text-white/60">Learn about our content policies and best practices</p>
          </button>

          <button className="bg-slate-800 rounded-xl p-6 text-center hover:bg-slate-700 transition-all border border-slate-700 hover:border-purple-500/50">
            <Users className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Creator Community</h3>
            <p className="text-white/60">Connect with other creators and share experiences</p>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-xl p-6">
              <h3 className="text-white font-bold text-lg mb-4">Categories</h3>
              <nav className="space-y-2">
                {supportCategories.map(({ id, name, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveCategory(id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      activeCategory === id
                        ? 'bg-gradient-to-r from-pink-600 to-cyan-600 text-white'
                        : 'text-white/60 hover:text-white hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Video Tutorials */}
            <div className="bg-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Video Tutorials</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {videoTutorials.map((video) => (
                  <div key={video.id} className="group cursor-pointer">
                    <div className="relative rounded-lg overflow-hidden mb-4">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover:bg-white/30 transition-colors">
                          <PlayCircle className="w-8 h-8 text-white fill-current" />
                        </div>
                      </div>
                      <div className="absolute bottom-3 right-3 bg-black/70 text-white text-sm px-2 py-1 rounded">
                        {video.duration}
                      </div>
                    </div>
                    <h4 className="text-white font-semibold mb-2 group-hover:text-pink-400 transition-colors">
                      {video.title}
                    </h4>
                    <p className="text-white/60 text-sm">{video.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Help Articles */}
            <div className="bg-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Help Articles</h2>
              <div className="space-y-4">
                {filteredArticles.map((article) => (
                  <div
                    key={article.id}
                    className="bg-slate-700 rounded-lg p-6 hover:bg-slate-600 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-white font-semibold text-lg group-hover:text-pink-400 transition-colors">
                            {article.title}
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                            article.popularity === 'Most Popular' ? 'bg-pink-600 text-white' :
                            article.popularity === 'Trending' ? 'bg-orange-600 text-white' :
                            article.popularity === 'Essential' ? 'bg-blue-600 text-white' :
                            'bg-green-600 text-white'
                          }`}>
                            {article.popularity}
                          </span>
                        </div>
                        <p className="text-white/60 mb-3">{article.description}</p>
                        <div className="text-white/40 text-sm">{article.readTime}</div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-slate-800 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details key={index} className="bg-slate-700 rounded-lg">
                    <summary className="p-6 cursor-pointer flex items-center justify-between text-white font-semibold hover:text-pink-400 transition-colors">
                      {faq.question}
                      <ChevronRight className="w-5 h-5 transform transition-transform duration-200 details-open:rotate-90" />
                    </summary>
                    <div className="px-6 pb-6">
                      <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Still Need Help */}
            <div className="bg-gradient-to-r from-pink-900/30 via-purple-900/30 to-cyan-900/30 border border-pink-500/20 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Still Need Help?</h3>
              <p className="text-white/70 mb-6 max-w-2xl mx-auto">
                Can't find what you're looking for? Our creator success team is here to help you succeed.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => setCurrentPage('contact-us')}
                  className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full font-bold transition-all"
                >
                  Contact Creator Support
                </button>
                <button className="text-white/80 hover:text-white transition-colors">
                  Join Creator Community →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorSupportPage;