import { useState, useCallback } from "react";

const KEY = "favorites";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

export function useFavorites() {
  const [favorites, setFavorites] = useState(load);

  const toggle = useCallback((id) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFav = useCallback((id) => favorites.includes(id), [favorites]);

  const remove = useCallback((id) => {
    setFavorites((prev) => {
      const next = prev.filter((f) => f !== id);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { favorites, toggle, isFav, remove };
}
