import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';

const CHAPTERS = [
  { id: 1, title: '1. First-Class Functions', time: '00:00', progress: 38 },
  { id: 2, title: '2. Enclosing Scope & Closures', time: '05:15', progress: 62 },
  { id: 3, title: '3. Building Custom Decorators', time: '11:40', progress: 85 },
];

export const VideoLearningPage: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState(1);
  const [playing, setPlaying] = useState(false);

  const activeChapter = CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];

  return (
    <AppShell activeNav="courses">
      <main className="flex-1 p-gutter-lg grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg min-w-0">
        {/* Left: Video Player + Notes */}
        <section className="xl:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <Link to="/course-details" className="inline-flex items-center gap-1.5 font-label text-label-md text-text-secondary hover:text-text-primary">
              <AppIcon name="arrow_back" size={18} />
              <span>Back to Python Kingdom</span>
            </Link>
            <span className="rounded-full bg-xp-gold-container px-3 py-1 font-mono text-mono-sm text-on-xp-gold-container">
              +150 XP on completion
            </span>
          </div>

          {/* Video Stage */}
          <div className="relative rounded-lg overflow-hidden border border-outline-variant bg-surface aspect-video">
            <img
              src="/images/video_lesson_thumb.jpg"
              alt="Python Functions & Closures lesson"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/35 flex items-center justify-center">
              <button
                type="button"
                aria-label={playing ? 'Pause lesson' : 'Play lesson'}
                onClick={() => setPlaying((v) => !v)}
                className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0_0_32px_rgba(139,124,255,0.6)] hover:scale-105 transition-transform"
              >
                <AppIcon name={playing ? 'pause' : 'play_arrow'} size={32} filled />
              </button>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-glass/90 backdrop-blur-md border-t border-outline-variant px-4 py-2.5 flex items-center justify-between gap-4">
              <span className="font-mono text-mono-sm text-text-primary">
                {activeChapter.id === 1 ? '06:42' : activeChapter.time} / 18:10
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-background overflow-hidden">
                <div className="h-full bg-primary transition-all duration-surface-enter" style={{ width: `${activeChapter.progress}%` }} />
              </div>
              <span className="font-label text-label-sm text-text-secondary">
                {playing ? 'Playing · 1.25x · HD' : '1.25x · HD'}
              </span>
            </div>
          </div>

          <div className="rounded-md bg-glass/80 border border-outline-variant p-5 flex flex-col gap-3">
            <h1 className="font-headline text-headline-md text-text-primary">
              Mission 13: Python Functions &amp; Lexical Closures
            </h1>
            <p className="font-body text-body-md text-text-secondary text-pretty">
              Learn how inner functions capture enclosing scope variables, why closures power decorators, and how to avoid late-binding pitfalls inside loops.
            </p>
          </div>
        </section>

        {/* Right: Chapters & AI Quick Help */}
        <aside className="xl:col-span-4 flex flex-col gap-4">
          <section className="rounded-md bg-surface border border-outline-variant p-5 flex flex-col gap-3">
            <h2 className="font-title text-title-lg text-text-primary">Lesson Chapters</h2>
            <div className="flex flex-col gap-2">
              {CHAPTERS.map((chap) => {
                const active = chap.id === activeChapterId;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => setActiveChapterId(chap.id)}
                    className={
                      active
                        ? 'text-left rounded bg-primary-container/60 border border-primary/40 p-3 flex items-center justify-between'
                        : 'text-left rounded bg-background border border-outline-variant p-3 flex items-center justify-between hover:border-primary'
                    }
                  >
                    <span className={`font-label text-label-md ${active ? 'text-on-primary-container' : 'text-text-primary'}`}>
                      {chap.title}
                    </span>
                    <span className={`font-mono text-mono-sm ${active ? 'text-on-primary-container' : 'text-text-secondary'}`}>
                      {chap.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-md bg-glass/85 border border-secondary/40 p-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/companion_robot_pixel.jpg"
                alt="PRAGYA AI Companion"
                className="w-10 h-10 rounded-full border border-secondary/50 object-cover pragya-float"
              />
              <div>
                <h3 className="font-title text-title-md text-text-primary">AI Study Assist</h3>
                <p className="font-label text-label-sm text-secondary">
                  Timestamp {activeChapter.id === 1 ? '06:42' : activeChapter.time}
                </p>
              </div>
            </div>
            <p className="font-body text-body-md text-text-secondary">
              Stuck on <code className="font-mono text-secondary">nonlocal</code>? Ask for a visual trace.
            </p>
            <Link
              to="/ai-companion"
              className="w-full inline-flex items-center justify-center gap-2 rounded bg-secondary-container border border-secondary/40 px-4 py-2 font-label text-label-md text-on-secondary-container hover:bg-secondary hover:text-on-secondary transition-colors"
            >
              <AppIcon name="smart_toy" size={18} />
              <span>Explain This Timestamp</span>
            </Link>
          </section>
        </aside>
      </main>
    </AppShell>
  );
};
