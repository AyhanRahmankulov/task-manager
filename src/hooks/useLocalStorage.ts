import { useEffect, useState } from 'react';

/**
 * Works like useState, but keeps the value in localStorage
 * so it survives page reloads.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage can be full or unavailable (private mode) — ignore
    }
  }, [key, value]);

  return [value, setValue] as const;
}
