import { useSyncExternalStore, useCallback } from "react";

// Use this inside your useFavorites hook instead of a standard useState
export function useLocaleStorage(initialValue, key) {
  // 1. Listen for changes (cross-tab and same-window)
  const subscribe = useCallback((callback) => {
    window.addEventListener("storage", callback); // Other tabs
    window.addEventListener("local-storage-update", callback); // Same tab
    return () => {
      window.removeEventListener("storage", callback);
      window.removeEventListener("local-storage-update", callback);
    };
  }, []);

  // 2. Read the data
  const getSnapshot = () => {
    const item = localStorage.getItem(key);
    return item ? item : JSON.stringify(initialValue);
  };

  const store = useSyncExternalStore(subscribe, getSnapshot);
  const value = JSON.parse(store);

  // 3. Write the data
  const setValue = useCallback(
    (newValue) => {
      const nextValue =
        typeof newValue === "function" ? newValue(value) : newValue;
      localStorage.setItem(key, JSON.stringify(nextValue));

      // Manually trigger the event so THIS window knows to re-render
      window.dispatchEvent(new Event("local-storage-update"));
    },
    [key, value],
  );

  return { value, setValue };
}
