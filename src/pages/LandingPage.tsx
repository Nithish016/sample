import React from 'react';
import { Link } from 'react-router-dom';
import { AppIcon, PragyaLogoMark } from '../components/AppIcon';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-body antialiased">
      {/* Top Site Navigation */}
      <header className="sticky top-0 z-30 h-20 bg-surface/90 backdrop-blur-md border-b border-outline-variant px-6 lg:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <PragyaLogoMark />
          <span className="font-display text-title-lg text-text-primary">PRAGYA AI</span>
        </Link>

        <nav aria-label="Marketing Navigation" className="hidden md:flex items-center gap-8">
          <a href="#kingdoms" className="font-label text-label-lg text-text-secondary hover:text-text-primary transition-colors">
            Kingdoms
          </a>
          <a href="#companion" className="font-label text-label-lg text-text-secondary hover:text-text-primary transition-colors">
            AI Companion
          </a>
          <a href="#progression" className="font-label text-label-lg text-text-secondary hover:text-text-primary transition-colors">
            RPG Progression
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/login-registration"
            className="rounded border border-outline px-4 py-2 font-label text-label-lg text-text-primary hover:border-primary transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/student-dashboard"
            className="rounded bg-primary px-5 py-2 font-label text-label-lg text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.3)] hover:brightness-110 transition-all"
          >
            Enter World
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-container/70 border border-primary/40 px-3.5 py-1.5">
              <AppIcon name="auto_awesome" size={16} className="text-secondary" />
              <span className="font-label text-label-md text-on-primary-container">AI-Powered Computer Science RPG</span>
            </div>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-text-primary text-balance">
              Master Computer Science Across Eight Fantasy Kingdoms
            </h1>
            <p className="font-body text-body-lg text-text-secondary max-w-prose text-pretty">
              Explore floating 3D islands for Python, Java, Data Structures, DBMS, and Algorithms. Earn XP, complete daily quests, and study alongside your personal AI robot mentor.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/student-dashboard"
                className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary shadow-[0_0_24px_rgba(139,124,255,0.35)] hover:brightness-110 transition-all"
              >
                <AppIcon name="explore" size={20} />
                <span>Start Your Adventure</span>
              </Link>
              <Link
                to="/explore-worlds"
                className="inline-flex items-center gap-2 rounded bg-glass/80 border border-outline px-6 py-3 font-label text-label-lg text-text-primary hover:border-secondary transition-colors"
              >
                <AppIcon name="map" size={20} className="text-secondary" />
                <span>Preview 3D World</span>
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-outline-variant">
              <div>
                <p className="font-mono text-title-lg text-xp-gold tabular-nums">8 Worlds</p>
                <p className="font-label text-label-md text-text-secondary">Core CS Curriculum</p>
              </div>
              <div>
                <p className="font-mono text-title-lg text-secondary tabular-nums">24/7 AI</p>
                <p className="font-label text-label-md text-text-secondary">Document-Grounded Tutor</p>
              </div>
              <div>
                <p className="font-mono text-title-lg text-success tabular-nums">120+ Quests</p>
                <p className="font-label text-label-md text-text-secondary">Quizzes &amp; Past Papers</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-lg overflow-hidden border border-primary/40 bg-surface shadow-[0_24px_64px_rgba(8,13,24,0.85)]">
              <img
                src="/images/hero_world_preview.jpg"
                alt="PRAGYA AI 3D Fantasy World Preview"
                className="w-full aspect-video object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-md bg-glass/90 backdrop-blur-md border border-outline-variant p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/companion_robot_pixel.jpg"
                    alt="PRAGYA AI Robot Companion"
                    className="w-10 h-10 rounded-full border border-secondary/50 object-cover pragya-float"
                  />
                  <div>
                    <p className="font-title text-title-md text-text-primary">Python Kingdom · 75% Mastery</p>
                    <p className="font-label text-label-sm text-secondary">&quot;Ready to unlock the Violet Portal?&quot;</p>
                  </div>
                </div>
                <span className="rounded-full bg-xp-gold-container px-3 py-1 font-mono text-mono-sm text-on-xp-gold-container">+150 XP</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="kingdoms" className="max-w-7xl mx-auto px-6 lg:px-12 py-12 border-t border-outline-variant">
          <div className="mb-8">
            <h2 className="font-headline text-headline-md text-text-primary mb-2">
              Built for Serious Learning, Designed Like an RPG
            </h2>
            <p className="font-body text-body-md text-text-secondary">
              Every study tool—from video chapters to previous exam papers—lives inside one cohesive fantasy universe.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="rounded-md bg-glass/80 border border-outline-variant p-6 flex flex-col gap-3 h-full">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-primary-container text-on-primary-container">
                <AppIcon name="castle" size={20} />
              </span>
              <h3 className="font-title text-title-lg text-text-primary">8 Distinct Kingdoms</h3>
              <p className="font-body text-body-md text-text-secondary text-pretty">
                Progress through Python, Java, Data Structures, Networks, OS, DBMS, Data Science, and Algorithms.
              </p>
            </article>

            <article id="companion" className="rounded-md bg-glass/80 border border-outline-variant p-6 flex flex-col gap-3 h-full">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-secondary-container text-on-secondary-container">
                <AppIcon name="smart_toy" size={20} />
              </span>
              <h3 className="font-title text-title-lg text-text-primary">AI Robot Mentor</h3>
              <p className="font-body text-body-md text-text-secondary text-pretty">
                Upload PDFs or lecture slides, ask step-by-step questions, and receive personalized weak-topic quests.
              </p>
            </article>

            <article id="progression" className="rounded-md bg-glass/80 border border-outline-variant p-6 flex flex-col gap-3 h-full">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded bg-xp-gold-container text-on-xp-gold-container">
                <AppIcon name="emoji_events" size={20} />
              </span>
              <h3 className="font-title text-title-lg text-text-primary">Quests, Streaks &amp; XP</h3>
              <p className="font-body text-body-md text-text-secondary text-pretty">
                Stay consistent with daily streaks, timed quiz challenges, coin rewards, and weekly leaderboards.
              </p>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-variant bg-surface px-6 lg:px-12 py-6 flex flex-wrap items-center justify-between gap-4">
        <span className="font-label text-label-md text-text-secondary">
          PRAGYA AI · Gamified Computer Science Learning
        </span>
        <div className="flex items-center gap-6">
          <Link to="/help-desk" className="font-label text-label-md text-text-secondary hover:text-text-primary">
            Help Desk
          </Link>
          <Link to="/login-registration" className="font-label text-label-md text-text-secondary hover:text-text-primary">
            Student Login
          </Link>
        </div>
      </footer>
    </div>
  );
};
