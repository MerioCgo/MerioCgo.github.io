"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";

interface MusicContextValue {
  /** Whether the user wants music playing (persisted). */
  isOn: boolean;
  /** Toggle music on/off. */
  toggle: () => void;
  /** Called once, by the opening screen's "Enter Archive" button. */
  start: () => void;
  /** True once the archive has been entered — music is never played before this. */
  hasEntered: boolean;
}

const MusicContext = createContext<MusicContextValue | null>(null);

const STORAGE_KEY = "akira-archive-music-on";
const VOLUME = 0.18; // deliberately low — ambient, not intrusive

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isOn, setIsOn] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);

  // Read the saved preference once, on mount. No autoplay happens here —
  // this only decides what the toggle should look like once the archive opens.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== null) setIsOn(saved === "true");
    } catch {
      // localStorage unavailable (e.g. private browsing) — fall back to default
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = VOLUME;

    if (hasEntered && isOn) {
      audio.play().catch(() => {
        // Playback can still be blocked by the browser in edge cases —
        // fail silently rather than breaking the experience.
      });
    } else {
      audio.pause();
    }

    if (hasEntered) {
      try {
        window.localStorage.setItem(STORAGE_KEY, String(isOn));
      } catch {
        // ignore
      }
    }
  }, [isOn, hasEntered]);

  const toggle = () => setIsOn((prev) => !prev);
  const start = () => setHasEntered(true);

  return (
    <MusicContext.Provider value={{ isOn, toggle, start, hasEntered }}>
      <audio ref={audioRef} src="/audio/ambient.mp3" loop preload="none" />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return ctx;
}
