import React, { useState } from 'react';

interface TipControlsProps {
  userTokens: number;
  onTip: (amount: number) => void;
  tipMenu?: number[];
  onViewTipMenu?: () => void;
  onEditTipMenu?: () => void;
}

const tipPresets = [10, 25, 50, 100, 250, 500];

const TipControls: React.FC<TipControlsProps> = ({ userTokens, onTip, tipMenu, onViewTipMenu, onEditTipMenu }) => {
  const [customTipAmount, setCustomTipAmount] = useState('');

  const handleCustomTip = () => {
    const amount = parseInt(customTipAmount);
    if (amount && userTokens >= amount) {
      onTip(amount);
      setCustomTipAmount('');
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Tip Presets */}
        <div className="flex items-center space-x-2">
          <span className="text-white font-semibold">Quick Tip:</span>
          {(tipMenu ?? tipPresets).map((amount) => (
            <button
              key={amount}
              onClick={() => onTip(amount)}
              disabled={userTokens < amount}
              className={`px-3 py-1 rounded-full text-sm font-semibold transition-all ${
                userTokens >= amount
                  ? 'bg-gradient-to-r from-pink-600 to-pink-500 text-white hover:from-pink-700 hover:to-pink-600'
                  : 'bg-slate-600 text-slate-400 cursor-not-allowed'
              }`}
            >
              {amount}
            </button>
          ))}
          <button
            onClick={onViewTipMenu}
            className="ml-4 text-cyan-400 underline hover:text-cyan-300 cursor-pointer text-sm font-semibold"
            type="button"
          >
            View Tip Menu
          </button>
          {onEditTipMenu && (
            <button
              onClick={onEditTipMenu}
              className="ml-2 text-pink-400 underline hover:text-pink-300 cursor-pointer text-sm font-semibold"
              type="button"
            >
              Edit Tip Menu
            </button>
          )}
        </div>

        {/* Custom Tip */}
        <div className="flex items-center space-x-2">
          <input
            type="number"
            placeholder="Custom amount"
            value={customTipAmount}
            onChange={(e) => setCustomTipAmount(e.target.value)}
            className="bg-slate-700 text-white px-3 py-1 rounded-lg border border-slate-600 focus:border-pink-500 focus:outline-none w-24"
          />
          <button
            onClick={handleCustomTip}
            disabled={!customTipAmount || userTokens < parseInt(customTipAmount)}
            className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white px-4 py-1 rounded-lg font-semibold hover:from-cyan-700 hover:to-cyan-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default TipControls;
