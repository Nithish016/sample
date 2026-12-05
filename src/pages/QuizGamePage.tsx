import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { usePragya } from '../context/PragyaContext';

const OPTIONS = [
  { letter: 'A', label: '1 1', isCorrect: false },
  { letter: 'B', label: '1 2', isCorrect: true },
  { letter: 'C', label: '0 1', isCorrect: false },
  { letter: 'D', label: 'UnboundLocalError', isCorrect: false },
];

export const QuizGamePage: React.FC = () => {
  const { addXp, spendCoins } = usePragya();
  const [selected, setSelected] = useState('B');
  const [result, setResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const handleCheck = () => {
    const picked = OPTIONS.find((o) => o.letter === selected);
    if (picked?.isCorrect) {
      if (result !== 'correct') addXp(100);
      setResult('correct');
    } else {
      setResult('wrong');
    }
  };

  return (
    <AppShell activeNav="quizzes">
      <main className="flex-1 p-gutter-lg flex flex-col items-center justify-center">
        <div className="w-full max-w-3xl flex flex-col gap-6">
          {/* Quiz Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-md bg-surface border border-outline-variant px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">
                Python Kingdom Boss Quiz
              </span>
              <span className="font-mono text-mono-sm text-text-secondary">Question 4 / 10</span>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/dungeon-quiz"
                className="rounded-full bg-surface-variant border border-primary/40 px-3 py-1 font-label text-label-sm text-primary hover:bg-primary-container/50"
              >
                Enter 3D Dungeon Mode
              </Link>
              <span className="inline-flex items-center gap-1.5 font-mono text-mono-md text-secondary">
                <AppIcon name="timer" size={18} />
                00:42
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-xp-gold-container px-3 py-1 font-mono text-mono-sm text-on-xp-gold-container">
                2x Streak
              </span>
            </div>
          </div>

          {/* Question Card */}
          <article className="rounded-lg bg-glass/90 backdrop-blur-md border border-primary/40 p-8 shadow-[0_16px_48px_rgba(8,13,24,0.8)] flex flex-col gap-6">
            <h1 className="font-headline text-headline-md text-text-primary">
              What does the following Python closure print when{' '}
              <code className="font-mono text-secondary">counter()</code> is invoked twice?
            </h1>
            <pre className="rounded bg-background border border-outline-variant p-4 font-mono text-mono-sm text-text-primary overflow-x-auto">{`def make_counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

counter = make_counter()
print(counter(), counter())`}</pre>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {OPTIONS.map((opt) => {
                const isSelected = selected === opt.letter;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    onClick={() => {
                      setSelected(opt.letter);
                      setResult('idle');
                    }}
                    className={
                      isSelected
                        ? 'text-left rounded-md bg-primary-container/60 border-2 border-primary p-4 flex items-center gap-3 shadow-[0_0_16px_rgba(139,124,255,0.25)]'
                        : 'text-left rounded-md bg-surface border border-outline-variant p-4 hover:border-primary transition-colors flex items-center gap-3'
                    }
                  >
                    <span
                      className={
                        isSelected
                          ? 'w-7 h-7 rounded bg-primary font-mono text-mono-sm text-on-primary flex items-center justify-center'
                          : 'w-7 h-7 rounded bg-surface-variant font-mono text-mono-sm text-text-secondary flex items-center justify-center'
                      }
                    >
                      {opt.letter}
                    </span>
                    <span className="font-mono text-mono-md text-text-primary">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {result !== 'idle' && (
              <div
                className={
                  result === 'correct'
                    ? 'rounded bg-success-container px-4 py-3 font-body text-body-md text-on-success-container'
                    : 'rounded bg-error-container px-4 py-3 font-body text-body-md text-on-error-container'
                }
              >
                {result === 'correct'
                  ? 'Correct! nonlocal mutates count in make_counter() across calls, printing 1 2 (+100 XP).'
                  : 'Not quite — remember nonlocal updates count cleanly across successive invocations.'}
              </div>
            )}

            <footer className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-outline-variant">
              <Link
                to="/ai-companion"
                onClick={() => spendCoins(10)}
                className="inline-flex items-center gap-2 rounded bg-secondary-container/70 border border-secondary/40 px-4 py-2 font-label text-label-md text-on-secondary-container hover:bg-secondary hover:text-on-secondary transition-colors"
              >
                <img
                  src="/images/companion_robot_pixel.jpg"
                  alt="PRAGYA AI Robot Hint"
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span>Ask Robot for Hint (-10 Coins)</span>
              </Link>
              <button
                type="button"
                onClick={handleCheck}
                className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 font-label text-label-lg text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.3)] hover:brightness-110"
              >
                <span>Check Answer</span>
                <AppIcon name="arrow_forward" size={18} />
              </button>
            </footer>
          </article>
        </div>
      </main>
    </AppShell>
  );
};
