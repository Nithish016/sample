import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { usePragya } from '../context/PragyaContext';

export const StudentProfilePage: React.FC = () => {
  const { studentName, coins, streakDays } = usePragya();

  return (
    <AppShell activeNav="profile">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0 max-w-5xl">
        {/* Identity Hero */}
        <section className="rounded-lg bg-glass/85 border border-primary/40 p-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src="/images/avatar_student_pixel.jpg"
              alt="Nithish Pixel Adventurer Avatar"
              className="w-24 h-24 rounded-md object-cover border-2 border-primary shadow-[0_0_24px_rgba(139,124,255,0.35)] pragya-character-idle"
            />
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2.5">
                <h1 className="font-headline text-headline-lg text-text-primary">{studentName}</h1>
                <span className="rounded-full bg-primary-container px-3 py-0.5 font-mono text-mono-sm text-on-primary-container">
                  Level 12
                </span>
              </div>
              <p className="font-body text-body-md text-secondary">Code Explorer · B.Tech Computer Science</p>
              <p className="font-label text-label-md text-text-secondary">
                14,850 Total XP · {coins.toLocaleString()} Gold Coins · {streakDays}-Day Streak
              </p>
            </div>
          </div>
          <Link
            to="/settings"
            className="rounded border border-outline px-4 py-2 font-label text-label-lg text-text-primary hover:border-primary"
          >
            Edit Profile
          </Link>
        </section>

        {/* Earned Achievement Badges */}
        <section className="flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-text-primary">Achievement Badges (4 Unlocked)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <article className="rounded-md bg-surface border border-xp-gold/40 p-4 flex flex-col gap-2">
              <AppIcon name="emoji_events" size={28} filled className="text-xp-gold" />
              <h3 className="font-title text-title-md text-text-primary">Violet Initiate</h3>
              <p className="font-body text-body-md text-text-secondary">Completed 10+ missions in Python Kingdom.</p>
            </article>
            <article className="rounded-md bg-surface border border-warning/40 p-4 flex flex-col gap-2">
              <AppIcon name="local_fire_department" size={28} filled className="text-warning" />
              <h3 className="font-title text-title-md text-text-primary">12-Day Flame</h3>
              <p className="font-body text-body-md text-text-secondary">Maintained a 12-day consecutive study streak.</p>
            </article>
            <article className="rounded-md bg-surface border border-secondary/40 p-4 flex flex-col gap-2">
              <AppIcon name="smart_toy" size={28} filled className="text-secondary" />
              <h3 className="font-title text-title-md text-text-primary">AI Collaborator</h3>
              <p className="font-body text-body-md text-text-secondary">Solved 25 concepts with PRAGYA AI Mentor.</p>
            </article>
            <article className="rounded-md bg-surface border border-success/40 p-4 flex flex-col gap-2">
              <AppIcon name="verified" size={28} filled className="text-success" />
              <h3 className="font-title text-title-md text-text-primary">Quiz Ace</h3>
              <p className="font-body text-body-md text-text-secondary">Scored 85%+ on a timed previous paper.</p>
            </article>
          </div>
        </section>
      </main>
    </AppShell>
  );
};
