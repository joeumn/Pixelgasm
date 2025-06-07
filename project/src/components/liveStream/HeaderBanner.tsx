import React, { useState, useEffect } from 'react';

interface HeaderBannerProps {
  streamerName: string;
  streamerAvatar: string;
  viewerCount: number;
  announcement?: string;
  socialLinks?: { platform: string; url: string }[];
  isPremium: boolean;
  customization?: {
    backgroundColor?: string;
    backgroundGifUrl?: string;
    fontFamily?: string;
    fontColor?: string;
    showOverlay?: boolean;
  };
}

const HeaderBanner: React.FC<HeaderBannerProps> = ({
  streamerName,
  streamerAvatar,
  viewerCount,
  announcement,
  socialLinks = [],
  isPremium,
  customization = {},
}) => {
  const [bgStyle, setBgStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    if (customization.backgroundGifUrl) {
      setBgStyle({
        backgroundImage: `url(${customization.backgroundGifUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      });
    } else if (customization.backgroundColor) {
      setBgStyle({
        backgroundColor: customization.backgroundColor,
      });
    } else {
      setBgStyle({
        backgroundColor: '#1f2937', // default slate-800
      });
    }
  }, [customization.backgroundColor, customization.backgroundGifUrl]);

  return (
    <div
      className="w-full rounded-xl p-4 flex items-center justify-between space-x-4"
      style={{
        ...bgStyle,
        fontFamily: customization.fontFamily || 'inherit',
        color: customization.fontColor || 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Optional subtle overlay/particles */}
      {isPremium && customization.showOverlay && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(236, 72, 153, 0.15), transparent 70%)',
            animation: 'pulse 6s ease-in-out infinite',
            zIndex: 0,
          }}
        />
      )}

      <div className="flex items-center space-x-4 z-10">
        <img
          src={streamerAvatar}
          alt={streamerName}
          className="w-16 h-16 rounded-full border-4 border-slate-900 object-cover"
        />
        <div>
          <h2
            className="text-2xl font-bold"
            style={{ color: customization.fontColor || 'white', fontFamily: customization.fontFamily || 'inherit' }}
          >
            {streamerName}
          </h2>
          <p className="text-sm text-white/70">{viewerCount.toLocaleString()} viewers live</p>
        </div>
      </div>

      <div className="flex-1 flex justify-center z-10">
        {announcement ? (
          <div className="bg-pink-600 bg-opacity-70 rounded-lg px-4 py-2 text-white font-semibold max-w-xl truncate">
            {announcement}
          </div>
        ) : (
          <div className="text-white/50 italic">No announcements</div>
        )}
      </div>

      <div className="flex space-x-4 z-10">
        {socialLinks.map(({ platform, url }) => (
          <a
            key={platform}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-pink-400 transition-colors font-semibold"
          >
            {platform}
          </a>
        ))}
      </div>
    </div>
  );
};

export default HeaderBanner;
