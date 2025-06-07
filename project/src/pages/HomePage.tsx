import React from 'react';
import HeroSection from '../components/HeroSection';
import ContentGrid from '../components/ContentGrid';
import LiveCamsSection from '../components/LiveCamsSection';
import CreatorsSection from '../components/CreatorsSection';
import { useApp } from '../context/AppContext';

const HomePage: React.FC = () => {
  const { setCurrentPage } = useApp();

  return (
    <main>
      <HeroSection />
      <ContentGrid />
      <LiveCamsSection />
      <CreatorsSection />
      
      {/* Demo Navigation */}
      <button
        onClick={() => setCurrentPage('livestream')}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-pink-600 to-cyan-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:from-pink-700 hover:to-cyan-700 transition-all z-50"
      >
        🔴 View Live Stream Demo
      </button>
    </main>
  );
};

export default HomePage;