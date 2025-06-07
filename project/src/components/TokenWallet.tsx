import React from 'react';
import { Wallet, Plus, DollarSign, TrendingUp } from 'lucide-react';

interface TokenWalletProps {
  balance: number;
  onPurchaseClick: () => void;
}

const TokenWallet: React.FC<TokenWalletProps> = ({ balance, onPurchaseClick }) => {
  return (
    <div className="bg-slate-800 rounded-xl p-4 border border-pink-500/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center space-x-2">
          <Wallet className="w-5 h-5 text-pink-400" />
          <span>My Tokens</span>
        </h3>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">{balance.toLocaleString()}</div>
          <div className="text-xs text-white/60">Available Balance</div>
        </div>
      </div>

      <button
        onClick={onPurchaseClick}
        className="w-full bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2"
      >
        <Plus className="w-4 h-4" />
        <span>Buy More Tokens</span>
      </button>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/60">Today's Spending</span>
          <span className="text-pink-400 font-semibold">245 tokens</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/60">This Week</span>
          <span className="text-cyan-400 font-semibold">1,830 tokens</span>
        </div>
      </div>

      <div className="mt-4 bg-gradient-to-r from-yellow-900/20 to-yellow-800/20 border border-yellow-500/20 rounded-lg p-3">
        <div className="flex items-center space-x-2 mb-1">
          <TrendingUp className="w-4 h-4 text-yellow-400" />
          <span className="text-yellow-400 font-semibold text-sm">VIP Status</span>
        </div>
        <p className="text-white/80 text-xs">Spend 500+ tokens this week for 20% bonus on purchases!</p>
      </div>
    </div>
  );
};

export default TokenWallet;