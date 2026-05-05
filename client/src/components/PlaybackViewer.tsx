import React, { useEffect, useCallback } from 'react';
import { usePlaybackStore } from '../stores/playbackStores';
import { api } from '../lib/api';
import { CodeEditor } from './CodeEditor';
import { TimelineScrubber } from './TimelineScrubber';
import { EnhancedSidebar } from '../components/EnhancedSidebar';

export const PlaybackViewer: React.FC<{ slug: string }> = ({ slug }) => {
  const {
    setPlayback, seekToStep, setLoading, setError,
    currentStep, totalSteps, steps
  } = usePlaybackStore();

  // Fetch timeline data
  useEffect(() => {
    const fetchPlayback = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/playbacks/${slug}/timeline`);
        setPlayback(data.playback.title, data.playback.language, data.steps);
      } catch (err) {
        setError('Failed to load playback. Is the server running?');
      } finally {
        setLoading(false);
      }
    };
    fetchPlayback();
  }, [slug, setPlayback, setLoading, setError]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        seekToStep(Math.max(1, currentStep - 1));
        break;
      case 'ArrowRight':
        e.preventDefault();
        seekToStep(Math.min(totalSteps, currentStep + 1));
        break;
    }
  }, [currentStep, totalSteps, seekToStep]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (usePlaybackStore.getState().isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <div className="animate-pulse">Loading playback...</div>
      </div>
    );
  }

  if (usePlaybackStore.getState().error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-red-400">
        ⚠️ {usePlaybackStore.getState().error}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white overflow-hidden">
      {/* Top Bar: Title & Step Counter */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <h1 className="text-sm font-semibold text-gray-300">
          {usePlaybackStore.getState().title}
        </h1>
        <div className="text-xs text-gray-400">
          Step {currentStep} / {totalSteps}
        </div>
      </div>

      {/* Main Content Area: Sidebar + Editor */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Comments & File System */}
        <EnhancedSidebar />

        {/* Center: Code Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* File Tabs Bar */}
          <div className="flex items-center bg-gray-800 border-b border-gray-700 px-2">
            <div className="px-3 py-1.5 bg-gray-900 border-t-2 border-blue-500 text-sm text-white">
              📄 {steps.find(s => s.stepNumber === currentStep)?.fileName || 'app.js'}
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1">
            <CodeEditor />
          </div>
        </div>
      </div>

      {/* Bottom: Timeline Controls */}
      <TimelineScrubber />
    </div>
  );
};