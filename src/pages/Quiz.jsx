import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HelpCircle, Tags } from 'lucide-react';
import { ALL_VOCABULARY } from '../data/vocabulary.js';
import { CATEGORIES } from '../data/categories.js';
import { shuffleArray } from '../utils/randomWord.js';
import { useProgress } from '../hooks/useProgress.js';
import QuizCard from '../components/QuizCard.jsx';
import ArticleQuiz from '../components/ArticleQuiz.jsx';

const QUIZ_MODES = [
  { id: 'mixed', label: 'Mixed B1' },
  { id: 'de-en', label: 'German → English' },
  { id: 'en-de', label: 'English → German' },
  { id: 'sentence', label: 'Sentence Completion' },
  { id: 'context', label: 'Vocabulary in Context' },
];

function buildDistractors(target, pool, getValue, count = 3) {
  const targetVal = getValue(target);
  const sameType = pool.filter((w) => w.id !== target.id && w.type === target.type);
  const fallbackPool = sameType.length >= count ? sameType : pool.filter((w) => w.id !== target.id);

  const uniqueVals = new Set([targetVal]);
  const distractors = [];

  for (const candidate of shuffleArray(fallbackPool)) {
    const val = getValue(candidate);
    if (!val || uniqueVals.has(val)) continue;
    uniqueVals.add(val);
    distractors.push(val);
    if (distractors.length === count) break;
  }

  return distractors;
}

function generateQuizQuestions(category, quizType, count = 10) {
  const pool =
    category === 'all'
      ? ALL_VOCABULARY
      : ALL_VOCABULARY.filter((w) => w.category === category);

  const eligible = pool.length >= 4 ? pool : ALL_VOCABULARY;
  const selected = shuffleArray(eligible).slice(0, Math.min(count, eligible.length));

  return selected
    .map((word, idx) => {
      const mode =
        quizType === 'mixed'
          ? ['de-en', 'en-de', 'sentence', 'context'][idx % 4]
          : quizType;

      const germanFull = word.type === 'noun' ? `${word.article} ${word.word}` : word.word;

      if (mode === 'en-de') {
        const distractors = buildDistractors(
          word,
          ALL_VOCABULARY,
          (w) => (w.type === 'noun' ? `${w.article} ${w.word}` : w.word)
        );
        return {
          id: word.id,
          modeLabel: 'English → German',
          hint: word.type,
          prompt: word.english,
          subPrompt: 'Select the matching German word or expression:',
          options: shuffleArray([germanFull, ...distractors]),
          correct: germanFull,
          explanation: `Example: "${word.example}" (${word.exampleEnglish})`,
        };
      }

      if (mode === 'sentence') {
        // Replace target word in example sentence with ___ if present
        const escaped = word.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escaped, 'i');
        const hasMatch = regex.test(word.example);
        if (hasMatch) {
          const masked = word.example.replace(regex, '_____');
          const distractors = buildDistractors(word, ALL_VOCABULARY, (w) => w.word);
          return {
            id: word.id,
            modeLabel: 'Sentence Completion',
            hint: word.english,
            prompt: masked,
            subPrompt: `Meaning: "${word.exampleEnglish}"`,
            options: shuffleArray([word.word, ...distractors]),
            correct: word.word,
            explanation: `Full sentence: "${word.example}"`,
          };
        }
      }

      if (mode === 'context') {
        const distractors = buildDistractors(word, ALL_VOCABULARY, (w) => w.english);
        return {
          id: word.id,
          modeLabel: 'Vocabulary in Context',
          hint: word.type,
          prompt: word.example,
          subPrompt: `What does "${word.word}" mean in this sentence?`,
          options: shuffleArray([word.english, ...distractors]),
          correct: word.english,
          explanation: `"${germanFull}" means "${word.english}". (${word.exampleEnglish})`,
        };
      }

      // Default: German -> English
      const distractors = buildDistractors(word, ALL_VOCABULARY, (w) => w.english);
      return {
        id: word.id,
        modeLabel: 'German → English',
        hint: word.type,
        prompt: germanFull,
        subPrompt: 'Choose the best English translation:',
        options: shuffleArray([word.english, ...distractors]),
        correct: word.english,
        explanation: `Example: "${word.example}" (${word.exampleEnglish})`,
      };
    })
    .filter((q) => q.options.length === 4);
}

