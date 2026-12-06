import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCatalogueItemById } from '../data/diagnostics';

interface LabContextValue {
  comparisonIds: string[];
  addToComparison: (id: string) => { added: boolean; reason?: string };
  removeFromComparison: (id: string) => void;
  clearComparison: () => void;
  isInComparison: (id: string) => boolean;
  preselectedBookingIds: string[];
  setPreselectedBookingIds: React.Dispatch<React.SetStateAction<string[]>>;
  addPreselectedBookingId: (id: string) => void;
  preselectedHomeCollectionId: string;
  setPreselectedHomeCollectionId: (id: string) => void;
  preselectedCenterId: string;
  setPreselectedCenterId: (id: string) => void;
  motionPaused: boolean;
  toggleMotionPaused: () => void;
  prefersReducedMotion: boolean;
}

const LabContext = createContext<LabContextValue | undefined>(undefined);

const PREFS_KEY = 'labconnect_ui_prefs_v1';

export function LabProvider({ children }: { children: React.ReactNode }) {
  const [comparisonIds, setComparisonIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.comparisonIds)) {
          return parsed.comparisonIds
            .filter((id: unknown) => typeof id === 'string' && Boolean(getCatalogueItemById(id)))
            .slice(0, 3);
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  const [motionPaused, setMotionPaused] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.motionPaused === 'boolean') return parsed.motionPaused;
      }
    } catch {
      // Ignore storage access errors
    }
    return false;
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  const [preselectedBookingIds, setPreselectedBookingIds] = useState<string[]>([]);
  const [preselectedHomeCollectionId, setPreselectedHomeCollectionId] = useState<string>('');
  const [preselectedCenterId, setPreselectedCenterId] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({ comparisonIds, motionPaused })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [comparisonIds, motionPaused]);

  const addToComparison = useCallback(
    (id: string): { added: boolean; reason?: string } => {
      if (!getCatalogueItemById(id)) {
        return { added: false, reason: 'Item not found in catalogue.' };
      }
      if (comparisonIds.includes(id)) {
        return { added: false, reason: 'Already selected for comparison.' };
      }
      if (comparisonIds.length >= 3) {
        return {
          added: false,
          reason: 'Maximum of 3 items can be compared simultaneously. Remove one item first.',
        };
      }
      setComparisonIds((prev) => [...prev, id]);
      return { added: true };
    },
    [comparisonIds]
  );

  const removeFromComparison = useCallback((id: string) => {
    setComparisonIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearComparison = useCallback(() => {
    setComparisonIds([]);
  }, []);

  const isInComparison = useCallback(
    (id: string) => comparisonIds.includes(id),
    [comparisonIds]
  );

  const addPreselectedBookingId = useCallback((id: string) => {
    setPreselectedBookingIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const toggleMotionPaused = useCallback(() => {
    setMotionPaused((prev) => !prev);
  }, []);

  return (
    <LabContext.Provider
      value={{
        comparisonIds,
        addToComparison,
        removeFromComparison,
        clearComparison,
        isInComparison,
        preselectedBookingIds,
        setPreselectedBookingIds,
        addPreselectedBookingId,
        preselectedHomeCollectionId,
        setPreselectedHomeCollectionId,
        preselectedCenterId,
        setPreselectedCenterId,
        motionPaused,
        toggleMotionPaused,
        prefersReducedMotion,
      }}
    >
      {children}
    </LabContext.Provider>
  );
}

export function useLabContext() {
  const ctx = useContext(LabContext);
  if (!ctx) {
    throw new Error('useLabContext must be used inside LabProvider');
  }
  return ctx;
}
