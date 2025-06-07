import React from 'react';
import { Heart, Shield, Users, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageType } from '../types';

const Footer: React.FC = () => {
  const { setCurrentPage } = useApp();

  const handleNavigation = (page: PageType) => {
    setCurrentPage(page);
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <img 
              src="/bc18968f-37e3-4dc4-a20a-01473d35e88a.png" 
              alt="PIXELGASM" 
              className="h-8 w-auto mb-4"
            />
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              The premium destination for high-quality adult entertainment. Experience content like never before.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/60 hover:text-pink-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-pink-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-cyan-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-cyan-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleNavigation('browse-categories')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Browse Categories
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('live-cams')}
                  className="text-white/60 hover:text-cyan-400 transition-colors text-sm"
                >
                  Live Cams
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('top-creators')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Top Creators
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('premium-content')}
                  className="text-white/60 hover:text-cyan-400 transition-colors text-sm"
                >
                  Premium Content
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('new-releases')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  New Releases
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleNavigation('help-center')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('contact-us')}
                  className="text-white/60 hover:text-cyan-400 transition-colors text-sm"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('safety-center')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Safety Center
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('report-content')}
                  className="text-white/60 hover:text-cyan-400 transition-colors text-sm"
                >
                  Report Content
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('community-guidelines')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Community Guidelines
                </button>
              </li>
            </ul>
          </div>

          {/* Creator Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">For Creators</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => handleNavigation('creator-hub')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Creator Hub
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('upload-content')}
                  className="text-white/60 hover:text-cyan-400 transition-colors text-sm"
                >
                  Upload Content
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('monetization')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Monetization
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('analytics')}
                  className="text-white/60 hover:text-cyan-400 transition-colors text-sm"
                >
                  Analytics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('creator-support')}
                  className="text-white/60 hover:text-pink-400 transition-colors text-sm"
                >
                  Creator Support
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Features Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-slate-800">
          <div className="text-center">
            <div className="bg-gradient-to-r from-pink-600 to-pink-500 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h5 className="text-white font-semibold mb-2">Safe & Secure</h5>
            <p className="text-white/60 text-sm">Advanced security measures to protect your privacy and data.</p>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h5 className="text-white font-semibold mb-2">Global Community</h5>
            <p className="text-white/60 text-sm">Join millions of users from around the world.</p>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-purple-600 to-purple-500 rounded-full p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h5 className="text-white font-semibold mb-2">Premium Experience</h5>
            <p className="text-white/60 text-sm">High-quality content and exclusive features for members.</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 space-y-4 md:space-y-0">
          {/* Legal Links */}
          <div className="flex flex-wrap items-center space-x-6 text-sm text-white/60">
            <button 
              onClick={() => handleNavigation('privacy-policy')}
              className="hover:text-pink-400 transition-colors"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => handleNavigation('terms-of-service')}
              className="hover:text-cyan-400 transition-colors"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => handleNavigation('dmca')}
              className="hover:text-pink-400 transition-colors"
            >
              DMCA
            </button>
            <button 
              onClick={() => handleNavigation('compliance-2257')}
              className="hover:text-cyan-400 transition-colors"
            >
              2257 Compliance
            </button>
            <button 
              onClick={() => handleNavigation('cookie-policy')}
              className="hover:text-pink-400 transition-colors"
            >
              Cookie Policy
            </button>
          </div>

          {/* Copyright */}
          <div className="text-white/60 text-sm">
            © 2024 PIXELGASM. All rights reserved.
          </div>
        </div>

        {/* Age Verification Notice */}
        <div className="mt-8 p-4 bg-gradient-to-r from-red-900/20 to-red-800/20 border border-red-500/20 rounded-lg">
          <div className="flex items-center justify-center space-x-2 text-white/80 text-sm">
            <Shield className="w-4 h-4 text-red-400" />
            <span>This website contains adult content. You must be 18+ to access this site.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
