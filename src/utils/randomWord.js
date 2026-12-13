import { getWordPriority } from './reviewScheduler.js';

/**
 * Selects a random word from `pool` without immediate repetition,
 * avoiding words already seen in `sessionHistory` until the pool is exhausted.
 * Optionally weights selection toward due/difficult words.
 */
export function selectNextWord(
  pool,
  { currentWordId = null, sessionHistory = [], wordProgress = {}, prioritizeReview = true } = {}
) {
  if (!Array.isArray(pool) || pool.length === 0) {
    return null;
  }

  if (pool.length === 1) {
    return pool[0];
  }

  const seenSet = new Set(sessionHistory);
  let candidates = pool.filter((item) => item.id !== currentWordId && !seenSet.has(item.id));

  // If all words in pool have been seen in this session, reset to any word except current
  if (candidates.length === 0) {
    candidates = pool.filter((item) => item.id !== currentWordId);
  }

  if (candidates.length === 0) {
    candidates = pool;
  }

  if (!prioritizeReview) {
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  const now = Date.now();
  const weights = candidates.map((item) => getWordPriority(wordProgress[item.id], now));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  if (totalWeight <= 0) {
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  let threshold = Math.random() * totalWeight;
  for (let i = 0; i < candidates.length; i += 1) {
    threshold -= weights[i];
    if (threshold <= 0) {
      return candidates[i];
    }
  }

  return candidates[candidates.length - 1];
}

export function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
