import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Locale } from '@/schemas';
import {
  resolveGuestFromSearch,
  type ResolvedPersonalization,
} from '@/utils/personalization';

export type AppMode = 'invitation' | 'archive';

export const FOLIO_LEAVES = [
  'welcome',
  'film-schedule',
  'venue-stay',
  'rsvp',
] as const;

export type FolioLeafId = (typeof FOLIO_LEAVES)[number];

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  toggleReducedMotion: () => void;
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  personalization: ResolvedPersonalization;
  selectGuestPreview: (slugOrDefault: string) => void;
  sealOpened: boolean;
  openSeal: () => void;
  closeSeal: () => void;
  bellPulseCount: number;
  ringBrassBell: () => void;
  activeLeaf: FolioLeafId;
  leafDirection: number;
  goToLeaf: (leaf: FolioLeafId) => void;
  nextLeaf: () => void;
  prevLeaf: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = window.localStorage.getItem('living_atlas:reduce_motion');
  if (saved === 'true') return true;
  if (saved === 'false') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function getInitialMode(): AppMode {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'archive') return 'archive';
  }
  if (import.meta.env.VITE_ARCHIVE_MODE === 'true') {
    return 'archive';
  }
  return 'invitation';
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  if (params.get('lang') === 'kn') return 'kn';
  const saved = window.localStorage.getItem('living_atlas:locale');
  return saved === 'kn' ? 'kn' : 'en';
}

function getInitialLeaf(): FolioLeafId {
  if (typeof window === 'undefined') return 'welcome';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if ((FOLIO_LEAVES as readonly string[]).includes(hash)) {
    return hash as FolioLeafId;
  }
  return 'welcome';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);
  const [reducedMotion, setReducedMotionState] = useState<boolean>(
    getInitialReducedMotion
  );
  const [mode, setModeState] = useState<AppMode>(getInitialMode);
  const [searchStr, setSearchStr] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.search : ''
  );
  const [sealOpened, setSealOpened] = useState<boolean>(false);
  const [bellPulseCount, setBellPulseCount] = useState<number>(0);
  const [activeLeaf, setActiveLeaf] = useState<FolioLeafId>(getInitialLeaf);
  const [leafDirection, setLeafDirection] = useState<number>(1);

  const personalization = useMemo(
    () => resolveGuestFromSearch(searchStr),
    [searchStr]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem('living_atlas:locale', locale);
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reducedMotion);
    window.localStorage.setItem(
      'living_atlas:reduce_motion',
      String(reducedMotion)
    );
  }, [reducedMotion]);

  useEffect(() => {
    const onPopState = () => {
      setSearchStr(window.location.search);
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'archive') {
        setModeState('archive');
      } else if (params.get('mode') === 'invitation') {
        setModeState('invitation');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'en' ? 'kn' : 'en'));
  }, []);

  const setReducedMotion = useCallback((val: boolean) => {
    setReducedMotionState(val);
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotionState((prev) => !prev);
  }, []);

  const setMode = useCallback((next: AppMode) => {
    setModeState(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (next === 'archive') {
        url.searchParams.set('mode', 'archive');
      } else {
        url.searchParams.delete('mode');
      }
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const selectGuestPreview = useCallback((slugOrDefault: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.delete('invite');
    if (slugOrDefault === 'default') {
      url.searchParams.delete('guest');
    } else {
      url.searchParams.set('guest', slugOrDefault);
    }
    window.history.replaceState({}, '', url.toString());
    setSearchStr(url.search);
  }, []);

  const ringBrassBell = useCallback(() => {
    setBellPulseCount((c) => c + 1);
    // Subtle synthesized temple brass bell harmonic (non-blocking, user-initiated)
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const freqs = [528, 1056, 1584];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.06 / (idx + 1), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4 - idx * 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.45);
      });
    } catch {
      // Audio playback is optional and gracefully ignored if unavailable
    }
  }, []);

  const openSeal = useCallback(() => {
    setSealOpened(true);
    ringBrassBell();
  }, [ringBrassBell]);

  const closeSeal = useCallback(() => {
    setSealOpened(false);
    setActiveLeaf('welcome');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const goToLeaf = useCallback((leaf: FolioLeafId) => {
    setModeState('invitation');
    setActiveLeaf((prev) => {
      const prevIdx = FOLIO_LEAVES.indexOf(prev);
      const nextIdx = FOLIO_LEAVES.indexOf(leaf);
      setLeafDirection(nextIdx >= prevIdx ? 1 : -1);
      return leaf;
    });
  }, []);

  const nextLeaf = useCallback(() => {
    setActiveLeaf((prev) => {
      const idx = FOLIO_LEAVES.indexOf(prev);
      if (idx >= FOLIO_LEAVES.length - 1) return prev;
      setLeafDirection(1);
      return FOLIO_LEAVES[idx + 1];
    });
  }, []);

  const prevLeaf = useCallback(() => {
    setActiveLeaf((prev) => {
      const idx = FOLIO_LEAVES.indexOf(prev);
      if (idx <= 0) return prev;
      setLeafDirection(-1);
      return FOLIO_LEAVES[idx - 1];
    });
  }, []);

  const value: AppContextValue = {
    locale,
    setLocale,
    toggleLocale,
    reducedMotion,
    setReducedMotion,
    toggleReducedMotion,
    mode,
    setMode,
    personalization,
    selectGuestPreview,
    sealOpened,
    openSeal,
    closeSeal,
    bellPulseCount,
    ringBrassBell,
    activeLeaf,
    leafDirection,
    goToLeaf,
    nextLeaf,
    prevLeaf,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
