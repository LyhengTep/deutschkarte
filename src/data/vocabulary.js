import nouns from './nouns.json';
import verbs from './verbs.json';
import adjectives from './adjectives.json';
import expressions from './expressions.json';

export const ALL_VOCABULARY = [...nouns, ...verbs, ...adjectives, ...expressions];
export const NOUNS = nouns;
export const VERBS = verbs;
export const ADJECTIVES = adjectives;
export const EXPRESSIONS = expressions;

export const VOCABULARY_MAP = Object.fromEntries(ALL_VOCABULARY.map((item) => [item.id, item]));
