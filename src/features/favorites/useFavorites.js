import { useCallback } from "react";
import { useLocaleStorage } from "../../hooks/useLocaleStorage";

export function useFavorites(key) {
  const { value: items, setValue: setItems } = useLocaleStorage([], key);

  const toggleFavorites = useCallback(
    function (quote) {
      setItems((prevItems) => {
        const safePrev = Array.isArray(prevItems) ? prevItems : [];
        const isExist = safePrev.some((item) => item.id === quote.id);

        if (isExist) return safePrev.filter((item) => item.id !== quote.id);

        return [...safePrev, quote];
      });
    },
    [setItems],
  );

  const isFavorite = (id) => items.some((item) => item.id === id);

  return { toggleFavorites, items, isFavorite, setItems };
}
