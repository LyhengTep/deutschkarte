# DeutschKarte – Project Knowledge Base

Version: 1.0  
Project: DeutschKarte  
Purpose: German B1 Vocabulary Learning  
Exam Focus: telc Deutsch B1  
Primary Language: German  
Translation Language: English  
Platform: Responsive Web Application  
Hosting: GitHub Pages

---

# 1. PROJECT OVERVIEW

DeutschKarte is a lightweight, modern German vocabulary learning application designed for learners preparing for the standard telc Deutsch B1 examination.

The application helps learners build vocabulary through:

- Interactive flashcards.
- German-English translations.
- English-German practice.
- German noun article training.
- Verb conjugation.
- Grammar exercises.
- Multiple-choice quizzes.
- Exam-oriented vocabulary.
- Redemittel (useful German expressions).
- Progress tracking.
- Spaced repetition.

The application is designed to work without a backend, account registration, or paid services.

All learning data is stored locally in JSON files and LocalStorage.

## Main Product Principle

Learn German vocabulary in context, remember it through repetition, and prepare confidently for telc Deutsch B1.

---

# 2. TARGET AUDIENCE

Primary users:

- People learning German at B1 level.
- Learners preparing for telc Deutsch B1.
- People who want to improve everyday German vocabulary.
- Learners who need to improve German grammar and word usage.

The application assumes that users already have basic German knowledge and want to develop intermediate vocabulary and communication skills.

---

# 3. EXAM CONTEXT

The application focuses on the standard telc Deutsch B1 examination.

The main examination skills are:

1. Lesen – Reading
2. Hören – Listening
3. Schreiben – Writing
4. Sprechen – Speaking

Sprachbausteine exercises should also be included as a vocabulary and grammar practice feature.

The application must distinguish between:

- General B1 vocabulary.
- Vocabulary useful for exam preparation.
- Grammar and word combinations.
- Useful expressions for speaking and writing.

IMPORTANT:

DeutschKarte is an independent learning application.

Never claim that its vocabulary database is an official telc vocabulary list.

Never present generated exercises as official telc examination questions.

Use original practice exercises inspired by general B1 language requirements.

---

# 4. PRODUCT FEATURES

## 4.1 Home Dashboard

The dashboard should display:

- Welcome message.
- Daily learning goal.
- Words studied today.
- Total words studied.
- Known words.
- Words to review.
- Learning progress.
- Random word of the day.
- Recently studied words.
- Start Learning button.
- Start Quiz button.

Default daily goal: 10 words.

## 4.2 Flashcards

Flashcards are the central feature.

Front:
- German word.
- Article for nouns.
- Word type.
- B1 level.

Back:
- English translation.
- Plural form.
- Grammar information.
- German example sentence.
- English example translation.

Actions:
- Flip card.
- Previous word.
- Next word.
- Mark Known.
- Mark Need Practice.
- Add Favorite.

Support two directions:

- German → English.
- English → German.

Avoid immediate repetition of recently displayed words.

## 4.3 Quiz

Support:
- German to English.
- English to German.
- Sentence completion.
- Synonyms.
- Vocabulary in context.

Each question should have four possible answers.

Show immediate feedback and a final score.

## 4.4 Article Training

Practice:
- der
- die
- das

Show the correct article, English translation, and plural after answering.

Track article accuracy.

## 4.5 Exam Practice

Organize exercises into:

- Lesen.
- Hören.
- Schreiben.
- Sprechen.
- Sprachbausteine.

Focus on vocabulary, useful expressions, sentence completion, and contextual understanding.

## 4.6 Favorites

Users can:
- Save words.
- Remove words.
- Search saved words.
- Filter by category.
- Practice favorite words.

## 4.7 Progress

Track:
- Words studied.
- Known words.
- Difficult words.
- Quiz accuracy.
- Article accuracy.
- Daily activity.
- Category progress.
- Learning streak.

## 4.8 Data Backup

Provide:
- Export progress as JSON.
- Import previously exported progress.
- Validation before importing.
- Protection against invalid backup files.

---

# 5. VOCABULARY KNOWLEDGE

The initial target is 500 carefully selected German B1 vocabulary entries.

Vocabulary should be relevant to everyday communication and standard telc B1 preparation.

Suggested categories:

| ID | Category | German |
|---|---|---|
| 1 | Work | Arbeit und Beruf |
| 2 | Family | Familie und Beziehungen |
| 3 | Health | Gesundheit |
| 4 | Travel | Reisen und Verkehr |
| 5 | Housing | Wohnen |
| 6 | Education | Bildung und Lernen |
| 7 | Environment | Umwelt |
| 8 | Shopping | Einkaufen und Konsum |
| 9 | Leisure | Freizeit |
| 10 | Communication | Kommunikation |
| 11 | Society | Gesellschaft |
| 12 | Daily life | Alltag |
| 13 | Expressions | Redemittel |

