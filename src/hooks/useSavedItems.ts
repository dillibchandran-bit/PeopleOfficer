import { useCallback, useEffect, useState } from 'react';
import { SavedItem } from '../types/hr';

const STORAGE_KEY = 'peopleofficer_saved_toolkit_v1';

export function useSavedItems() {
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedItems]);

  const isSaved = useCallback(
    (id: string) => savedItems.some((item) => item.id === id),
    [savedItems]
  );

  const toggleSave = useCallback((item: Omit<SavedItem, 'savedAt'>) => {
    setSavedItems((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) {
        return prev.filter((i) => i.id !== item.id);
      }
      return [{ ...item, savedAt: new Date().toISOString().slice(0, 10) }, ...prev];
    });
  }, []);

  const removeSaved = useCallback((id: string) => {
    setSavedItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearSaved = useCallback(() => {
    setSavedItems([]);
  }, []);

  return {
    savedItems,
    isSaved,
    toggleSave,
    removeSaved,
    clearSaved,
  };
}
