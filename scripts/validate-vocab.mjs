import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateVocabularyDatabase } from '../src/utils/vocabularyValidator.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../src/data');

const files = ['nouns.json', 'verbs.json', 'adjectives.json', 'expressions.json'];
const allEntries = [];

for (const file of files) {
  const fullPath = path.join(dataDir, file);
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing file: ${file}`);
    process.exit(1);
  }
  const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  console.log(`${file}: ${parsed.length} entries`);
  allEntries.push(...parsed);
}

const result = validateVocabularyDatabase(allEntries);

const byCategory = {};
for (const entry of allEntries) {
  byCategory[entry.category] = (byCategory[entry.category] || 0) + 1;
}

console.log('\nCategory distribution:');
for (const [cat, count] of Object.entries(byCategory).sort((a, b) => a[0].localeCompare(b[0]))) {
  console.log(`  ${cat}: ${count}`);
}

console.log(`\nTotal entries: ${result.totalCount}`);

if (!result.valid) {
  console.error(`\nValidation failed with ${result.errors.length} errors:`);
  for (const err of result.errors.slice(0, 20)) {
    console.error(`  [${err.id}] ${err.errors.join('; ')}`);
  }
  process.exit(1);
}

console.log('Validation PASSED: All entries valid and unique.');