Vocabulary should include a balance of:

- Nouns.
- Verbs.
- Adjectives.
- Adverbs where appropriate.
- Prepositions and connectors.
- Reflexive verbs.
- Verb-preposition combinations.
- Common expressions.

Do not add vocabulary simply to increase the database size.

Every entry must be linguistically correct and useful.

---

# 6. GERMAN LANGUAGE RULES

This section is especially important.

Antigravity must follow these rules when creating or modifying vocabulary data.

## 6.1 Nouns

Every noun must include:

- Correct German spelling.
- Correct article.
- Correct plural.
- English translation.
- German example sentence.
- English example translation.

Always store nouns without their article in the base `word` field if the article has its own field.

Example:

{
  "id": "noun_001",
  "word": "Erfahrung",
  "type": "noun",
  "article": "die",
  "plural": "Erfahrungen",
  "english": "experience"
}

Display the combined form in the UI:

die Erfahrung

Never guess German articles or plural forms.

## 6.2 Verbs

Every verb should include:

- Infinitive.
- English meaning.
- Präteritum.
- Partizip II.
- Auxiliary verb.
- Reflexive information.
- Example sentence.

Example:

{
  "id": "verb_001",
  "word": "sich entscheiden",
  "type": "verb",
  "english": "to decide",
  "prateritum": "entschied sich",
  "partizipII": "entschieden",
  "auxiliary": "haben",
  "reflexive": true
}

For important verbs, include prepositions and their cases.

Examples:

- warten auf + Akkusativ
- sich interessieren für + Akkusativ
- teilnehmen an + Dativ
- sich kümmern um + Akkusativ

## 6.3 Adjectives

Include:

- Base form.
- English meaning.
- Comparative.
- Superlative.
- Example sentence.

Example:

zuverlässig – reliable  
zuverlässiger – more reliable  
am zuverlässigsten – most reliable

## 6.4 Expressions

Expressions must include:

- German expression.
- English meaning.
- Usage context.
- Example sentence.
- English translation.

Examples:

Meiner Meinung nach – In my opinion.

Das hängt davon ab – It depends.

Ich schlage vor, dass ... – I suggest that ...

Ich bin damit einverstanden – I agree with that.

---

# 7. VOCABULARY DATA ARCHITECTURE

Keep vocabulary data separate from React components.

Suggested structure:

src/data/

- nouns.json
- verbs.json
- adjectives.json
- expressions.json
- exercises.json
- categories.json

Every vocabulary entry must have a unique ID.

Use a consistent schema for each word type.

Use stable category IDs rather than translated category names as identifiers.

Recommended category ID examples:

- arbeit
- familie
- gesundheit
- reisen
- wohnen
- bildung
- umwelt
- einkaufen
- freizeit
- kommunikation
- gesellschaft
- alltag
- redemittel

Create a validation utility that checks:

- Missing IDs.
- Duplicate IDs.
- Missing translations.
- Missing examples.
- Invalid word types.
- Invalid categories.
- Missing noun articles.
- Missing noun plurals.
- Missing verb forms.

Do not silently accept invalid vocabulary entries.

---

# 8. LEARNING METHODOLOGY

DeutschKarte should encourage active recall.

The learning cycle:

1. Display a German word.
2. Let the learner think about its meaning.
3. Reveal the English translation.
4. Show grammar information.
5. Show a German example sentence.
6. Mark as Known or Need Practice.
7. Continue to the next word.

Use spaced repetition to prioritize difficult vocabulary.

Suggested learning statuses:

- New.
- Learning.
- Known.
- Review.

Incorrect answers should result in earlier reviews.

Repeated successful answers should increase the review interval.

The review system must persist in LocalStorage.

---

# 9. TECHNICAL ARCHITECTURE

Technology:

- React.
- Vite.
- JavaScript.
- Tailwind CSS.
- React Router.
- Local JSON.
- LocalStorage.
- GitHub Pages.
- GitHub Actions.

No backend.

No authentication.

No database server.

No mandatory external API.

Keep components modular.

Separate UI, vocabulary data, learning logic, and storage utilities.

Suggested hooks:

- useVocabulary
- useProgress
- useFavorites

Suggested utilities:

- randomWord
- storage
- reviewScheduler
- vocabularyValidator

---

# 10. RESPONSIVE DESIGN KNOWLEDGE

DeutschKarte must work equally well on:

- Desktop.
- Laptop.
- Tablet.
- Mobile phone.

Use a mobile-first approach.

## Desktop

- Sidebar navigation.
- Spacious dashboard.
- Multi-column statistics.
- Centered flashcard.
- Keyboard shortcuts.

