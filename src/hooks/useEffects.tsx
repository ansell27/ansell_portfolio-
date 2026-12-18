import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { getCapabilities } from './capabilities';
import type { Capabilities } from './capabilities';

interface EffectsState {
  /** User preference (persisted). Always false while reduced motion is requested. */
  userOn: boolean;
  /** OS-level "reduce motion" preference. */
  reducedMotion: boolean;
  /** Interaction effects (tilt, magnetic, scramble...) may run. */
  motionOk: boolean;
  /** The WebGL scene may run. */
  sceneOn: boolean;
  caps: Capabilities;
  toggle: () => void;
}

const STORAGE_KEY = 'portfolio-effects-3d';
const EffectsContext = createContext<EffectsState | null>(null);

function readStored(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function EffectsProvider({ children }: { children: ReactNode }) {
  const caps = useMemo(getCapabilities, []);
  const [pref, setPref] = useState(readStored);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = useCallback(() => {
    setPref((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        /* storage unavailable: preference lasts for this visit only */
      }
      return next;
    });
  }, []);

  const value = useMemo<EffectsState>(() => {
    const motionOk = pref && !reducedMotion;
    return {
      userOn: motionOk,
      reducedMotion,
      motionOk,
      sceneOn: motionOk && !caps.lowEnd,
      caps,
      toggle,
    };
  }, [pref, reducedMotion, caps, toggle]);

  return <EffectsContext.Provider value={value}>{children}</EffectsContext.Provider>;
}

export function useEffects(): EffectsState {
  const ctx = useContext(EffectsContext);
  if (!ctx) throw new Error('useEffects must be used inside <EffectsProvider>');
  return ctx;
}
