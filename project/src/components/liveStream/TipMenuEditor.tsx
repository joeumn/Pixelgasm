import React, { useState } from 'react';

interface TipMenuEditorProps {
  initialTips: number[];
  onSave: (newTips: number[]) => void;
  onClose: () => void;
}

const TipMenuEditor: React.FC<TipMenuEditorProps> = ({ initialTips, onSave, onClose }) => {
  const [tips, setTips] = useState<number[]>(initialTips);

  const handleTipChange = (index: number, value: string) => {
    const newTips = [...tips];
    const parsed = parseInt(value);
    if (!isNaN(parsed) && parsed > 0) {
      newTips[index] = parsed;
      setTips(newTips);
    }
  };

  const handleAddTip = () => {
    setTips([...tips, 10]);
  };

  const handleRemoveTip = (index: number) => {
    const newTips = tips.filter((_, i) => i !== index);
    setTips(newTips);
  };

  const handleSave = () => {
    // Sort tips ascending before saving
    const sortedTips = [...tips].sort((a, b) => a - b);
    onSave(sortedTips);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-slate-900 rounded-lg p-6 w-96 max-w-full">
        <h2 className="text-white text-xl font-bold mb-4">Edit Tip Menu</h2>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {tips.map((tip, index) => (
            <div key={index} className="flex items-center space-x-2">
              <label htmlFor={`tip-input-${index}`} className="sr-only">Tip amount</label>
              <input
                id={`tip-input-${index}`}
                type="number"
                value={tip}
                onChange={(e) => handleTipChange(index, e.target.value)}
                className="bg-slate-700 text-white px-3 py-1 rounded-lg border border-slate-600 w-full"
                min={1}
                placeholder="Tip amount"
              />
              <button
                onClick={() => handleRemoveTip(index)}
                className="text-red-500 font-bold px-2 py-1 rounded hover:bg-red-600"
                aria-label={`Remove tip amount ${tip}`}
              >
                &times;
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4">
          <button
            onClick={handleAddTip}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Add Tip
          </button>
          <div className="space-x-2">
            <button
              onClick={onClose}
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipMenuEditor;