## Tablet

- Compact or collapsible sidebar.
- Adaptive dashboard.
- Touch-friendly controls.
- Portrait and landscape support.

## Mobile

- Bottom navigation.
- Single-column layout.
- Large flashcards.
- Large readable vocabulary text.
- Touch-friendly buttons.
- No horizontal scrolling.
- Safe-area support.

Minimum recommended touch target: 44x44px.

Test:
- 1920x1080
- 1440x900
- 1280x800
- 1024x768
- 820x1180
- 768x1024
- 430x932
- 390x844
- 375x812
- 320x568

Never assume responsive behavior works without testing it.

---

# 11. UI DESIGN PRINCIPLES

Design direction:

- Modern.
- Minimal.
- Clean.
- Premium.
- Friendly.
- Distraction-free.

Suggested colors:

- Background: #F7F8FA
- Primary text: #172B3A
- Secondary text: #64748B
- Accent: #2E8B62
- Card background: #FFFFFF
- Border: #E5E7EB

Use:
- Rounded cards.
- Subtle shadows.
- Clear typography.
- Consistent spacing.
- Responsive layouts.
- Smooth animations.
- Accessible contrast.

Avoid:
- Excessive gradients.
- Clutter.
- Unnecessary decorative elements.
- Tiny text.
- Hover-only controls.

Respect reduced-motion preferences.

---

# 12. LOCAL DATA AND PRIVACY

All vocabulary must be available locally.

All user progress should be stored locally.

LocalStorage should contain:
- Favorites.
- Known words.
- Difficult words.
- Learning history.
- Quiz results.
- Daily goal.
- Review schedules.

The application must not transmit personal learning information to external services.

Users should be able to export and import their learning progress.

Handle missing, corrupted, or outdated LocalStorage data safely.

---

# 13. GITHUB PAGES

The application must be deployable using GitHub Pages.

Requirements:

- Correct Vite base path.
- Production build configuration.
- GitHub Actions workflow.
- Asset path validation.
- Client-side navigation fallback.
- README instructions.

Commands:

npm install

npm run dev

npm run build

Document deployment through GitHub Actions in the GitHub repository settings.

---

# 14. DEVELOPMENT CONVENTIONS

When modifying the project:

1. Inspect existing code before making changes.
2. Reuse existing components where possible.
3. Avoid unnecessary dependencies.
4. Keep components focused.
5. Keep vocabulary outside UI files.
6. Use consistent naming conventions.
7. Avoid duplicated business logic.
8. Validate all vocabulary data.
9. Test affected functionality.
10. Maintain responsive behavior.

Do not rewrite working code unnecessarily.

Do not replace real functionality with mock data or placeholder buttons.

Do not claim a feature works without testing it.

When adding new vocabulary, preserve existing IDs and avoid duplicates.

When modifying the data model, update the validation logic and dependent components.

---

# 15. QUALITY ASSURANCE

Before completing a development task, verify:

- Application builds successfully.
- Navigation works.
- Flashcards flip correctly.
- Random selection works.
- No immediate repetition.
- English translations are displayed correctly.
- Noun articles are correct.
- Verb forms are correct.
- Quizzes work.
- Favorites persist.
- Progress persists.
- Export and import work.
- Mobile navigation works.
- Tablet layout works.
- Desktop layout works.
- No horizontal overflow.
- No broken buttons.
- No console errors.

Run the production build after significant changes.

---

# 16. PROJECT ROADMAP

Version 1.0:

- Responsive application foundation.
- Vocabulary database.
- Flashcards.
- Random vocabulary.
- German-English learning.
- English-German learning.
- Multiple-choice quizzes.
- Article training.
- Favorites.
- Progress tracking.
- LocalStorage.
- GitHub Pages deployment.

Future versions:

- Audio pronunciation.
- Listening exercises.
- More advanced grammar.
- B2 vocabulary.
- Additional vocabulary categories.
- More advanced spaced repetition.
- Offline PWA support.
- Importable vocabulary packs.

Do not implement future features at the expense of the core learning experience.

---

# 17. IMPORTANT INSTRUCTIONS FOR ANTIGRAVITY

This file is the persistent product and technical knowledge base for DeutschKarte.

Before implementing a feature, consult this file.

Always follow its product vision, technical conventions, German language rules, and responsive design requirements.

If a new task conflicts with an existing architectural decision, explain the conflict and propose the simplest maintainable solution.

Do not invent official telc requirements.

Do not invent German vocabulary translations or grammar information.

Do not sacrifice linguistic accuracy for database size.

Do not sacrifice mobile usability for desktop aesthetics.

The goal is to maintain a coherent, reliable, and high-quality German B1 learning product.

**DeutschKarte: Lerne Deutsch. Wort für Wort.**