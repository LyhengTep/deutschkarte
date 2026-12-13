import { useState } from 'react';
import {
  BookOpen,
  Headphones,
  PenLine,
  Mic,
  Puzzle,
  CheckCircle2,
  XCircle,
  Eye,
  Volume2,
  Info,
} from 'lucide-react';
import exercises from '../data/exercises.json';
import { isSpeechSupported, speakGerman } from '../utils/speech.js';
import SpeechVoiceHint from '../components/SpeechVoiceHint.jsx';

const SKILLS = [
  { id: 'sprachbausteine', label: 'Sprachbausteine', icon: Puzzle },
  { id: 'lesen', label: 'Lesen', icon: BookOpen },
  { id: 'hoeren', label: 'Hören', icon: Headphones },
  { id: 'schreiben', label: 'Schreiben', icon: PenLine },
  { id: 'sprechen', label: 'Sprechen', icon: Mic },
];

export default function ExamPractice() {
  const [activeSkill, setActiveSkill] = useState('sprachbausteine');
  const [answers, setAnswers] = useState({});
  const [revealedTranscripts, setRevealedTranscripts] = useState({});

  const canSpeak = isSpeechSupported();

  const selectAnswer = (id, option) => {
    if (answers[id]) return;
    setAnswers((prev) => ({ ...prev, [id]: option }));
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-ink sm:text-2xl">Exam Practice (B1 Skills)</h1>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted sm:text-sm">
          <Info className="h-4 w-4 shrink-0 text-brand" />
          <span>
            Original practice exercises modeled on standard B1 exam skills (not official telc exam questions).
          </span>
        </p>
      </div>

      <SpeechVoiceHint />

      {/* Skill Tabs */}
      <div className="flex flex-wrap gap-2">
        {SKILLS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveSkill(id)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
              activeSkill === id
                ? 'border-brand bg-brand text-white'
                : 'border-surface-border bg-surface text-ink-muted hover:bg-slate-50 hover:text-ink'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* SPRACHBAUSTEINE */}
      {activeSkill === 'sprachbausteine' && (
        <div className="space-y-4">
          {exercises.sprachbausteine.map((item, idx) => {
            const chosen = answers[item.id];
            const isCorrect = chosen === item.correct;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Sprachbausteine #{idx + 1}
                </span>
                <p className="mt-2 text-base font-semibold text-ink">{item.sentence}</p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {item.options.map((opt) => {
                    let cls =
                      'border-surface-border bg-canvas text-ink hover:border-brand hover:bg-brand-light/40';
                    if (chosen) {
                      if (opt === item.correct) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      } else if (opt === chosen) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      } else {
                        cls = 'border-surface-border bg-slate-50 text-ink-muted opacity-70';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(chosen)}
                        onClick={() => selectAnswer(item.id, opt)}
                        className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${cls}`}
                      >
                        <span>{opt}</span>
                        {chosen && opt === item.correct && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        )}
                        {chosen && opt === chosen && opt !== item.correct && (
                          <XCircle className="h-4 w-4 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <p
                    className={`mt-3 rounded-xl px-3.5 py-2.5 text-xs ${
                      isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                    }`}
                  >
                    <strong>{isCorrect ? 'Richtig!' : `Correct: ${item.correct}.`}</strong>{' '}
                    {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* LESEN */}
      {activeSkill === 'lesen' && (
        <div className="space-y-4">
          {exercises.lesen.map((item) => {
            const chosen = answers[item.id];
            const isCorrect = chosen === item.correct;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card"
              >
                <h2 className="text-base font-bold text-ink">{item.title}</h2>
                <p className="mt-2 rounded-xl bg-canvas p-4 text-sm leading-relaxed text-ink">
                  {item.text}
                </p>
                <p className="mt-4 text-sm font-semibold text-ink">{item.question}</p>

                <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  {item.options.map((opt) => {
                    let cls =
                      'border-surface-border bg-white text-ink hover:border-brand hover:bg-brand-light/30';
                    if (chosen) {
                      if (opt === item.correct) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      } else if (opt === chosen) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      } else {
                        cls = 'border-surface-border bg-slate-50 text-ink-muted opacity-70';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(chosen)}
                        onClick={() => selectAnswer(item.id, opt)}
                        className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <p
                    className={`mt-3 rounded-xl px-3.5 py-2.5 text-xs ${
                      isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                    }`}
                  >
                    <strong>{isCorrect ? 'Richtig!' : 'Not quite.'}</strong> {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* HÖREN */}
      {activeSkill === 'hoeren' && (
        <div className="space-y-4">
          {exercises.hoeren.map((item) => {
            const chosen = answers[item.id];
            const isCorrect = chosen === item.correct;
            const showTranscript = Boolean(revealedTranscripts[item.id]);

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-ink">{item.context}</h2>
                  <div className="flex items-center gap-2">
                    {canSpeak && (
                      <button
                        type="button"
                        onClick={() => speakGerman(item.transcript)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand-light px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand/15"
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>Listen (TTS)</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedTranscripts((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-surface-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink hover:bg-slate-100"
                    >
                      <Eye className="h-4 w-4" />
                      <span>{showTranscript ? 'Hide Transcript' : 'Show Transcript'}</span>
                    </button>
                  </div>
                </div>

                {showTranscript && (
                  <p className="mt-3 rounded-xl bg-canvas p-4 text-sm leading-relaxed text-ink">
                    {item.transcript}
                  </p>
                )}

                <p className="mt-4 text-sm font-semibold text-ink">{item.question}</p>

                <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  {item.options.map((opt) => {
                    let cls =
                      'border-surface-border bg-white text-ink hover:border-brand hover:bg-brand-light/30';
                    if (chosen) {
                      if (opt === item.correct) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      } else if (opt === chosen) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      } else {
                        cls = 'border-surface-border bg-slate-50 text-ink-muted opacity-70';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(chosen)}
                        onClick={() => selectAnswer(item.id, opt)}
                        className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <p
                    className={`mt-3 rounded-xl px-3.5 py-2.5 text-xs ${
                      isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                    }`}
                  >
                    <strong>{isCorrect ? 'Richtig!' : 'Not quite.'}</strong> {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* SCHREIBEN */}
      {activeSkill === 'schreiben' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {exercises.schreiben.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card"
            >
              <span className="rounded-md bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
                {item.type}
              </span>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-ink">{item.prompt}</p>

              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Checklist
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-ink">
                  {item.checklist.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl bg-canvas p-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Useful Expressions
                </h3>
                <ul className="mt-2 space-y-1 text-xs font-medium text-ink">
                  {item.sampleExpressions.map((ex) => (
                    <li key={ex}>&bull; {ex}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SPRECHEN */}
      {activeSkill === 'sprechen' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {exercises.sprechen.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-surface-border bg-surface p-5 shadow-card"
            >
              <span className="rounded-md bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand">
                {item.part}
              </span>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-ink">{item.prompt}</p>

              <div className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Key Points to Cover
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-ink">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl bg-canvas p-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Redemittel to Use
                </h3>
                <ul className="mt-2 space-y-1 text-xs font-medium text-ink">
                  {item.usefulPhrases.map((ph) => (
                    <li key={ph}>&bull; {ph}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
