# DeutschKarte – German B1 Vocabulary Trainer

**DeutschKarte** is a responsive, local-first German vocabulary training web application built with React, Vite, and Tailwind CSS for learners preparing for the **telc Deutsch B1** examination.

> *Disclaimer: All vocabulary lists and practice exercises are original study materials designed for B1-level preparation and are not official telc examination content.*

## Features

- **1,200 B1 nouns plus curated verbs, adjectives, and expressions** across 13 categories (`nouns.json`, `verbs.json`, `adjectives.json`, `expressions.json`) with articles, plurals, Präteritum, Partizip II, comparatives/superlatives, and example sentences.
- **Interactive Flashcards** (`German → English` & `English → German`) with 3D flip animation, keyboard shortcuts (`Space`, `1`, `2`, `←`, `→`, `F`), optional Web Speech pronunciation, and non-repeating session history.
- **Multiple-Choice Quizzes**: Mixed B1, German → English, English → German, Sentence Completion, and Vocabulary in Context.
- **Der / Die / Das Article Training**: Dedicated noun gender drill tracking article accuracy and difficult nouns.
- **Redemittel**: Useful B1 expressions organized by communicative function (opinions, agreement, disagreement, suggestions, polite requests, formal/informal emails, and planning).
- **Exam Practice**: Original B1 exercises organized by skill (*Sprachbausteine*, *Lesen*, *Hören*, *Schreiben*, *Sprechen*).
- **Spaced Repetition & LocalStorage Persistence**: Tracks daily goals, streaks, known/learning words, and supports **JSON Export & Import** for manual backups (progress is stored locally and does not sync across devices).
- **Responsive Design**: Adaptive sidebar on desktop (`>=1024px`), collapsible drawer on tablet (`768px–1023px`), and fixed bottom navigation on mobile (`<768px`, tested down to `320px`).

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS 3
- React Router (`HashRouter` for zero-config GitHub Pages routing)
- Lucide Icons
- Local JSON + LocalStorage

## Getting Started

```bash
npm install
npm run dev
```

To validate the vocabulary database and create a production build:

```bash
npm run validate-vocab
npm run build
```

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically validate the vocabulary, build `dist/`, and deploy to GitHub Pages.
