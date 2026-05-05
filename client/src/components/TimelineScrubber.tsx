import React, { useEffect } from 'react';
import { usePlaybackStore } from '../stores/playbackStores';

export const TimelineScrubber: React.FC = () => {
  const {
    steps, currentStep, seekToStep, totalSteps,
    isPlaying, togglePlay, speed, setSpeed
  } = usePlaybackStore();

  // 🔄 Auto-Play Logic
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const nextStep = currentStep + 1;
      if (nextStep <= totalSteps) {
        seekToStep(nextStep);
      } else {
        // Stop if we reach the end
        usePlaybackStore.setState({ isPlaying: false });
      }
    }, 2000 / speed); // 2000ms base interval, divided by speed

    return () => clearInterval(interval);
  }, [isPlaying, speed, currentStep, totalSteps, seekToStep]);

  if (!steps.length) return null;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seekToStep(Number(e.target.value));
  };

  return (
    <div className="bg-gray-800 border-t border-gray-700 p-4 space-y-3">

      {/* Controls Row */}
      <div className="flex items-center justify-between">

        {/* Left: Play/Pause & Speed */}
        <div className="flex items-center gap-3">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className={`p-2 rounded-full transition ${isPlaying
              ? 'bg-red-600 hover:bg-red-500 text-white'
              : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
          >
            {isPlaying ? (
              <span className="text-lg">⏸️</span>
            ) : (
              <span className="text-lg">▶️</span>
            )}
          </button>

          {/* Speed Controls */}
          <div className="flex items-center gap-1 bg-gray-700 rounded px-1">
            {[0.5, 1, 2].map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`px-2 py-0.5 text-xs rounded transition ${speed === s
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
                  }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Center: Step Indicator */}
        <div className="text-sm font-medium text-white">
          {currentStep} / {totalSteps}
        </div>

        {/* Right: Ask Question */}
        <button className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded-full flex items-center gap-1">
          ❓ Ask a question
        </button>
      </div>

      {/* Timeline Slider */}
      <div className="relative group">
        <input
          type="range"
          min={1}
          max={totalSteps}
          value={currentStep}
          onChange={handleSliderChange}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:h-3 transition-all"
        />
        {/* Markers */}
        <div className="absolute top-0 left-0 right-0 flex justify-between px-1 pointer-events-none opacity-50">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-gray-400 mt-2" />
          ))}
        </div>
      </div>
    </div>
  );
};