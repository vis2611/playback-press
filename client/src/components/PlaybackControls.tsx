import React from 'react';
import { Play, Pause, Split } from 'lucide-react'; // Install: npm i lucide-react
import { usePlaybackStore } from '../stores/playbackStores';

export const PlaybackControls: React.FC = () => {
  const { isPlaying, speed, showDiff, togglePlay, setSpeed, toggleDiff } = usePlaybackStore();

  return (
    <div className="flex items-center gap-4 px-4 py-2 bg-gray-800 border-b border-gray-700">
      <button
        onClick={togglePlay}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
          isPlaying ? 'bg-red-600 hover:bg-red-500 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'
        }`}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        {isPlaying ? 'Pause' : 'Play'}
      </button>

      <div className="flex items-center gap-2 text-sm text-gray-300">
        <span>Speed:</span>
        {[0.5, 1, 1.5, 2].map((s) => (
          <button
            key={s}
            onClick={() => setSpeed(s)}
            className={`px-2 py-1 rounded transition ${
              speed === s ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {s}x
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={toggleDiff}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition ${
            showDiff ? 'bg-purple-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
          }`}
        >
          <Split size={16} />
          {showDiff ? 'Show Full Code' : 'Show Changes'}
        </button>
      </div>
    </div>
  );
};