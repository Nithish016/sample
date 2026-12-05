import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { STORY_ADVENTURES } from '../data/pragyaData';

type GenreFilter = 'all' | 'puzzle' | 'simulation' | 'strategy';

export const CourseAdventuresPage: React.FC = () => {
  const [genre, setGenre] = useState<GenreFilter>('all');

  const visibleAdventures = STORY_ADVENTURES.filter((adv) => genre === 'all' || adv.genre === genre);

  return (
    <AppShell activeNav="courses" coursesTarget="adventures">
      <main className="flex-1 min-w-0 p-gutter-lg flex flex-col gap-6">
        {/* Featured Adventure Hero Banner */}
        <section className="relative rounded-lg overflow-hidden border border-primary/40 bg-surface">
          <img
            src="/images/rusty_junk_planet.jpg"
            alt="Rusty the Lost Robot Junk Planet 3D adventure"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="relative z-10 bg-gradient-to-r from-background/95 via-background/85 to-background/45 p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-primary-container border border-primary/50 px-3 py-1 font-label text-label-sm text-on-primary-container">
                  Featured Story Adventure
                </span>
                <span className="rounded-full bg-secondary-container/90 border border-secondary/40 px-3 py-1 font-mono text-mono-sm text-on-secondary-container">
                  Grid Command Puzzle
                </span>
              </div>
              <h1 className="font-headline text-headline-lg text-text-primary text-balance">
                Rusty the Lost Robot — Junk Planet
              </h1>
              <p className="font-body text-body-lg text-text-secondary text-pretty">
                Master Programming Fundamentals by guiding a stranded scrapyard robot across five hazard-filled locations using variables, conditionals, loops, and functions.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/course-intro"
                  className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-label-lg text-on-primary hover:opacity-95 shadow-[0_0_20px_rgba(139,124,255,0.4)]"
                >
                  <AppIcon name="play_arrow" size={20} />
                  <span>Enter Adventure</span>
                </Link>
                <Link
                  to="/course-world-map"
                  className="inline-flex items-center gap-2 rounded bg-glass/90 border border-outline-variant px-4 py-2.5 font-label text-label-lg text-text-primary hover:border-secondary"
                >
                  <AppIcon name="map" size={20} className="text-secondary" />
                  <span>View Chapter Map</span>
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-md bg-glass/90 backdrop-blur-md border border-outline-variant p-4 shrink-0">
              <img
                src="/images/rusty_robot_pixel.jpg"
                alt="Rusty the Lost Robot pixel sprite"
                className="w-16 h-16 rounded-md object-cover border-2 border-secondary pragya-float"
              />
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-secondary">Chapter 02 Active</span>
                <span className="font-title text-title-md text-text-primary">The Broken Bridge</span>
                <span className="font-mono text-mono-sm text-xp-gold tabular-nums">+1,200 XP · 5 Locations</span>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Genre Bar */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-text-primary">12 Interactive Story Courses</h2>
            <p className="font-body text-body-md text-text-secondary">
              Each course is a standalone game world with its own mechanics, characters, and boss challenge.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter adventures by genre">
            {(
              [
                { key: 'all', label: 'All 12 Worlds' },
                { key: 'puzzle', label: 'Puzzle & Logic' },
                { key: 'simulation', label: 'Simulations' },
                { key: 'strategy', label: 'Strategy & Defense' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setGenre(btn.key)}
                className={
                  genre === btn.key
                    ? 'rounded-full bg-primary-container border border-primary/50 px-3.5 py-1.5 font-label text-label-md text-on-primary-container'
                    : 'rounded-full bg-surface border border-outline-variant px-3.5 py-1.5 font-label text-label-md text-text-secondary hover:text-text-primary'
                }
              >
                {btn.label}
              </button>
            ))}
          </div>
        </section>

        {/* 12 Distinct Story Courses Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
          {visibleAdventures.map((adv) => (
            <article
              key={adv.id}
              className={`pragya-card-hover rounded-md bg-glass/85 border ${
                adv.featuredBorder ? 'border-primary/50' : 'border-outline-variant'
              } p-5 flex flex-col justify-between gap-4`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 font-mono text-mono-sm ${adv.tagClass}`}>
                    {adv.tag}
                  </span>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      adv.statusAccent ? 'text-xp-gold' : 'text-text-secondary'
                    }`}
                  >
                    {adv.status}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded bg-surface border ${adv.iconBorderClass} flex items-center justify-center shrink-0`}>
                    <AppIcon name={adv.icon} size={24} className={adv.iconColorClass} />
                  </div>
                  <div>
                    <h3 className="font-title text-title-md text-text-primary">{adv.title}</h3>
                    <p className="font-label text-label-sm text-secondary">{adv.subject}</p>
                  </div>
                </div>
                <p className="font-body text-body-md text-text-secondary text-pretty">{adv.description}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <span className="font-mono text-mono-sm text-text-secondary tabular-nums">{adv.meta}</span>
                <Link
                  to="/course-intro"
                  className={
                    adv.featuredBorder
                      ? 'rounded bg-primary px-3.5 py-1.5 font-label text-label-md text-on-primary'
                      : 'rounded bg-surface-variant border border-outline-variant px-3.5 py-1.5 font-label text-label-md text-text-primary hover:border-primary'
                  }
                >
                  {adv.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
    </AppShell>
  );
};
