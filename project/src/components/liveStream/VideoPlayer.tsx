import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, Maximize, Minimize, Eye } from 'lucide-react';

interface VideoPlayerProps {
  streamerViewers: number;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ streamerViewers }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentQuality, setCurrentQuality] = useState('auto');
  const videoRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = () => {
    if (!isFullscreen && videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    } else if (document.fullscreenElement) {
      document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="relative bg-black rounded-xl overflow-hidden" ref={videoRef}>
      <div className="aspect-video relative">
        {/* Simulated Video Stream */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/30 via-purple-900/30 to-cyan-900/30">
          <img
            src="https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
            alt="Live Stream"
            className="w-full h-full object-cover opacity-80"
          />
        </div>

        {/* Live Indicator */}
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span>LIVE</span>
          </div>
          <div className="bg-black/70 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>{streamerViewers.toLocaleString()}</span>
          </div>
        </div>

        {/* Video Controls */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between bg-black/70 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-white hover:text-pink-400 transition-colors"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <div className="flex items-center space-x-4">
                <label htmlFor="quality-select" className="text-white/80 text-sm">Quality:</label>
                <select
                  id="quality-select"
                  value={currentQuality}
                  onChange={(e) => setCurrentQuality(e.target.value)}
                  className="bg-slate-700 text-white text-sm px-3 py-1 rounded border border-slate-600 focus:outline-none focus:border-pink-500"
                  aria-label="Select video quality"
                >
                  <option value="auto">Auto</option>
                  <option value="1080p">1080p</option>
                  <option value="720p">720p</option>
                  <option value="480p">480p</option>
                </select>
              </div>
            </div>
            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-pink-400 transition-colors"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
