import React from 'react';
import { Link } from 'react-router-dom';
import { AppIcon } from '../components/AppIcon';

export const CourseWorldMapPage: React.FC = () => {
  return (
    <div className="bg-background text-on-background font-body antialiased min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 h-20 bg-surface/95 backdrop-blur-md border-b border-outline-variant px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/course-intro"
            className="inline-flex items-center gap-2 rounded bg-glass border border-outline-variant px-3 py-1.5 font-label text-label-md text-text-secondary hover:text-text-primary"
          >
            <AppIcon name="arrow_back" size={18} />
            <span>Course Intro</span>
          </Link>
          <div>
            <h1 className="font-title text-title-lg text-text-primary">Junk Planet 7G — Chapter Map</h1>
            <p className="font-mono text-mono-sm text-secondary">Rusty the Lost Robot · 5 Locations</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-xp-gold-container px-3 py-1 font-mono text-mono-sm text-on-xp-gold-container">
            3 / 15 Stars
          </span>
          <Link to="/course-gameplay" className="rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary">
            Resume Active Mission
          </Link>
        </div>
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6 max-w-7xl w-full mx-auto">
        {/* Illustrated World Map Canvas */}
        <section className="relative rounded-lg overflow-hidden border border-primary/40 bg-surface min-h-[420px] flex flex-col justify-between p-6">
          <img
            src="/images/course_map_junk_planet.jpg"
            alt="Junk Planet 5-Location World Map"
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-background/85 border border-outline-variant px-3.5 py-1.5 font-label text-label-md text-text-primary">
              Select a location to launch or replay its mission
            </span>
            <span className="rounded-full bg-primary-container/90 border border-primary/50 px-3.5 py-1.5 font-mono text-mono-sm text-on-primary-container">
              Next: Ch. 02 Broken Bridge
            </span>
          </div>

          {/* 5 Chapter Nodes Overlay */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-16">
            <Link
              to="/mission-complete"
              className="rounded-md bg-glass/90 backdrop-blur-md border border-success/60 p-4 flex flex-col gap-2 hover:border-success"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-success">01 · Cleared</span>
                <span className="font-mono text-mono-sm text-xp-gold">★★★</span>
              </div>
              <h2 className="font-title text-title-md text-text-primary">Scrapyard Clearing</h2>
              <p className="font-body text-body-md text-text-secondary">Variables &amp; Types</p>
            </Link>

            <Link
              to="/course-gameplay"
              className="rounded-md bg-primary-container/80 backdrop-blur-md border-2 border-primary p-4 flex flex-col gap-2 pragya-pulse-glow"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-on-primary-container">02 · Active</span>
                <span className="font-mono text-mono-sm text-on-primary-container">☆☆☆</span>
              </div>
              <h2 className="font-title text-title-md text-on-primary-container">The Broken Bridge</h2>
              <p className="font-body text-body-md text-on-primary-container">Conditionals (if/else)</p>
            </Link>

            <Link
              to="/course-checkpoint"
              className="rounded-md bg-glass/90 backdrop-blur-md border border-secondary/50 p-4 flex flex-col gap-2 hover:border-secondary"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-secondary">03 · Preview</span>
                <span className="font-mono text-mono-sm text-text-secondary">☆☆☆</span>
              </div>
              <h2 className="font-title text-title-md text-text-primary">Crater Field</h2>
              <p className="font-body text-body-md text-text-secondary">For &amp; While Loops</p>
            </Link>

            <div className="rounded-md bg-glass/75 backdrop-blur-md border border-outline-variant p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-text-secondary">04 · Locked</span>
                <AppIcon name="lock" size={16} className="text-text-secondary" />
              </div>
              <h2 className="font-title text-title-md text-text-primary">Abandoned Factory</h2>
              <p className="font-body text-body-md text-text-secondary">Reusable Functions</p>
            </div>

            <div className="rounded-md bg-glass/75 backdrop-blur-md border border-xp-gold/40 p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-xp-gold">05 · Boss</span>
                <AppIcon name="rocket_launch" size={16} className="text-xp-gold" />
              </div>
              <h2 className="font-title text-title-md text-text-primary">Spaceship Launchpad</h2>
              <p className="font-body text-body-md text-text-secondary">Final Repair Challenge</p>
            </div>
          </div>
        </section>

        {/* Unlockable Cosmetics & Course Certificate Track */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex items-center gap-4">
            <img
              src="/images/avatar_student_pixel.jpg"
              alt="Adventurer Cosmetic"
              className="w-14 h-14 rounded-md border border-primary object-cover"
            />
            <div>
              <p className="font-label text-label-sm text-secondary">Unlockable Cosmetic</p>
              <p className="font-title text-title-md text-text-primary">Scrapyard Welder Visor</p>
              <p className="font-body text-body-md text-text-secondary">Unlocks at 9 Stars</p>
            </div>
          </article>
          <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex items-center gap-4">
            <AppIcon name="military_tech" size={36} className="text-xp-gold" />
            <div>
              <p className="font-label text-label-sm text-xp-gold">Skill Badge</p>
              <p className="font-title text-title-md text-text-primary">Control Flow Architect</p>
              <p className="font-body text-body-md text-text-secondary">Clear Ch. 02 &amp; Ch. 03</p>
            </div>
          </article>
          <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex items-center gap-4">
            <AppIcon name="workspace_premium" size={36} className="text-success" />
            <div>
              <p className="font-label text-label-sm text-success">Course Certificate</p>
              <p className="font-title text-title-md text-text-primary">Python Fundamentals</p>
              <p className="font-body text-body-md text-text-secondary">20% Complete · 400 XP earned</p>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
};
