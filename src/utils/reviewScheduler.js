import { getTodayKey } from './storage.js';

const INTERVAL_DAYS = [1, 3, 7, 14, 30];
const DAY_MS = 24 * 60 * 60 * 1000;
const RETRY_DELAY_MS = 10 * 60 * 1000;

export function recordWordReview(prevEntry, isKnown, now = Date.now()) {
  const prev = prevEntry || {};
  const prevMistakes = prev.mistakes || 0;

  if (!isKnown) {
    return {
      status: 'learning',
      interval: 0,
      repetitions: 0,
      nextReview: now + RETRY_DELAY_MS,
      mistakes: prevMistakes + 1,
      lastReviewed: now,
    };
  }

  const repetitions = (prev.repetitions || 0) + 1;
  const intervalIndex = Math.min(repetitions - 1, INTERVAL_DAYS.length - 1);
  const interval = INTERVAL_DAYS[intervalIndex];

  return {
    status: repetitions >= 2 ? 'known' : 'learning',
    interval,
    repetitions,
    nextReview: now + interval * DAY_MS,
    mistakes: prevMistakes,
    lastReviewed: now,
  };
}

export function isWordDue(entry, now = Date.now()) {
  if (!entry) return false;
  if (entry.status === 'learning' && (!entry.nextReview || entry.nextReview <= now)) {
    return true;
  }
  return typeof entry.nextReview === 'number' && entry.nextReview <= now;
}

export function getWordPriority(entry, now = Date.now()) {
  if (!entry) return 1; // unseen word
  const mistakes = entry.mistakes || 0;
  if (entry.status === 'learning') {
    const overdueFactor = entry.nextReview && entry.nextReview <= now ? 3 : 1;
    return 4 + overdueFactor + Math.min(mistakes, 5);
  }
  if (typeof entry.nextReview === 'number' && entry.nextReview <= now) {
    return 3 + Math.min(mistakes, 3);
  }
  return 0.2; // already known and not due yet
}

export function calculateStreak(dailyActivity) {
  if (!dailyActivity || typeof dailyActivity !== 'object') return 0;

  let streak = 0;
  const cursor = new Date();
  const todayKey = getTodayKey(cursor);

  // If today has no activity yet, check starting from yesterday
  if (!dailyActivity[todayKey] || dailyActivity[todayKey].studied <= 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const key = getTodayKey(cursor);
    const day = dailyActivity[key];
    if (day && day.studied > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
