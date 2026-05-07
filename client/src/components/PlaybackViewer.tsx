import React, { useEffect, useCallback } from 'react';
import { usePlaybackStore } from '../stores/playbackStores';
import { api } from '../lib/api';
import { CodeEditor } from './CodeEditor';
import { TimelineScrubber } from './TimelineScrubber';
import { EnhancedSidebar } from './EnhancedSidebar';

export const PlaybackViewer: React.FC<{ slug: string }> = ({ slug }) => {
  const { setPlayback, seekToStep, setLoading, setError, currentStep, totalSteps, steps } = usePlaybackStore();
  const { isLoading, error, title } = usePlaybackStore();

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/playbacks/${slug}/timeline`);
        setPlayback(data.playback.title, data.playback.language, data.steps);
      } catch (err) { setError('Failed to load playback.'); }
      finally { setLoading(false); }
    };
    fetch();
  }, [slug]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'ArrowLeft') seekToStep(Math.max(1, currentStep - 1));
    if (e.key === 'ArrowRight') seekToStep(Math.min(totalSteps, currentStep + 1));
  }, [currentStep, totalSteps, seekToStep]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (isLoading) return <div className="flex items-center justify-center h-screen bg-surface-950"><div className="animate-spin h-8 w-8 border-4 border-accent-blue border-t-transparent rounded-full" /></div>;
  if (error) return <div className="flex items-center justify-center h-screen bg-surface-950 text-red-400">{error}</div>;

  const currentFile = steps.find(s => s.stepNumber === currentStep)?.fileName || 'app.js';

  return (
    <div className="flex flex-col h-screen bg-surface-950 text-white fade-in">
      {/* Top Bar */}
      <header className="h-14 border-b border-surface-800 flex items-center justify-between px-6 bg-surface-900/50 backdrop-blur">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-semibold text-slate-200">{title}</h1>
          <span className="text-xs px-2 py-0.5 bg-surface-800 rounded text-slate-400">
            Step {currentStep} / {totalSteps}
          </span>
        </div>
        <div className="text-xs text-slate-500 font-mono"> {currentFile}</div>
      </header>

      {/* Main Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <EnhancedSidebar />
        
        {/* Editor */}
        <div className="flex-1 flex flex-col min-w-0 border-l border-surface-800">
          <CodeEditor />
        </div>
      </div>

      {/* Timeline */}
      <TimelineScrubber />
    </div>
  );
};