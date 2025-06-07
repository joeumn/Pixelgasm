import React from 'react';

interface TipMenuItem {
  amount: number;
  description: string;
}

interface TipMenuPopupProps {
  tipMenu: TipMenuItem[];
  onClose: () => void;
}

const TipMenuPopup: React.FC<TipMenuPopupProps> = ({ tipMenu, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-slate-900 rounded-lg p-6 w-96 max-w-full">
        <h2 className="text-white text-xl font-bold mb-4">Tip Menu</h2>
        <ul className="space-y-3 max-h-64 overflow-y-auto">
          {tipMenu.map((item, index) => (
            <li key={index} className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-white">{item.description}</span>
              <span className="text-pink-400 font-semibold">{item.amount} tokens</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default TipMenuPopup;
