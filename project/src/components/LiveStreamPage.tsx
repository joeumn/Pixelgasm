import React, { useState } from 'react';
import TokenWallet from './TokenWallet';
import ChatSystem from './ChatSystem';
import StreamerProfile from './StreamerProfile';
import TokenPurchase from './TokenPurchase';
import VideoPlayer from './liveStream/VideoPlayer';
import TipControls from './liveStream/TipControls';
import PrivateShowModal from './liveStream/PrivateShowModal';
import GoalProgress from './liveStream/GoalProgress';
import TipMenuEditor from './liveStream/TipMenuEditor';
import TipMenuPopup from './liveStream/TipMenuPopup';
import HeaderBanner from './liveStream/HeaderBanner';

interface StreamerData {
  id: number;
  name: string;
  username: string;
  avatar: string;
  isOnline: boolean;
  viewers: number;
  rating: number;
  tags: string[];
  bio: string;
  privateShowRate: number;
  currentGoal: {
    description: string;
    target: number;
    current: number;
  };
  isFollowing: boolean;
}

interface TipMenuItem {
  amount: number;
  description: string;
}

const LiveStreamPage: React.FC = () => {
  const [showTokenPurchase, setShowTokenPurchase] = useState(false);
  const [userTokens, setUserTokens] = useState(2450);
  const [showPrivateShow, setShowPrivateShow] = useState(false);
  const [showTipMenuEditor, setShowTipMenuEditor] = useState(false);
  const [showTipMenuPopup, setShowTipMenuPopup] = useState(false);
  const [tipMenu, setTipMenu] = useState<TipMenuItem[]>([
    { amount: 50, description: "Take top off" },
    { amount: 100, description: "Take pants off" },
    { amount: 250, description: "Sing a song" },
    { amount: 500, description: "Dance special" },
  ]);

  const streamerData: StreamerData = {
    id: 1,
    name: "Sophia Rose",
    username: "@sophiarose",
    avatar: "https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    isOnline: true,
    viewers: 2847,
    rating: 4.9,
    tags: ["Interactive", "Music", "Dancing", "Premium"],
    bio: "Creating beautiful and artistic content. Let's have some fun together! 💖",
    privateShowRate: 60,
    currentGoal: {
      description: "Dance Show Special! 💃",
      target: 500,
      current: 340
    },
    isFollowing: false
  };

  const [error, setError] = React.useState<string | null>(null);

  const handleTip = (amount: number) => {
    try {
      if (userTokens >= amount) {
        setUserTokens(prev => prev - amount);
        // Here you would normally send the tip to the backend
        console.log(`Sent ${amount} tokens to ${streamerData.name}`);
        setError(null);
      } else {
        setError('Insufficient tokens to send tip.');
      }
    } catch (err) {
      console.error('Error sending tip:', err);
      setError('Failed to send tip. Please try again.');
    }
  };

  const handleSaveTipMenu = (newTips: TipMenuItem[]) => {
    try {
      setTipMenu(newTips);
      console.log('Tip menu updated:', newTips);
      setError(null);
    } catch (err) {
      console.error('Error updating tip menu:', err);
      setError('Failed to update tip menu. Please try again.');
    }
  };

  // Render error message if any
  if (error) {
    return (
      <div className="p-4 bg-red-200 text-red-800 rounded-md m-4">
        <p>{error}</p>
        <button
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded"
          onClick={() => setError(null)}
        >
          Dismiss
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header Banner */}
      <div className="container mx-auto px-4 py-6">
        <HeaderBanner
          streamerName={streamerData.name}
          streamerAvatar={streamerData.avatar}
          viewerCount={streamerData.viewers}
          announcement="Next show at 500 tokens! Don't miss it!"
          socialLinks={[
            { platform: 'Twitter', url: 'https://twitter.com/sophiarose' },
            { platform: 'Instagram', url: 'https://instagram.com/sophiarose' },
          ]}
          isPremium={streamerData.tags.includes('Premium')}
          customization={{
            backgroundColor: '#1f2937',
            fontFamily: 'Arial, sans-serif',
            fontColor: '#ec4899',
            showOverlay: true,
          }}
        />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mt-6">
          {/* Left Column - Video Player, Sticky Tip Controls & Goal Progress */}
          <div className="xl:col-span-3 space-y-6">
            <VideoPlayer streamerViewers={streamerData.viewers} />
            <div className="sticky top-20 z-20">
              <TipControls
                userTokens={userTokens}
                onTip={handleTip}
                tipMenu={tipMenu.map(item => item.amount)}
                onViewTipMenu={() => setShowTipMenuPopup(true)}
              />
            </div>
            <div className="mt-6">
              <GoalProgress
                description={streamerData.currentGoal.description}
                current={streamerData.currentGoal.current}
                target={streamerData.currentGoal.target}
              />
            </div>
          </div>

          {/* Right Column - Collapsible Chat & Token Wallet */}
          <div className="xl:col-span-1 space-y-6">
            {/* Collapsible Chat */}
            <div className="bg-slate-800 rounded-xl p-2">
              <ChatSystem />
            </div>
            {/* Collapsible Token Wallet */}
            <div className="bg-slate-800 rounded-xl p-2">
              <TokenWallet
                balance={userTokens}
                onPurchaseClick={() => setShowTokenPurchase(true)}
              />
            </div>
          </div>
        </div>

        {/* Streamer Profile - moved below video player and chat */}
        <div className="mt-6">
          <StreamerProfile streamer={streamerData} />
        </div>
      </div>

      {/* Modals */}
      {showTokenPurchase && (
        <TokenPurchase
          onClose={() => setShowTokenPurchase(false)}
          onPurchaseComplete={(tokens) => {
            setUserTokens(prev => prev + tokens);
            setShowTokenPurchase(false);
          }}
        />
      )}

      {showPrivateShow && (
        <PrivateShowModal
          rate={streamerData.privateShowRate}
          onClose={() => setShowPrivateShow(false)}
          onRequestShow={() => {
            // Implement request show logic here
            setShowPrivateShow(false);
          }}
          canRequest={userTokens >= streamerData.privateShowRate * 5}
        />
      )}

      {showTipMenuEditor && (
        <TipMenuEditor
          initialTips={tipMenu.map(item => item.amount)}
          onSave={(newTips) => {
            // Convert array of amounts to array of objects with empty descriptions for now
            const newTipMenu = newTips.map(amount => ({ amount, description: "" }));
            handleSaveTipMenu(newTipMenu);
            setShowTipMenuEditor(false);
          }}
          onClose={() => setShowTipMenuEditor(false)}
        />
      )}

      {showTipMenuPopup && (
        <TipMenuPopup
          tipMenu={tipMenu}
          onClose={() => setShowTipMenuPopup(false)}
        />
      )}
    </div>
  );
};

export default LiveStreamPage;
