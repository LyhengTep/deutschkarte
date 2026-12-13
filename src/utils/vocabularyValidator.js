import { CATEGORY_MAP } from '../data/categories.js';

const VALID_TYPES = new Set(['noun', 'verb', 'adjective', 'expression']);
const VALID_ARTICLES = new Set(['der', 'die', 'das']);

export function validateVocabularyEntry(entry) {
  const errors = [];

  if (!entry || typeof entry !== 'object') {
    return ['Entry is not an object'];
  }

  const requiredBase = ['id', 'word', 'type', 'level', 'category', 'english', 'example', 'exampleEnglish'];
  for (const field of requiredBase) {
    if (typeof entry[field] !== 'string' || entry[field].trim() === '') {
      errors.push(`Missing or empty "${field}"`);
    }
  }

  if (!VALID_TYPES.has(entry.type)) {
    errors.push(`Invalid type "${entry.type}"`);
  }

  if (!CATEGORY_MAP[entry.category]) {
    errors.push(`Unknown category "${entry.category}"`);
  }

  if (entry.type === 'noun') {
    if (!VALID_ARTICLES.has(entry.article)) {
      errors.push(`Noun "${entry.word}" has invalid article "${entry.article}"`);
    }
    if (typeof entry.plural !== 'string' || entry.plural.trim() === '') {
      errors.push(`Noun "${entry.word}" missing plural`);
    }
  }

  if (entry.type === 'verb') {
    for (const field of ['prateritum', 'partizipII', 'auxiliary']) {
      if (typeof entry[field] !== 'string' || entry[field].trim() === '') {
        errors.push(`Verb "${entry.word}" missing "${field}"`);
      }
    }
    if (typeof entry.reflexive !== 'boolean') {
      errors.push(`Verb "${entry.word}" missing boolean "reflexive"`);
    }
  }

  if (entry.type === 'adjective') {
    for (const field of ['comparative', 'superlative']) {
      if (typeof entry[field] !== 'string' || entry[field].trim() === '') {
        errors.push(`Adjective "${entry.word}" missing "${field}"`);
      }
    }
  }

  if (entry.type === 'expression') {
    if (typeof entry.usage !== 'string' || entry.usage.trim() === '') {
      errors.push(`Expression "${entry.word}" missing "usage"`);
    }
  }

  return errors;
}

export function validateVocabularyDatabase(entries) {
  const errors = [];
  const seenIds = new Set();
  const seenWords = new Set();

  for (const entry of entries) {
    const entryErrors = validateVocabularyEntry(entry);
    if (entryErrors.length > 0) {
      errors.push({ id: entry?.id || 'unknown', errors: entryErrors });
    }

    if (entry?.id) {
      if (seenIds.has(entry.id)) {
        errors.push({ id: entry.id, errors: [`Duplicate ID "${entry.id}"`] });
      }
      seenIds.add(entry.id);
    }

    if (entry?.word && entry?.type) {
      const key = `${entry.type}:${entry.word.trim().toLowerCase()}`;
      if (seenWords.has(key)) {
        errors.push({ id: entry.id, errors: [`Duplicate word "${entry.word}" (${entry.type})`] });
      }
      seenWords.add(key);
    }
  }

  return {
    valid: errors.length === 0,
    totalCount: entries.length,
    errors,
  };
}
