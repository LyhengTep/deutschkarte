import { useCallback, useMemo } from 'react';
import { useAppState } from '../context/AppStateContext.jsx';
import { VOCABULARY_MAP } from '../data/vocabulary.js';

export function useFavorites() {
  const { state, toggleFavorite } = useAppState();

  const favoriteSet = useMemo(() => new Set(state.favorites), [state.favorites]);

  const isFavorite = useCallback(
    (wordId) => favoriteSet.has(wordId),
    [favoriteSet]
  );

  const favoriteWords = useMemo(
    () => state.favorites.map((id) => VOCABULARY_MAP[id]).filter(Boolean),
    [state.favorites]
  );

  return {
    favoriteIds: state.favorites,
    favoriteWords,
    isFavorite,
    toggleFavorite,
  };
}
