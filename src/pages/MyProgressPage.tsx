import React from 'react';
import { AppShell } from '../components/AppShell';

const SKILL_BARS = [
  { name: 'Python Kingdom', pct: 75, textColor: 'text-primary', barColor: 'bg-primary' },
  { name: 'Data Structures Forest', pct: 60, textColor: 'text-success', barColor: 'bg-success' },
  { name: 'DBMS City', pct: 45, textColor: 'text-secondary', barColor: 'bg-secondary' },
  { name: 'Java Kingdom', pct: 35, textColor: 'text-warning', barColor: 'bg-warning' },
  { name: 'Computer Networks Ocean', pct: 20, textColor: 'text-secondary', barColor: 'bg-secondary' },
];

const WEEKLY_BARS = [
  { day: 'M', height: '45%', cls: 'bg-primary/60' },
  { day: 'T', height: '65%', cls: 'bg-primary/70' },
  { day: 'W', height: '55%', cls: 'bg-primary/60' },
  { day: 'T', height: '90%', cls: 'bg-primary' },
  { day: 'F', height: '75%', cls: 'bg-primary/80' },
  { day: 'S', height: '95%', cls: 'bg-secondary' },
  { day: 'S', height: '60%', cls: 'bg-xp-gold' },
];

export const MyProgressPage: React.FC = () => {
  return (
    <AppShell activeNav="progress">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        <div>
          <h1 className="font-headline text-headline-lg text-text-primary">My Progress &amp; Skill Mastery</h1>
          <p className="font-body text-body-md text-text-secondary">
            Track XP velocity, kingdom completion, and AI-detected weak topics.
          </p>
        </div>

        {/* Top KPI Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
          <div className="rounded-md bg-glass/85 border border-outline-variant p-5">
            <span className="font-label text-label-md text-text-secondary">Total XP Earned</span>
            <p className="font-mono text-headline-md text-xp-gold mt-1 tabular-nums">14,850 XP</p>
          </div>
          <div className="rounded-md bg-glass/85 border border-outline-variant p-5">
            <span className="font-label text-label-md text-text-secondary">Missions Completed</span>
            <p className="font-mono text-headline-md text-primary mt-1 tabular-nums">46 / 128</p>
          </div>
          <div className="rounded-md bg-glass/85 border border-outline-variant p-5">
            <span className="font-label text-label-md text-text-secondary">Quiz Accuracy</span>
            <p className="font-mono text-headline-md text-success mt-1 tabular-nums">86.4%</p>
          </div>
          <div className="rounded-md bg-glass/85 border border-outline-variant p-5">
            <span className="font-label text-label-md text-text-secondary">Current Streak</span>
            <p className="font-mono text-headline-md text-warning mt-1 tabular-nums">12 Days</p>
          </div>
        </section>

        {/* Skill Mastery Bars + Weekly XP */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg">
          <section className="xl:col-span-7 rounded-md bg-surface border border-outline-variant p-6 flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-text-primary">Kingdom Skill-Tree Mastery</h2>
            <div className="flex flex-col gap-4">
              {SKILL_BARS.map((bar) => (
                <div key={bar.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-label text-label-md text-text-primary">{bar.name}</span>
                    <span className={`font-mono text-mono-sm ${bar.textColor}`}>{bar.pct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-background overflow-hidden">
                    <div className={`h-full ${bar.barColor}`} style={{ width: `${bar.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="xl:col-span-5 rounded-md bg-glass/85 border border-outline-variant p-6 flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-title text-title-lg text-text-primary mb-2">Weekly XP Activity</h2>
              <p className="font-body text-body-md text-text-secondary">
                You earned +1,420 XP this week (+18% vs last week).
              </p>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-40 pt-4">
              {WEEKLY_BARS.map((bar, idx) => (
                <div key={`${bar.day}-${idx}`} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <div className={`w-full rounded-sm ${bar.cls}`} style={{ height: bar.height }} />
                  <span className="font-mono text-mono-sm text-text-secondary">{bar.day}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </AppShell>
  );
};
