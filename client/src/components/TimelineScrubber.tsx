import React, { useEffect } from 'react';
import { usePlaybackStore } from '../stores/playbackStores';

export const TimelineScrubber: React.FC = () => {
  const { steps, currentStep, seekToStep, totalSteps, isPlaying, togglePlay, speed, setSpeed } = usePlaybackStore();

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      const next = currentStep + 1;
      if (next <= totalSteps) seekToStep(next);
      else usePlaybackStore.setState({ isPlaying: false });
    }, 1500 / speed);
    return () => clearInterval(interval);
  }, [isPlaying, speed, currentStep, totalSteps]);

  if (!steps.length) return null;

  return (
    <div className="h-20 border-t border-surface-800 bg-surface-900 px-6 flex items-center gap-6">
      
      {/* Controls Left */}
      <div className="flex items-center gap-3">
        <button onClick={togglePlay} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isPlaying ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-accent-blue text-white hover:bg-blue-500 shadow-glow'}`}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        
        <div className="flex bg-surface-950 rounded-lg p-1 border border-surface-800">
          {[0.5, 1, 2].map(s => (
            <button key={s} onClick={() => setSpeed(s)} className={`px-3 py-1 text-xs rounded-md transition ${speed === s ? 'bg-surface-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}>
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Slider Center */}
      <div className="flex-1 flex items-center gap-4">
        <input
          type="range" min={1} max={totalSteps} value={currentStep}
          onChange={(e) => seekToStep(Number(e.target.value))}
          className="w-full h-1.5 bg-surface-800 rounded-lg appearance-none cursor-pointer accent-accent-blue hover:h-2 transition-all"
        />
        <span className="text-xs font-mono text-slate-400 w-12 text-right">{currentStep}/{totalSteps}</span>
      </div>

      {/* Right Action */}
      <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-surface-800 hover:bg-surface-700 text-slate-300 text-xs font-medium rounded-lg transition border border-surface-700">
        <span>❓</span> Ask AI Tutor
      </button>
    </div>
  );
};