export default function Quiz() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('mode') === 'articles' ? 'articles' : 'vocab';

  const [tab, setTab] = useState(initialTab);
  const [category, setCategory] = useState('all');
  const [quizType, setQuizType] = useState('mixed');
  const [questionCount, setQuestionCount] = useState(10);

  const { recordQuizResult, markWordReview } = useProgress();

  const [questions, setQuestions] = useState(() =>
    generateQuizQuestions('all', 'mixed', 10)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const startNewQuiz = useCallback(
    (nextCategory = category, nextType = quizType, nextCount = questionCount) => {
      setQuestions(generateQuizQuestions(nextCategory, nextType, nextCount));
      setCurrentIndex(0);
      setSelectedOption(null);
      setScore(0);
      setIsFinished(false);
    },
    [category, quizType, questionCount]
  );

  const handleSelectOption = (option) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    const current = questions[currentIndex];
    const isCorrect = option === current.correct;
    if (isCorrect) {
      setScore((s) => s + 1);
    }
    markWordReview(current.id, isCorrect);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
      recordQuizResult(score, questions.length);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const switchTab = (nextTab) => {
    setTab(nextTab);
    if (nextTab === 'articles') {
      setSearchParams({ mode: 'articles' });
    } else {
      setSearchParams({});
    }
  };

  const categoryOptions = useMemo(() => CATEGORIES, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-ink sm:text-2xl">Quiz &amp; Article Training</h1>
          <p className="text-xs text-ink-muted sm:text-sm">
            Test your B1 vocabulary, context skills, and noun articles.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-surface-border bg-surface p-1 shadow-card">
          <button
            type="button"
            onClick={() => switchTab('vocab')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              tab === 'vocab' ? 'bg-brand text-white' : 'text-ink-muted hover:text-ink'
            }`}
          >
            <HelpCircle className="h-4 w-4" />
            <span>Vocabulary Quiz</span>
          </button>
          <button
            type="button"
            onClick={() => switchTab('articles')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              tab === 'articles' ? 'bg-brand text-white' : 'text-ink-muted hover:text-ink'
            }`}
          >
            <Tags className="h-4 w-4" />
            <span>Der / Die / Das</span>
          </button>
        </div>
      </div>

      {tab === 'articles' ? (
        <ArticleQuiz />
      ) : (
        <div className="space-y-4">
          {/* Quiz Configuration */}
          <div className="mx-auto flex max-w-2xl flex-wrap items-center gap-2.5 rounded-2xl border border-surface-border bg-surface p-3.5 shadow-card">
            <select
              value={quizType}
              onChange={(e) => {
                setQuizType(e.target.value);
                startNewQuiz(category, e.target.value, questionCount);
              }}
              className="min-h-[40px] flex-1 sm:flex-none rounded-xl border border-surface-border bg-canvas px-3 text-xs font-medium text-ink focus:border-brand focus:outline-none"
              aria-label="Quiz type"
            >
              {QUIZ_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                startNewQuiz(e.target.value, quizType, questionCount);
              }}
              className="min-h-[40px] flex-1 sm:flex-none rounded-xl border border-surface-border bg-canvas px-3 text-xs font-medium text-ink focus:border-brand focus:outline-none"
              aria-label="Quiz category"
            >
              <option value="all">All Categories</option>
              {categoryOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={questionCount}
              onChange={(e) => {
                const cnt = Number(e.target.value);
                setQuestionCount(cnt);
                startNewQuiz(category, quizType, cnt);
              }}
              className="min-h-[40px] rounded-xl border border-surface-border bg-canvas px-3 text-xs font-medium text-ink focus:border-brand focus:outline-none"
              aria-label="Number of questions"
            >
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={15}>15 Questions</option>
            </select>
          </div>

          <QuizCard
            questions={questions}
            currentIndex={currentIndex}
            selectedOption={selectedOption}
            score={score}
            isFinished={isFinished}
            onSelectOption={handleSelectOption}
            onNext={handleNext}
            onRestart={() => startNewQuiz()}
          />
        </div>
      )}
    </div>
  );
}
