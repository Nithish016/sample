import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';

export const CourseDetailsPage: React.FC = () => {
  return (
    <AppShell activeNav="courses">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        {/* Kingdom Hero Banner */}
        <section className="rounded-lg bg-glass/85 border border-primary/40 p-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src="/images/kingdom_python_emblem.jpg"
              alt="Python Kingdom Emblem"
              className="w-20 h-20 rounded-md object-cover border border-primary/50"
            />
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-label text-label-sm text-on-primary-container">
                  Kingdom 1 · In Progress
                </span>
                <span className="font-mono text-mono-sm text-xp-gold">+1,200 XP Total</span>
              </div>
              <h1 className="font-headline text-headline-lg text-text-primary">
                Python Kingdom: Core to Object-Oriented Sorcery
              </h1>
              <p className="font-body text-body-md text-text-secondary max-w-prose">
                12 of 16 missions completed · Estimated 2h 15m remaining to unlock the Violet Portal.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/course-adventures"
              className="inline-flex items-center gap-2 rounded bg-surface border border-outline-variant px-4 py-2.5 font-label text-label-md text-text-primary hover:border-secondary"
            >
              <AppIcon name="map" size={18} className="text-secondary" />
              <span>12 Story Quests</span>
            </Link>
            <Link
              to="/video-learning"
              className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-label-lg text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.3)] hover:brightness-110"
            >
              <AppIcon name="play_arrow" size={18} />
              <span>Resume Mission 13</span>
            </Link>
          </div>
        </section>

        {/* Syllabus Modules + Mentor Sidebar */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg">
          <section className="xl:col-span-8 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-text-primary">Kingdom Syllabus (4 Modules)</h2>

            {/* Module 1 (Completed) */}
            <article className="rounded-md bg-surface border border-outline-variant p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-success-container text-on-success-container">
                  <AppIcon name="check_circle" size={20} />
                </span>
                <div>
                  <h3 className="font-title text-title-md text-text-primary">Module 1: Foundations &amp; Control Flow</h3>
                  <p className="font-body text-body-md text-text-secondary">4 / 4 missions · Variables, loops, and conditional runes</p>
                </div>
              </div>
              <span className="rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container">Completed</span>
            </article>

            {/* Module 2 (Completed) */}
            <article className="rounded-md bg-surface border border-outline-variant p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-success-container text-on-success-container">
                  <AppIcon name="check_circle" size={20} />
                </span>
                <div>
                  <h3 className="font-title text-title-md text-text-primary">Module 2: Lists, Tuples &amp; Dictionaries</h3>
                  <p className="font-body text-body-md text-text-secondary">4 / 4 missions · Comprehensions and hash-map mastery</p>
                </div>
              </div>
              <span className="rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container">Completed</span>
            </article>

            {/* Module 3 (In Progress - Expanded) */}
            <article className="rounded-md bg-glass/85 border border-primary/50 p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                    <AppIcon name="bolt" size={20} />
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-text-primary">Module 3: Functions, Closures &amp; Decorators</h3>
                    <p className="font-body text-body-md text-text-secondary">4 / 5 missions · Next up: Complete Python Functions</p>
                  </div>
                </div>
                <span className="font-mono text-mono-md text-primary">80%</span>
              </div>
              <div className="flex flex-col gap-2 pl-0 sm:pl-14">
                <Link
                  to="/video-learning"
                  className="rounded bg-surface/90 border border-primary/40 px-4 py-3 flex items-center justify-between gap-3 hover:border-primary"
                >
                  <div className="flex items-center gap-3">
                    <AppIcon name="play_circle" size={18} className="text-primary" />
                    <span className="font-label text-label-lg text-text-primary">
                      Mission 13: Python Functions &amp; Higher-Order Closures
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-xp-gold shrink-0">+150 XP</span>
                </Link>
              </div>
            </article>

            {/* Module 4 (Locked) */}
            <article className="rounded-md bg-surface/70 border border-outline-variant p-5 flex items-center justify-between gap-4 opacity-75">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-variant text-text-secondary">
                  <AppIcon name="lock" size={20} />
                </span>
                <div>
                  <h3 className="font-title text-title-md text-text-secondary">Module 4: Object-Oriented Citadel</h3>
                  <p className="font-body text-body-md text-text-secondary">0 / 3 missions · Unlocks after Module 3</p>
                </div>
              </div>
              <span className="font-label text-label-sm text-text-secondary">Locked</span>
            </article>
          </section>

          {/* Mentor & AI Tutor Card */}
          <aside className="xl:col-span-4 flex flex-col gap-4">
            <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/companion_robot_pixel.jpg"
                  alt="PRAGYA AI Companion"
                  className="w-12 h-12 rounded-full border border-secondary/60 object-cover pragya-float"
                />
                <div>
                  <h3 className="font-title text-title-md text-text-primary">PRAGYA Mentor</h3>
                  <p className="font-label text-label-sm text-secondary">Context-Aware Course Guide</p>
                </div>
              </div>
              <p className="font-body text-body-md text-text-secondary text-pretty">
                &quot;You&apos;re 4 missions away from completing Python Kingdom. Want a quick 5-minute recap on lexical closures before Mission 13?&quot;
              </p>
              <Link
                to="/ai-companion"
                className="w-full inline-flex items-center justify-center gap-2 rounded bg-secondary-container border border-secondary/40 px-4 py-2.5 font-label text-label-lg text-on-secondary-container hover:bg-secondary hover:text-on-secondary transition-colors"
              >
                <AppIcon name="smart_toy" size={18} />
                <span>Ask AI Companion</span>
              </Link>
            </article>
          </aside>
        </div>
      </main>
    </AppShell>
  );
};
