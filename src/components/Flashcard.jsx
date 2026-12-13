import { useEffect, useRef, useState } from 'react';
import { Check, Heart, Volume2, RotateCw } from 'lucide-react';
import WordDetails from './WordDetails.jsx';
import { isSpeechSupported, speakGerman } from '../utils/speech.js';

const ARTICLE_COLORS = {
  der: 'bg-sky-50 text-sky-700 border-sky-200',
  die: 'bg-rose-50 text-rose-700 border-rose-200',
  das: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

function handleSpeak(text, e) {
  e.stopPropagation();
  speakGerman(text);
}

export default function Flashcard({
  word,
  flipped,
  onFlip,
  direction = 'de-en',
  isFavorite = false,
  onToggleFavorite,
  progressStatus,
  onSwipeKnown,
  onSwipePractice,
}) {
  const swipeStart = useRef(null);
  const swipeTimer = useRef(null);
  const suppressClickUntil = useRef(0);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [committedDirection, setCommittedDirection] = useState(0);

  useEffect(() => {
    swipeStart.current = null;
    if (swipeTimer.current) {
      window.clearTimeout(swipeTimer.current);
      swipeTimer.current = null;
    }
    setSwipeOffset(0);
    setIsDragging(false);
    setCommittedDirection(0);
  }, [word?.id]);

  useEffect(
    () => () => {
      if (swipeTimer.current) window.clearTimeout(swipeTimer.current);
    },
    []
  );

  if (!word) return null;

  const canSpeak = isSpeechSupported();
  const germanDisplay =
    word.type === 'noun' ? `${word.article} ${word.word}` : word.word;

  const frontMain = direction === 'de-en' ? word.word : word.english;
  const backMain = direction === 'de-en' ? word.english : germanDisplay;

  const handlePointerDown = (event) => {
    if (
      event.pointerType !== 'touch' ||
      event.target.closest('button') ||
      swipeTimer.current
    ) {
      return;
    }
    swipeStart.current = {
      x: event.clientX,
      y: event.clientY,
      axis: null,
    };
  };

  const handlePointerMove = (event) => {
    if (!swipeStart.current) return;

    const gesture = swipeStart.current;
    const deltaX = event.clientX - gesture.x;
    const deltaY = event.clientY - gesture.y;
    const distanceX = Math.abs(deltaX);
    const distanceY = Math.abs(deltaY);

    if (!gesture.axis && Math.max(distanceX, distanceY) >= 10) {
      if (distanceX >= distanceY * 0.8) {
        gesture.axis = 'horizontal';
        event.currentTarget.setPointerCapture(event.pointerId);
      } else if (distanceY >= distanceX * 1.35) {
        swipeStart.current = null;
        return;
      }
    }

    if (gesture.axis !== 'horizontal') return;

    if (event.cancelable) {
      event.preventDefault();
    }

    setIsDragging(true);
    setSwipeOffset(deltaX);
  };

  const resetSwipe = () => {
    swipeStart.current = null;
    setSwipeOffset(0);
    setIsDragging(false);
  };

  const handlePointerUp = (event) => {
    if (!swipeStart.current) return;

    const gesture = swipeStart.current;
    swipeStart.current = null;
    const deltaX = event.clientX - gesture.x;
    const deltaY = event.clientY - gesture.y;
    const isHorizontal =
      gesture.axis === 'horizontal' ||
      (Math.abs(deltaX) >= 55 && Math.abs(deltaX) >= Math.abs(deltaY) * 0.8);

    if (!isHorizontal || Math.abs(deltaX) < 55) {
      setSwipeOffset(0);
      setIsDragging(false);
      return;
    }

    const swipeDirection = deltaX > 0 ? 1 : -1;
    setIsDragging(false);
    setCommittedDirection(swipeDirection);
    setSwipeOffset(swipeDirection * (window.innerWidth + 100));
    suppressClickUntil.current = Date.now() + 600;
    swipeTimer.current = window.setTimeout(() => {
      swipeTimer.current = null;
      swipeStart.current = null;
      setSwipeOffset(0);
      setCommittedDirection(0);
      if (swipeDirection > 0) {
        onSwipeKnown?.();
      } else {
        onSwipePractice?.();
      }
    }, 260);
  };

  const handleCardClick = (event) => {
    if (Date.now() < suppressClickUntil.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickUntil.current = 0;
      return;
    }
    onFlip();
  };

  return (
    <div className="perspective-1000 w-full max-w-[650px] mx-auto">
      <div
        className="relative"
        style={{
          transform: `translate3d(${swipeOffset}px, 0, 0) rotate(${swipeOffset * 0.035}deg)`,
          transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          willChange: swipeOffset ? 'transform' : undefined,
        }}
      >
        <div
          role="button"
          tabIndex={0}
          onClick={handleCardClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={resetSwipe}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              onFlip();
            }
          }}
          aria-label={`${flipped ? 'Flashcard back. Press to flip to front.' : 'Flashcard front. Press to reveal answer.'} Swipe right to mark known, or left to practice.`}
          style={{ touchAction: 'pan-y pinch-zoom' }}
          className={`preserve-3d flip-transition grid w-full cursor-pointer grid-cols-1 grid-rows-1 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
        {/* FRONT FACE */}
        <div className="backface-hidden col-start-1 row-start-1 flex min-h-[280px] sm:min-h-[320px] flex-col justify-between rounded-2xl border border-surface-border bg-surface p-5 sm:p-7 shadow-card transition-shadow hover:shadow-card-hover">
          {/* Top metadata row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                {word.type}
              </span>
              <span className="rounded-lg bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
                {word.level}
              </span>
              {progressStatus === 'known' && (
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  Known
                </span>
              )}
              {progressStatus === 'learning' && (
                <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                  Reviewing
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              {canSpeak && direction === 'de-en' && (
                <button
                  type="button"
                  onClick={(e) => handleSpeak(germanDisplay, e)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink"
                  aria-label="Pronounce German word"
                  title="Listen"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite?.(word.id);
                }}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                  isFavorite
                    ? 'text-rose-500 hover:bg-rose-50'
                    : 'text-ink-muted hover:bg-slate-100 hover:text-rose-500'
                }`}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Center word */}
          <div className="my-6 flex flex-col items-center justify-center text-center">
            {direction === 'de-en' && word.type === 'noun' && (
              <span
                className={`mb-2.5 inline-block rounded-lg border px-3 py-0.5 text-sm font-bold ${
                  ARTICLE_COLORS[word.article] || 'bg-slate-100 text-ink'
                }`}
              >
                {word.article}
              </span>
            )}
            <h2 className="german-word-wrap max-w-full text-2xl font-bold leading-snug text-ink sm:text-3xl">
              {frontMain}
            </h2>
            {direction === 'en-de' && (
              <p className="mt-2 text-xs font-medium text-ink-muted">
                Translate into German ({word.type})
              </p>
            )}
          </div>

          {/* Bottom hint */}
          <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted">
            <RotateCw className="h-3.5 w-3.5" />
            <span>Tap to flip · Swipe right: Known · left: Practice</span>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="backface-hidden rotate-y-180 col-start-1 row-start-1 flex min-h-[280px] sm:min-h-[320px] flex-col justify-between rounded-2xl border border-brand-border bg-surface p-5 sm:p-7 shadow-card">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              {direction === 'de-en' ? 'English Translation' : 'German Answer'}
            </span>
            <div className="flex items-center gap-1">
              {canSpeak && (
                <button
                  type="button"
                  onClick={(e) => handleSpeak(germanDisplay, e)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-slate-100 hover:text-ink"
                  aria-label="Pronounce German word"
                  title="Listen"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite?.(word.id);
                }}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                  isFavorite
                    ? 'text-rose-500 hover:bg-rose-50'
                    : 'text-ink-muted hover:bg-slate-100 hover:text-rose-500'
                }`}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <div className="my-4 space-y-4">
            <div className="text-center">
              <p className="german-word-wrap text-xl font-bold text-ink sm:text-2xl">
                {backMain}
              </p>
              {direction === 'de-en' && (
                <p className="mt-1 text-sm font-medium text-ink-muted">{germanDisplay}</p>
              )}
              {direction === 'en-de' && (
                <p className="mt-1 text-sm font-medium text-ink-muted">{word.english}</p>
              )}
            </div>

            <WordDetails word={word} />
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted">
            <RotateCw className="h-3.5 w-3.5" />
            <span>Tap to flip back · Swipe → Known · ← Practice</span>
          </div>
        </div>
        </div>
        {swipeOffset !== 0 && (
          <div
            role="status"
            aria-live="polite"
            className={`pointer-events-none absolute inset-x-0 top-5 z-20 flex px-5 ${
              swipeOffset > 0 ? 'justify-end' : 'justify-start'
            }`}
          >
            <span
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-extrabold uppercase tracking-wide shadow-lg ${
                swipeOffset > 0
                  ? 'border-emerald-500 bg-emerald-50/95 text-emerald-800'
                  : 'border-amber-500 bg-amber-50/95 text-amber-900'
              }`}
              style={{ opacity: Math.min(Math.abs(swipeOffset) / 70, 1) }}
            >
              {committedDirection ? (
                <>
                  {swipeOffset > 0 ? 'Marked Known' : 'Need Practice'}
                  <Check aria-hidden="true" className="h-4 w-4" />
                </>
              ) : swipeOffset > 0 ? (
                '→ Known'
              ) : (
                '← Need Practice'
              )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
