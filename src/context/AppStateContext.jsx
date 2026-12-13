import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createDefaultState,
  getTodayKey,
  loadAppState,
  parseImportedState,
  saveAppState,
} from '../utils/storage.js';
import { recordWordReview } from '../utils/reviewScheduler.js';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [state, setState] = useState(() => loadAppState());

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const toggleFavorite = useCallback((wordId) => {
    setState((prev) => {
      const exists = prev.favorites.includes(wordId);
      const favorites = exists
        ? prev.favorites.filter((id) => id !== wordId)
        : [wordId, ...prev.favorites];
      return { ...prev, favorites };
    });
  }, []);

  const markWordReview = useCallback((wordId, isKnown) => {
    const now = Date.now();
    const todayKey = getTodayKey(new Date(now));

    setState((prev) => {
      const updatedEntry = recordWordReview(prev.wordProgress[wordId], isKnown, now);
      const prevDay = prev.dailyActivity[todayKey] || { studied: 0, known: 0, practice: 0 };
      const nextRecent = [wordId, ...prev.recentWordIds.filter((id) => id !== wordId)].slice(0, 20);

      return {
        ...prev,
        wordProgress: {
          ...prev.wordProgress,
          [wordId]: updatedEntry,
        },
        dailyActivity: {
          ...prev.dailyActivity,
          [todayKey]: {
            studied: prevDay.studied + 1,
            known: prevDay.known + (isKnown ? 1 : 0),
            practice: prevDay.practice + (isKnown ? 0 : 1),
          },
        },
        recentWordIds: nextRecent,
      };
    });
  }, []);

  const setDailyGoal = useCallback((goal) => {
    const parsed = Math.max(1, Math.min(200, Math.round(Number(goal) || 10)));
    setState((prev) => ({ ...prev, dailyGoal: parsed }));
  }, []);

  const recordQuizResult = useCallback((correctCount, totalCount) => {
    setState((prev) => ({
      ...prev,
      quizStats: {
        totalQuestions: prev.quizStats.totalQuestions + totalCount,
        correctAnswers: prev.quizStats.correctAnswers + correctCount,
        sessionsCompleted: prev.quizStats.sessionsCompleted + 1,
      },
    }));
  }, []);

  const recordArticleAttempt = useCallback((nounId, isCorrect) => {
    setState((prev) => {
      const difficult = new Set(prev.articleStats.difficultNounIds);
      if (!isCorrect) {
        difficult.add(nounId);
      } else {
        difficult.delete(nounId);
      }
      return {
        ...prev,
        articleStats: {
          totalAttempts: prev.articleStats.totalAttempts + 1,
          correctAttempts: prev.articleStats.correctAttempts + (isCorrect ? 1 : 0),
          difficultNounIds: [...difficult],
        },
      };
    });
  }, []);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback((jsonText) => {
    const next = parseImportedState(jsonText);
    setState(next);
    return next;
  }, []);

  const resetProgress = useCallback(() => {
    setState(createDefaultState());
  }, []);

  return (
    <AppStateContext.Provider
      value={{
        state,
        toggleFavorite,
        markWordReview,
        setDailyGoal,
        recordQuizResult,
        recordArticleAttempt,
        exportProgressJson,
        importProgressJson,
        resetProgress,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
