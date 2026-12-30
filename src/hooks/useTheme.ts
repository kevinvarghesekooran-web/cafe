'use client';

import { useCallback, useEffect, useState } from 'react';
import { APP_CONFIG } from '@/lib/config';
import { ThemeMode } from '@/lib/types';

// Persistent light/dark theme toggle hook (corresponding to temp/js/theme.js)
export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    let saved: ThemeMode = 'dark';
    try {
      const value = window.localStorage.getItem(APP_CONFIG.themeStorageKey);
      if (value === 'light' || value === 'dark') saved = value;
    } catch {
      // Ignore storage access errors
    }
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem(APP_CONFIG.themeStorageKey, next);
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
