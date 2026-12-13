const STORAGE_KEY = 'deutschkarte_state_v1';

export const getTodayKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const createDefaultState = () => ({
  version: 1,
  dailyGoal: 10,
  favorites: [],
  wordProgress: {}, // { [wordId]: { status, interval, repetitions, nextReview, mistakes, lastReviewed } }
  dailyActivity: {}, // { [YYYY-MM-DD]: { studied: number, known: number, practice: number } }
  recentWordIds: [], // most recent first, max 20
  quizStats: {
    totalQuestions: 0,
    correctAnswers: 0,
    sessionsCompleted: 0,
  },
  articleStats: {
    totalAttempts: 0,
    correctAttempts: 0,
    difficultNounIds: [],
  },
});

export function sanitizeState(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return base;
  }

  const dailyGoal =
    typeof raw.dailyGoal === 'number' && raw.dailyGoal >= 1 && raw.dailyGoal <= 200
      ? Math.round(raw.dailyGoal)
      : base.dailyGoal;

  const favorites = Array.isArray(raw.favorites)
    ? [...new Set(raw.favorites.filter((id) => typeof id === 'string'))]
    : [];

  const wordProgress =
    raw.wordProgress && typeof raw.wordProgress === 'object' && !Array.isArray(raw.wordProgress)
      ? raw.wordProgress
      : {};

  const dailyActivity =
    raw.dailyActivity && typeof raw.dailyActivity === 'object' && !Array.isArray(raw.dailyActivity)
      ? raw.dailyActivity
      : {};

  const recentWordIds = Array.isArray(raw.recentWordIds)
    ? raw.recentWordIds.filter((id) => typeof id === 'string').slice(0, 20)
    : [];

  const quizStats = {
    totalQuestions:
      typeof raw.quizStats?.totalQuestions === 'number' && raw.quizStats.totalQuestions >= 0
        ? raw.quizStats.totalQuestions
        : 0,
    correctAnswers:
      typeof raw.quizStats?.correctAnswers === 'number' && raw.quizStats.correctAnswers >= 0
        ? raw.quizStats.correctAnswers
        : 0,
    sessionsCompleted:
      typeof raw.quizStats?.sessionsCompleted === 'number' && raw.quizStats.sessionsCompleted >= 0
        ? raw.quizStats.sessionsCompleted
        : 0,
  };

  const articleStats = {
    totalAttempts:
      typeof raw.articleStats?.totalAttempts === 'number' && raw.articleStats.totalAttempts >= 0
        ? raw.articleStats.totalAttempts
        : 0,
    correctAttempts:
      typeof raw.articleStats?.correctAttempts === 'number' && raw.articleStats.correctAttempts >= 0
        ? raw.articleStats.correctAttempts
        : 0,
    difficultNounIds: Array.isArray(raw.articleStats?.difficultNounIds)
      ? [...new Set(raw.articleStats.difficultNounIds.filter((id) => typeof id === 'string'))]
      : [],
  };

  return {
    version: 1,
    dailyGoal,
    favorites,
    wordProgress,
    dailyActivity,
    recentWordIds,
    quizStats,
    articleStats,
  };
}

export function loadAppState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return sanitizeState(parsed);
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function parseImportedState(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Invalid backup file format.');
  }
  if (
    !('wordProgress' in parsed) &&
    !('favorites' in parsed) &&
    !('dailyActivity' in parsed)
  ) {
    throw new Error('This file does not appear to be a DeutschKarte backup.');
  }
  return sanitizeState(parsed);
}
