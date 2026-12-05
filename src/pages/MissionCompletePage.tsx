import React from 'react';
import { Link } from 'react-router-dom';
import { AppIcon } from '../components/AppIcon';

export const MissionCompletePage: React.FC = () => {
  return (
    <div className="bg-background text-on-background font-body antialiased min-h-screen flex items-center justify-center p-6">
      <main className="w-full max-w-4xl rounded-lg bg-glass/95 backdrop-blur-md border border-xp-gold/50 p-8 flex flex-col gap-6 shadow-[0_24px_64px_rgba(8,13,24,0.85)]">
        {/* Victory Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-outline-variant">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-lg bg-xp-gold-container border border-xp-gold flex items-center justify-center pragya-pulse-glow">
              <AppIcon name="emoji_events" size={32} filled className="text-xp-gold" />
            </div>
            <div>
              <span className="font-mono text-mono-sm text-success uppercase">Mission Cleared · 3/3 Mastery Stars</span>
              <h1 className="font-headline text-headline-lg text-text-primary">The Broken Bridge Unsealed!</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <img
              src="/images/rusty_robot_pixel.jpg"
              alt="Happy Rusty"
              className="w-14 h-14 rounded-md border-2 border-xp-gold object-cover pragya-character-idle"
            />
            <img
              src="/images/companion_robot_pixel.jpg"
              alt="Happy PRAGYA AI Companion"
              className="w-14 h-14 rounded-full border-2 border-secondary object-cover pragya-float"
            />
          </div>
        </div>

        {/* Rewards Earned Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-md bg-surface border border-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">Experience</span>
            <span className="font-headline text-headline-md text-xp-gold tabular-nums">+250 XP</span>
          </div>
          <div className="rounded-md bg-surface border border-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-label-sm text-text-secondary">Coins Earned</span>
            <span className="font-headline text-headline-md text-xp-gold tabular-nums">+80 Coins</span>
          </div>
          <div className="rounded-md bg-surface border border-primary/50 p-4 flex flex-col gap-1">
            <span className="font-label text-label-sm text-primary">Skill Badge</span>
            <span className="font-title text-title-md text-text-primary">Hazard Scout</span>
          </div>
          <div className="rounded-md bg-surface border border-secondary/50 p-4 flex flex-col gap-1">
            <span className="font-label text-label-sm text-secondary">Cosmetic Unlocked</span>
            <span className="font-title text-title-md text-text-primary">Cyan Jet-Pack</span>
          </div>
        </section>

        {/* Learning Mastery Summary */}
        <section className="rounded-md bg-surface/90 border border-outline-variant p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-text-primary">Mastery Verified: Conditional Statements</h2>
            <span className="font-mono text-mono-sm text-success">100% Accuracy</span>
          </div>
          <p className="font-body text-body-md text-text-secondary">
            You wrote clean <span className="font-mono text-text-primary">if / else</span> hazard detection logic with zero energy-cell collisions, unlocking{' '}
            <strong className="text-text-primary">Crater Field (Chapter 03)</strong>.
          </p>
          <div className="h-2 rounded-full bg-background border border-outline-variant overflow-hidden">
            <div className="h-full w-[40%] rounded-full bg-gradient-to-r from-primary via-secondary to-xp-gold" />
          </div>
          <span className="font-mono text-mono-sm text-text-secondary">
            Course Certificate Progress: 2 / 5 Locations Cleared
          </span>
        </section>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Link
            to="/course-world-map"
            className="inline-flex items-center gap-2 rounded bg-surface border border-outline-variant px-4 py-2.5 font-label text-label-md text-text-primary hover:border-secondary"
          >
            <AppIcon name="map" size={18} className="text-secondary" />
            <span>Return to Junk Planet Map</span>
          </Link>
          <Link
            to="/course-checkpoint"
            className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.4)]"
          >
            <span>Next Location: Crater Field</span>
            <AppIcon name="arrow_forward" size={18} />
          </Link>
        </div>
      </main>
    </div>
  );
};
