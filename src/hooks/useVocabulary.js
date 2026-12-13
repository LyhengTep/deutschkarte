import { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_VOCABULARY } from '../data/vocabulary.js';
import { useAppState } from '../context/AppStateContext.jsx';
import { selectNextWord } from '../utils/randomWord.js';
import { isWordDue } from '../utils/reviewScheduler.js';

export function useVocabulary(initialOptions = {}) {
  const { state, markWordReview } = useAppState();

  const [category, setCategory] = useState(initialOptions.category || 'all');
  const [wordType, setWordType] = useState(initialOptions.wordType || 'all');
  const [direction, setDirection] = useState(initialOptions.direction || 'de-en');
  const [onlyFavorites, setOnlyFavorites] = useState(Boolean(initialOptions.onlyFavorites));
  const [onlyReview, setOnlyReview] = useState(Boolean(initialOptions.onlyReview));

  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const filteredPool = useMemo(() => {
    const favSet = new Set(state.favorites);
    const now = Date.now();

    return ALL_VOCABULARY.filter((word) => {
      if (category !== 'all' && word.category !== category) return false;
      if (wordType !== 'all' && word.type !== wordType) return false;
      if (onlyFavorites && !favSet.has(word.id)) return false;
      if (onlyReview) {
        const entry = state.wordProgress[word.id];
        if (!entry || (entry.status !== 'learning' && !isWordDue(entry, now))) {
          return false;
        }
      }
      return true;
    });
  }, [category, wordType, onlyFavorites, onlyReview, state.favorites, state.wordProgress]);

  // Initialize or reset session when filteredPool changes
  useEffect(() => {
    if (filteredPool.length === 0) {
      setHistory([]);
      setHistoryIndex(-1);
      return;
    }

    const currentId = history[historyIndex]?.id;
    const stillInPool = currentId && filteredPool.some((w) => w.id === currentId);
    if (stillInPool) return;

    const first = selectNextWord(filteredPool, {
      wordProgress: state.wordProgress,
      prioritizeReview: true,
    });
    if (first) {
      setHistory([first]);
      setHistoryIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredPool]);

  const currentWord = historyIndex >= 0 ? history[historyIndex] || null : null;

  const nextWord = useCallback(() => {
    if (filteredPool.length === 0) return;

    // If we stepped back in history, step forward first
    if (historyIndex < history.length - 1) {
      setHistoryIndex((i) => i + 1);
      return;
    }

    const recentIds = history.slice(-filteredPool.length).map((w) => w.id);
    const chosen = selectNextWord(filteredPool, {
      currentWordId: currentWord?.id || null,
      sessionHistory: recentIds,
      wordProgress: state.wordProgress,
      prioritizeReview: true,
    });

    if (chosen) {
      setHistory((prev) => [...prev, chosen]);
      setHistoryIndex((prev) => prev + 1);
    }
  }, [filteredPool, historyIndex, history, currentWord, state.wordProgress]);

  const prevWord = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex((i) => i - 1);
    }
  }, [historyIndex]);

  const markKnownAndNext = useCallback(() => {
    if (!currentWord) return;
    markWordReview(currentWord.id, true);
    nextWord();
  }, [currentWord, markWordReview, nextWord]);

  const markPracticeAndNext = useCallback(() => {
    if (!currentWord) return;
    markWordReview(currentWord.id, false);
    nextWord();
  }, [currentWord, markWordReview, nextWord]);

  return {
    category,
    setCategory,
    wordType,
    setWordType,
    direction,
    setDirection,
    onlyFavorites,
    setOnlyFavorites,
    onlyReview,
    setOnlyReview,
    filteredPool,
    poolCount: filteredPool.length,
    currentWord,
    currentWordProgress: currentWord ? state.wordProgress[currentWord.id] || null : null,
    canGoPrev: historyIndex > 0,
    nextWord,
    prevWord,
    markKnownAndNext,
    markPracticeAndNext,
    sessionPosition: historyIndex + 1,
  };
}
