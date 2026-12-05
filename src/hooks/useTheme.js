import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'advanmind-theme';

function systemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'dark' || stored === 'light' ? stored : null;
  } catch {
    return null;
  }
}

/**
 * Dark / light theme with system-preference detection.
 * The first visit follows the OS setting; an explicit toggle is persisted.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(() => readStoredTheme() || systemTheme());
  const [isExplicit, setIsExplicit] = useState(() => Boolean(readStoredTheme()));

  // Reflect the theme on <html> and keep the browser chrome colour in sync.
  useEffect(() => {
    const root = document.documentElement;
    const dark = theme === 'dark';
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#020A13' : '#F2F8F8');

    if (isExplicit) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        /* storage unavailable — theme still applies for this session */
      }
    }
  }, [theme, isExplicit]);

  // Follow the OS until the visitor makes an explicit choice.
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      if (!isExplicit) setTheme(event.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, [isExplicit]);

  const toggleTheme = useCallback(() => {
    setIsExplicit(true);
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, isDark: theme === 'dark', toggleTheme };
}
