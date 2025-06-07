import React from 'react';
import { Target } from 'lucide-react';

interface GoalProgressProps {
  description: string;
  current: number;
  target: number;
}

const GoalProgress: React.FC<GoalProgressProps> = ({ description, current, target }) => {
  const progress = (current / target) * 100;
  const roundedProgress = Math.round(progress);

  return (
    <div className="bg-slate-800 rounded-xl p-4 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold flex items-center space-x-2">
          <Target className="w-5 h-5 text-pink-400" />
          <span>{description}</span>
        </h3>
        <span className="text-white/60 text-sm">
          {current} / {target} tokens
        </span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-3 mb-2">
        <div className="h-1 bg-slate-600 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-pink-500 to-cyan-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <div className="text-center">
        <span className="text-pink-400 font-semibold">{roundedProgress}% Complete!</span>
      </div>
    </div>
  );
};

export default GoalProgress;
