import React from 'react';
import { Lock } from 'lucide-react';

interface PrivateShowModalProps {
  rate: number;
  onClose: () => void;
  onRequestShow: () => void;
  canRequest: boolean;
}

const PrivateShowModal: React.FC<PrivateShowModalProps> = ({ rate, onClose, onRequestShow, canRequest }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-2xl p-6 max-w-md w-full border border-pink-500/20">
        <h3 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2">
          <Lock className="w-6 h-6 text-purple-400" />
          <span>Private Show Request</span>
        </h3>
        <div className="space-y-4">
          <div className="bg-slate-700 rounded-lg p-4">
            <p className="text-white/80 mb-2">Rate: <span className="text-pink-400 font-semibold">{rate} tokens/minute</span></p>
            <p className="text-white/80 mb-2">Minimum duration: <span className="text-cyan-400 font-semibold">5 minutes</span></p>
            <p className="text-white/80">Total cost: <span className="text-yellow-400 font-semibold">{rate * 5} tokens</span></p>
          </div>
          <textarea
            placeholder="Add a special request for your private show..."
            className="w-full bg-slate-700 text-white p-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none resize-none"
            rows={3}
          />
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 bg-slate-600 text-white py-3 rounded-lg font-semibold hover:bg-slate-500 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onRequestShow}
              disabled={!canRequest}
              className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Request Show
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivateShowModal;
