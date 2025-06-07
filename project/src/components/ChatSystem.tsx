import React, { useState, useRef, useEffect } from 'react';
import { Send, Heart, Gift, Crown, Shield, Settings, Users, Volume2, VolumeX } from 'lucide-react';

interface ChatMessage {
  id: number;
  username: string;
  message: string;
  timestamp: Date;
  type: 'message' | 'tip' | 'system' | 'private';
  tokens?: number;
  isStreamer?: boolean;
  isModerator?: boolean;
  isVip?: boolean;
}

const ChatSystem: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      username: "SophiaRose",
      message: "Hey everyone! Welcome to my stream! 💖",
      timestamp: new Date(Date.now() - 300000),
      type: 'message',
      isStreamer: true
    },
    {
      id: 2,
      username: "VipFan123",
      message: "Amazing show as always!",
      timestamp: new Date(Date.now() - 240000),
      type: 'message',
      isVip: true
    },
    {
      id: 3,
      username: "TokenKing",
      message: "sent 100 tokens",
      timestamp: new Date(Date.now() - 180000),
      type: 'tip',
      tokens: 100
    },
    {
      id: 4,
      username: "ModeratorMax",
      message: "Keep it friendly everyone!",
      timestamp: new Date(Date.now() - 120000),
      type: 'message',
      isModerator: true
    },
    {
      id: 5,
      username: "SophiaRose",
      message: "Thank you TokenKing! That's so sweet! 🥰",
      timestamp: new Date(Date.now() - 60000),
      type: 'message',
      isStreamer: true
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [chatFilter, setChatFilter] = useState<'all' | 'tips' | 'streamer'>('all');
  const [isPrivateMode, setIsPrivateMode] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Remove automatic scroll to bottom on new messages
  // const scrollToBottom = () => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // };

  useEffect(() => {
    // scrollToBottom();
  }, [messages]);

  // Simulate new messages
  useEffect(() => {
    const interval = setInterval(() => {
      const randomMessages = [
        { username: "ChatUser" + Math.floor(Math.random() * 1000), message: "Love this stream!", type: 'message' as const },
        { username: "TipperFan", message: "sent 25 tokens", type: 'tip' as const, tokens: 25 },
        { username: "RegularViewer", message: "You look amazing today! 😍", type: 'message' as const },
      ];
      
      const randomMessage = randomMessages[Math.floor(Math.random() * randomMessages.length)];
      
      if (Math.random() > 0.7) { // 30% chance of new message
        setMessages(prev => [...prev, {
          id: prev.length + 1,
          ...randomMessage,
          timestamp: new Date()
        }]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: ChatMessage = {
        id: messages.length + 1,
        username: "You",
        message: newMessage,
        timestamp: new Date(),
        type: isPrivateMode ? 'private' : 'message'
      };
      
      setMessages(prev => [...prev, message]);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredMessages = messages.filter(msg => {
    switch (chatFilter) {
      case 'tips':
        return msg.type === 'tip';
      case 'streamer':
        return msg.isStreamer;
      default:
        return true;
    }
  });

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 h-[600px] flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-semibold flex items-center space-x-2">
            <Users className="w-5 h-5 text-cyan-400" />
            <span>Live Chat</span>
            <span className="text-cyan-400 text-sm">(2,847)</span>
          </h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsSoundEnabled(!isSoundEnabled)}
              className="text-white/60 hover:text-white transition-colors"
            >
              {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button className="text-white/60 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chat Filters */}
        <div className="flex space-x-2">
          {[
            { id: 'all', label: 'All', icon: Users },
            { id: 'tips', label: 'Tips', icon: Gift },
            { id: 'streamer', label: 'Streamer', icon: Crown }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setChatFilter(id as 'all' | 'tips' | 'streamer')}
              className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm transition-all ${
                chatFilter === id
                  ? 'bg-pink-600 text-white'
                  : 'bg-slate-700 text-white/70 hover:text-white hover:bg-slate-600'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredMessages.map((msg) => (
          <div key={msg.id} className="group">
            <div className={`flex items-start space-x-2 ${msg.type === 'tip' ? 'bg-yellow-900/20 rounded-lg p-2' : ''}`}>
              {/* User Badges */}
              <div className="flex items-center space-x-1 mt-1">
                {msg.isStreamer && <Crown className="w-3 h-3 text-yellow-400" />}
                {msg.isModerator && <Shield className="w-3 h-3 text-green-400" />}
                {msg.isVip && <Heart className="w-3 h-3 text-pink-400" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`font-semibold text-sm ${
                    msg.isStreamer ? 'text-yellow-400' :
                    msg.isModerator ? 'text-green-400' :
                    msg.isVip ? 'text-pink-400' :
                    msg.username === 'You' ? 'text-cyan-400' :
                    'text-white'
                  }`}>
                    {msg.username}
                  </span>
                  <span className="text-white/40 text-xs">{formatTime(msg.timestamp)}</span>
                  {msg.type === 'private' && (
                    <span className="bg-purple-600 text-white text-xs px-2 py-0.5 rounded-full">Private</span>
                  )}
                </div>
                
                <div className={`text-sm ${
                  msg.type === 'tip' ? 'text-yellow-300 font-semibold' :
                  msg.type === 'system' ? 'text-cyan-300 italic' :
                  'text-white/90'
                }`}>
                  {msg.type === 'tip' ? (
                    <div className="flex items-center space-x-2">
                      <Gift className="w-4 h-4 text-yellow-400" />
                      <span>sent {msg.tokens} tokens</span>
                    </div>
                  ) : (
                    msg.message
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center space-x-2 mb-2">
          <label className="flex items-center space-x-2 text-sm">
            <input
              type="checkbox"
              checked={isPrivateMode}
              onChange={(e) => setIsPrivateMode(e.target.checked)}
              className="rounded bg-slate-700 border-slate-600 text-purple-600 focus:ring-purple-500"
            />
            <span className="text-white/70">Private Message</span>
          </label>
        </div>
        
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isPrivateMode ? "Send private message..." : "Type your message..."}
            className="flex-1 bg-slate-700 text-white px-3 py-2 rounded-lg border border-slate-600 focus:border-pink-500 focus:outline-none"
            maxLength={200}
          />
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="bg-gradient-to-r from-pink-600 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-pink-700 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        
        <div className="text-xs text-white/50 mt-1">
          {newMessage.length}/200 characters
        </div>
      </div>
    </div>
  );
};

export default ChatSystem;