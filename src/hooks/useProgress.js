import { useMemo } from 'react';
import { useAppState } from '../context/AppStateContext.jsx';
import { ALL_VOCABULARY, VOCABULARY_MAP } from '../data/vocabulary.js';
import { CATEGORIES } from '../data/categories.js';
import { getTodayKey } from '../utils/storage.js';
import { calculateStreak, isWordDue } from '../utils/reviewScheduler.js';

export function useProgress() {
  const {
    state,
    markWordReview,
    setDailyGoal,
    recordQuizResult,
    recordArticleAttempt,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useAppState();

  const stats = useMemo(() => {
    const todayKey = getTodayKey();
    const todayData = state.dailyActivity[todayKey] || { studied: 0, known: 0, practice: 0 };
    const now = Date.now();

    let totalStudiedWords = 0;
    let knownWords = 0;
    let learningWords = 0;
    let dueWords = 0;

    const dueList = [];

    for (const word of ALL_VOCABULARY) {
      const entry = state.wordProgress[word.id];
      if (!entry) continue;
      totalStudiedWords += 1;
      if (entry.status === 'known') {
        knownWords += 1;
      } else if (entry.status === 'learning') {
        learningWords += 1;
      }
      if (isWordDue(entry, now)) {
        dueWords += 1;
        dueList.push({ word, entry });
      }
    }

    dueList.sort((a, b) => (b.entry.mistakes || 0) - (a.entry.mistakes || 0));

    const categoryProgress = CATEGORIES.map((cat) => {
      const wordsInCat = ALL_VOCABULARY.filter((w) => w.category === cat.id);
      let catKnown = 0;
      let catStudied = 0;
      for (const w of wordsInCat) {
        const entry = state.wordProgress[w.id];
        if (entry) {
          catStudied += 1;
          if (entry.status === 'known') catKnown += 1;
        }
      }
      return {
        ...cat,
        total: wordsInCat.length,
        studied: catStudied,
        known: catKnown,
      };
    });

    const recentWords = state.recentWordIds
      .map((id) => VOCABULARY_MAP[id])
      .filter(Boolean);

    const quizAccuracy =
      state.quizStats.totalQuestions > 0
        ? Math.round((state.quizStats.correctAnswers / state.quizStats.totalQuestions) * 100)
        : 0;

    const articleAccuracy =
      state.articleStats.totalAttempts > 0
        ? Math.round((state.articleStats.correctAttempts / state.articleStats.totalAttempts) * 100)
        : 0;

    return {
      dailyGoal: state.dailyGoal,
      studiedToday: todayData.studied,
      knownToday: todayData.known,
      practiceToday: todayData.practice,
      totalWords: ALL_VOCABULARY.length,
      totalStudiedWords,
      knownWords,
      learningWords,
      dueWords,
      streak: calculateStreak(state.dailyActivity),
      quizStats: state.quizStats,
      quizAccuracy,
      articleStats: state.articleStats,
      articleAccuracy,
      categoryProgress,
      recentWords,
      recommendedReviewWords: dueList.slice(0, 6).map((item) => item.word),
      dailyActivity: state.dailyActivity,
      wordProgress: state.wordProgress,
    };
  }, [state]);

  return {
    ...stats,
    markWordReview,
    setDailyGoal,
    recordQuizResult,
    recordArticleAttempt,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
