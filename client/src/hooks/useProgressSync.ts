import { useEffect, useRef, useCallback } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { usePlaybackStore } from '../stores/playbackStores';
import { api } from '../lib/api';

export const useProgressSync = (slug: string) => {
  const { isSignedIn } = useAuth();
  const { currentStep } = usePlaybackStore();
  const timerRef = useRef<NodeJS.Timeout>();

  // Debounced sync to avoid spamming DB on every step change
  const syncProgress = useCallback(async (step: number) => {
    if (!isSignedIn) return;
    try {
      await api.post('/progress/update', { slug, step });
    } catch (err) {
      console.warn('Progress sync failed:', err);
    }
  }, [slug, isSignedIn]);

  useEffect(() => {
    if (!isSignedIn || !slug) return;

    // Clear existing timer
    if (timerRef.current) clearTimeout(timerRef.current);

    // Wait 1.5s after last step change before syncing
    timerRef.current = setTimeout(() => {
      syncProgress(currentStep);
    }, 1500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentStep, slug, isSignedIn, syncProgress]);
};