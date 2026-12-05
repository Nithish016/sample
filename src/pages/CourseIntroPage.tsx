import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';

export const CourseIntroPage: React.FC = () => {
  return (
    <AppShell activeNav="courses" coursesTarget="adventures" compactIntroShell>
      <main className="flex-1 min-w-0 p-gutter-lg flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/course-adventures"
            className="inline-flex items-center gap-2 font-label text-label-md text-text-secondary hover:text-text-primary"
          >
            <AppIcon name="arrow_back" size={18} />
            <span>Back to All 12 Story Adventures</span>
          </Link>
          <span className="rounded-full bg-secondary-container/80 border border-secondary/40 px-3 py-1 font-mono text-mono-sm text-on-secondary-container">
            Programming Fundamentals · Grid Puzzle
          </span>
        </div>

        {/* Story Introduction Hero */}
        <section className="relative rounded-lg overflow-hidden border border-primary/40 bg-surface min-h-[340px] flex items-end">
          <img
            src="/images/rusty_junk_planet.jpg"
            alt="Junk Planet 3D Adventure Environment"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 w-full bg-gradient-to-t from-background via-background/90 to-transparent p-6 lg:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-mono-sm text-secondary uppercase tracking-wider">
                Episode 01 · Junk Planet Expedition
              </span>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-text-primary">
                Rusty the Lost Robot
              </h1>
              <p className="font-body text-body-lg text-text-secondary text-pretty">
                Stranded on Junk Planet 7G after a meteor storm, Rusty&apos;s memory core is scrambled. Program his movement grid, dodge plasma hazards, and rebuild his starship one Python concept at a time.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/course-gameplay"
                  className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-label text-label-lg text-on-primary shadow-[0_0_24px_rgba(139,124,255,0.45)]"
                >
                  <AppIcon name="play_arrow" size={20} />
                  <span>Continue Chapter 02: Broken Bridge</span>
                </Link>
                <Link
                  to="/course-world-map"
                  className="inline-flex items-center gap-2 rounded bg-glass/90 border border-outline-variant px-5 py-3 font-label text-label-lg text-text-primary hover:border-secondary"
                >
                  <AppIcon name="map" size={20} className="text-secondary" />
                  <span>Open Junk Planet Map</span>
                </Link>
              </div>
            </div>

            {/* Main Character & AI Companion Card */}
            <div className="rounded-md bg-glass/90 backdrop-blur-md border border-outline-variant p-4 flex items-center gap-4 shrink-0">
              <img
                src="/images/rusty_robot_pixel.jpg"
                alt="Rusty Mission Guide"
                className="w-16 h-16 rounded-md object-cover border-2 border-xp-gold pragya-character-idle"
              />
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-xp-gold">Mission Guide</span>
                <span className="font-title text-title-md text-text-primary">Rusty (Unit #7G)</span>
                <span className="font-body text-body-md text-text-secondary">&quot;Help me repair my core!&quot;</span>
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Breakdown */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <section className="xl:col-span-7 rounded-md bg-glass/85 border border-outline-variant p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-text-primary">Journey Locations (5 Chapters)</h2>
              <span className="font-mono text-mono-sm text-xp-gold tabular-nums">1 / 5 Cleared</span>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                to="/mission-complete"
                className="rounded bg-surface/90 border border-success/40 p-4 flex items-center justify-between gap-4 hover:border-success"
              >
                <div className="flex items-center gap-3">
                  <AppIcon name="check_circle" size={22} filled className="text-success" />
                  <div>
                    <p className="font-title text-title-md text-text-primary">1. Scrapyard Clearing — Repair Rusty</p>
                    <p className="font-body text-body-md text-text-secondary">
                      Concept: Variables &amp; Data Types (collecting spare parts)
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-success shrink-0">3/3 Stars</span>
              </Link>

              <Link
                to="/course-gameplay"
                className="rounded bg-primary-container/35 border border-primary/60 p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <AppIcon name="bolt" size={22} className="text-primary" />
                  <div>
                    <p className="font-title text-title-md text-text-primary">2. The Broken Bridge — Hazard Detection</p>
                    <p className="font-body text-body-md text-text-secondary">
                      Concept: Conditional Statements (if / elif / else)
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-primary px-3 py-1 font-label text-label-sm text-on-primary shrink-0">Active</span>
              </Link>

              <Link
                to="/course-checkpoint"
                className="rounded bg-surface/80 border border-outline-variant p-4 flex items-center justify-between gap-4 hover:border-secondary"
              >
                <div className="flex items-center gap-3">
                  <AppIcon name="autorenew" size={22} className="text-secondary" />
                  <div>
                    <p className="font-title text-title-md text-text-primary">3. Crater Field — Scattered Components</p>
                    <p className="font-body text-body-md text-text-secondary">
                      Concept: Loops (for &amp; while repeated movements)
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-text-secondary shrink-0">Next</span>
              </Link>

              <div className="rounded bg-surface/60 border border-outline-variant p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <AppIcon name="precision_manufacturing" size={22} className="text-text-secondary" />
                  <div>
                    <p className="font-title text-title-md text-text-primary">4. Abandoned Factory — Reusable Commands</p>
                    <p className="font-body text-body-md text-text-secondary">Concept: Functions &amp; Parameters</p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-text-secondary shrink-0">Locked</span>
              </div>

              <div className="rounded bg-surface/60 border border-outline-variant p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <AppIcon name="rocket_launch" size={22} className="text-xp-gold" />
                  <div>
                    <p className="font-title text-title-md text-text-primary">5. Launchpad Boss — Repair the Spaceship</p>
                    <p className="font-body text-body-md text-text-secondary">
                      Final Challenge: Combine all concepts to launch
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-xp-gold shrink-0">Boss</span>
              </div>
            </div>
          </section>

          <aside className="xl:col-span-5 flex flex-col gap-4">
            <section className="rounded-md bg-glass/85 border border-outline-variant p-6 flex flex-col gap-3">
              <h2 className="font-title text-title-lg text-text-primary">Unique Gameplay Mechanic</h2>
              <p className="font-body text-body-md text-text-secondary">
                Write compact Python command blocks to steer Rusty across a 6x5 hazard grid. Every tile reacts to your logic in real time.
              </p>
              <div className="rounded bg-background border border-outline-variant p-3 font-mono text-mono-sm text-secondary">
                <div>if sensor == &quot;gap&quot;:</div>
                <div className="pl-4 text-primary">rusty.jump_bridge()</div>
                <div>else:</div>
                <div className="pl-4 text-text-primary">rusty.move_forward()</div>
              </div>
            </section>

            <section className="rounded-md bg-glass/85 border border-xp-gold/40 p-6 flex flex-col gap-3">
              <h2 className="font-title text-title-lg text-xp-gold">Adventure Rewards</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded bg-surface p-3 border border-outline-variant">
                  <p className="font-mono text-mono-sm text-xp-gold">+1,200 XP</p>
                  <p className="font-body text-body-md text-text-secondary">Mastery XP</p>
                </div>
                <div className="rounded bg-surface p-3 border border-outline-variant">
                  <p className="font-mono text-mono-sm text-secondary">Scrapyard Visor</p>
                  <p className="font-body text-body-md text-text-secondary">Pixel Cosmetic</p>
                </div>
                <div className="rounded bg-surface p-3 border border-outline-variant">
                  <p className="font-mono text-mono-sm text-primary">Logic Pioneer</p>
                  <p className="font-body text-body-md text-text-secondary">Skill Badge</p>
                </div>
                <div className="rounded bg-surface p-3 border border-outline-variant">
                  <p className="font-mono text-mono-sm text-success">Verified Cert</p>
                  <p className="font-body text-body-md text-text-secondary">On Boss Clear</p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </AppShell>
  );
};
