import { create } from 'zustand';
import type { ISnapshot } from '../../../server/src/models/Playback';

interface PlaybackState {
  title: string;
  language: string;
  totalSteps: number;
  steps: ISnapshot[];
  currentStep: number;
  isLoading: boolean;
  error: string | null;

  // New: Playback controls
  isPlaying: boolean;
  speed: number;
  showDiff: boolean;

  setPlayback: (title: string, language: string, steps: ISnapshot[]) => void;
  seekToStep: (step: number) => void;
  togglePlay: () => void;
  setSpeed: (speed: number) => void;
  toggleDiff: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const usePlaybackStore = create<PlaybackState>((set, get) => ({
  title: '',
  language: 'javascript',
  totalSteps: 0,
  steps: [],
  currentStep: 1,
  isLoading: true,
  error: null,
  isPlaying: false,
  speed: 1,
  showDiff: false,

  setPlayback: (title, language, steps) => set({ title, language, steps, totalSteps: steps.length, currentStep: 1, isLoading: false }),
  seekToStep: (step) => set({ currentStep: step, isPlaying: false }), // Pause on manual seek
  togglePlay: () => set({ isPlaying: !get().isPlaying }),
  setSpeed: (speed) => set({ speed }),
  toggleDiff: () => set({ showDiff: !get().showDiff }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
}));