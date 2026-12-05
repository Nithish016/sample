import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppIcon } from '../components/AppIcon';
import { usePragya } from '../context/PragyaContext';

export const LearningCheckpointPage: React.FC = () => {
  const { xp } = usePragya();
  const [mood, setMood] = useState('State: Explaining');
  const [quote, setQuote] = useState(
    '"Use a for loop when you know the exact number of steps, and a while loop when Rusty moves until a sensor triggers!"'
  );

  return (
    <div className="bg-background text-on-background font-body antialiased min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-20 bg-surface/95 backdrop-blur-md border-b border-outline-variant px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/course-gameplay"
            className="inline-flex items-center gap-2 rounded bg-glass border border-outline-variant px-3 py-1.5 font-label text-label-md text-text-secondary hover:text-text-primary"
          >
            <AppIcon name="arrow_back" size={18} />
            <span>Back to Gameplay</span>
          </Link>
          <div>
            <span className="font-title text-title-md text-text-primary">Story Learning Checkpoint</span>
            <p className="font-mono text-mono-sm text-secondary">Chapter 03 · Crater Field Loops</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm text-on-secondary-container">
            Self-Paced Concept Guide
          </span>
          <span className="rounded-full bg-primary-container px-3 py-1 font-mono text-mono-sm text-on-primary-container">
            {xp.toLocaleString()} XP
          </span>
        </div>
      </header>

      {/* Main Story Scene & Holographic Concept Card */}
      <main className="flex-1 relative flex items-center justify-center p-6">
        <img
          src="/images/rusty_junk_planet.jpg"
          alt="Junk Planet Crater Field Scene"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Character Dialogue & AI Companion Expressions */}
          <section className="lg:col-span-5 rounded-lg bg-glass/90 backdrop-blur-md border border-outline-variant p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="/images/rusty_robot_pixel.jpg"
                  alt="Rusty the Lost Robot"
                  className="w-16 h-16 rounded-md border-2 border-xp-gold object-cover pragya-character-idle"
                />
                <div>
                  <span className="font-label text-label-sm text-xp-gold">Mission Guide</span>
                  <h1 className="font-headline text-headline-md text-text-primary">Rusty&apos;s Servo Alert</h1>
                </div>
              </div>
              <div className="rounded-md bg-surface/90 border border-outline-variant p-4">
                <p className="font-body text-body-lg text-text-primary text-pretty">
                  &quot;There are 12 scattered energy cells across Crater Field! Writing{' '}
                  <span className="font-mono text-secondary">move()</span> twelve times will overload my memory buffer. Can we automate repeated steps?&quot;
                </p>
              </div>
            </div>

            {/* AI Companion Adaptive State */}
            <div className="rounded-md bg-secondary-container/30 border border-secondary/50 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/companion_robot_pixel.jpg"
                    alt="PRAGYA AI Companion"
                    className="w-12 h-12 rounded-full border-2 border-secondary object-cover pragya-float"
                  />
                  <div>
                    <p className="font-title text-title-md text-text-primary">PRAGYA AI Companion</p>
                    <p className="font-mono text-mono-sm text-secondary">{mood}</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMood('State: Thinking');
                      setQuote('"Think about how many times the same step repeats — that count goes inside range()."');
                    }}
                    className="rounded bg-surface px-2.5 py-1 font-label text-label-sm text-text-secondary hover:text-text-primary"
                  >
                    Hint
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMood('State: Happy');
                      setQuote('"Great question! Loops keep your code clean and prevent copy-paste bugs."');
                    }}
                    className="rounded bg-surface px-2.5 py-1 font-label text-label-sm text-text-secondary hover:text-text-primary"
                  >
                    Example
                  </button>
                </div>
              </div>
              <p className="font-body text-body-md text-on-secondary-container">{quote}</p>
            </div>
          </section>

          {/* Right: Floating Holographic Concept Explanation & Worked Example */}
          <section className="lg:col-span-7 rounded-lg bg-glass/90 backdrop-blur-md border border-primary/50 p-6 flex flex-col justify-between gap-5 shadow-[0_0_32px_rgba(139,124,255,0.2)]">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">
                  Holographic Concept Card
                </span>
                <span className="font-mono text-mono-sm text-xp-gold">Python Loops · 2 min</span>
              </div>
              <h2 className="font-headline text-headline-lg text-text-primary">
                Repeating Actions with <span className="font-mono text-secondary">for</span> Loops
              </h2>
              <p className="font-body text-body-lg text-text-secondary">
                Instead of repeating commands line by line, a <span className="font-mono text-text-primary">for</span> loop runs an indented block a set number of times.
              </p>

              {/* Worked Code Example */}
              <div className="rounded-md bg-background border border-outline-variant p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-secondary">Worked Example — Collect 4 Cells</span>
                  <span className="font-mono text-mono-sm text-text-secondary">crater_collect.py</span>
                </div>
                <pre className="font-mono text-mono-sm text-text-primary overflow-x-auto">
                  <code>{`for cell in range(4):
    rusty.move_forward()
    rusty.collect_cell()
print("All 4 crater cells stored!")`}</code>
                </pre>
              </div>
            </div>

            {/* Self-Paced Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMood('State: Replaying Concept');
                    setQuote('"Let’s walk through it again: range(4) runs the indented block 4 times, from 0 to 3."');
                  }}
                  className="rounded bg-surface border border-outline-variant px-3.5 py-2 font-label text-label-md text-text-primary hover:border-primary"
                >
                  View Explanation Again
                </button>
                <Link
                  to="/ai-companion"
                  className="rounded bg-surface border border-outline-variant px-3.5 py-2 font-label text-label-md text-secondary hover:border-secondary"
                >
                  Ask AI Companion
                </Link>
                <Link
                  to="/study-resources"
                  className="rounded bg-surface border border-outline-variant px-3.5 py-2 font-label text-label-md text-text-secondary hover:text-text-primary"
                >
                  Open Detailed Notes
                </Link>
              </div>
              <Link
                to="/course-gameplay"
                className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-label-lg text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.4)]"
              >
                <span>Practice This Concept</span>
                <AppIcon name="arrow_forward" size={18} />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
