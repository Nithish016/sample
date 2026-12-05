import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { LEADERBOARD_DATA } from '../data/pragyaData';

type Tab = 'weekly' | 'monthly' | 'friends';

export const LeaderboardPage: React.FC = () => {
  const [tab, setTab] = useState<Tab>('weekly');
  const rows = LEADERBOARD_DATA[tab];
  const first = rows.find((r) => r.rank === 1) ?? rows[0];
  const second = rows.find((r) => r.rank === 2) ?? rows[1] ?? rows[0];
  const third = rows.find((r) => r.rank === 3) ?? rows[2] ?? rows[0];

  return (
    <AppShell activeNav="leaderboard">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-text-primary">Leaderboard</h1>
            <p className="font-body text-body-md text-text-secondary">
              Arcane League rankings reset every Sunday at midnight.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded bg-surface p-1 border border-outline-variant">
            {(
              [
                { key: 'weekly', label: 'Weekly' },
                { key: 'monthly', label: 'Monthly' },
                { key: 'friends', label: 'Friends' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={
                  tab === item.key
                    ? 'rounded-sm bg-primary-container px-4 py-1.5 font-label text-label-md text-on-primary-container'
                    : 'rounded-sm px-4 py-1.5 font-label text-label-md text-text-secondary hover:text-text-primary'
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-headline-md text-text-secondary">#2</span>
              <div>
                <h2 className="font-title text-title-md text-text-primary">{second.name}</h2>
                <p className="font-label text-label-sm text-text-secondary">{second.title}</p>
              </div>
            </div>
            <span className="font-mono text-mono-md text-xp-gold">{second.xp}</span>
          </article>

          <article className="rounded-md bg-glass/90 border border-xp-gold/60 p-5 flex items-center justify-between shadow-[0_0_24px_rgba(255,200,87,0.18)]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-headline-md text-xp-gold">#1</span>
              <div>
                <h2 className="font-title text-title-md text-text-primary">{first.name}</h2>
                <p className="font-label text-label-sm text-xp-gold">{first.title}</p>
              </div>
            </div>
            <span className="font-mono text-mono-md text-xp-gold">{first.xp}</span>
          </article>

          <article className="rounded-md bg-glass/85 border border-primary/50 p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-headline-md text-primary">#3</span>
              <div>
                <h2 className="font-title text-title-md text-text-primary">{third.name}</h2>
                <p className="font-label text-label-sm text-primary">{third.title}</p>
              </div>
            </div>
            <span className="font-mono text-mono-md text-xp-gold">{third.xp}</span>
          </article>
        </section>

        {/* Ranking Table */}
        <section className="rounded-md bg-surface border border-outline-variant overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-background/60">
                <th className="px-5 py-3.5 font-label text-label-md text-text-secondary">Rank</th>
                <th className="px-5 py-3.5 font-label text-label-md text-text-secondary">Adventurer</th>
                <th className="px-5 py-3.5 font-label text-label-md text-text-secondary">Kingdom Focus</th>
                <th className="px-5 py-3.5 font-label text-label-md text-text-secondary">Streak</th>
                <th className="px-5 py-3.5 font-label text-label-md text-text-secondary text-right">Weekly XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {rows.map((row) => (
                <tr key={row.name} className={row.isYou ? 'bg-primary-container/30' : ''}>
                  <td className={`px-5 py-3.5 font-mono text-mono-md ${row.rank === 1 ? 'text-xp-gold' : row.isYou ? 'text-primary' : 'text-text-secondary'}`}>
                    {row.rank}
                  </td>
                  <td className="px-5 py-3.5 font-title text-title-md text-text-primary">{row.name}</td>
                  <td className={`px-5 py-3.5 font-body text-body-md ${row.isYou ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {row.kingdom}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-mono-sm text-warning">{row.streak}</td>
                  <td className="px-5 py-3.5 font-mono text-mono-md text-xp-gold text-right">{row.xp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </AppShell>
  );
};
