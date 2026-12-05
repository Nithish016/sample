import React, { useEffect, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { api } from '../lib/api';
import { usePragya } from '../context/PragyaContext';

export const LeaderboardPage: React.FC = () => {
  const { currentUser } = usePragya();
  const [rows, setRows] = useState<Array<{rank:number;xp:number;level:number;user:{id:string;name:string}}>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    api.leaderboard().then(({leaderboard}) => { if (active) setRows(leaderboard); })
      .catch((err:unknown) => { if (active) setError(err instanceof Error ? err.message : 'Could not load leaderboard.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return (
    <AppShell activeNav="leaderboard">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        <div><h1 className="font-headline text-headline-lg text-text-primary">Leaderboard</h1><p className="font-body text-body-md text-text-secondary">Live rankings based on earned XP.</p></div>
        {loading && <p className="text-text-secondary">Loading leaderboard…</p>}
        {error && <p role="alert" className="rounded bg-error-container p-3 text-on-error-container">{error}</p>}
        {!loading && !error && <section className="rounded-md bg-surface border border-outline-variant overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead><tr className="border-b border-outline-variant bg-background/60"><th className="px-5 py-3.5">Rank</th><th className="px-5 py-3.5">Adventurer</th><th className="px-5 py-3.5">Level</th><th className="px-5 py-3.5 text-right">Total XP</th></tr></thead>
            <tbody className="divide-y divide-outline-variant">
              {rows.map((row) => <tr key={row.user.id} className={row.user.id === currentUser?.id ? 'bg-primary-container/30' : ''}>
                <td className="px-5 py-3.5 font-mono text-mono-md text-xp-gold">#{row.rank}</td>
                <td className="px-5 py-3.5 font-title text-title-md text-text-primary">{row.user.name}{row.user.id === currentUser?.id ? ' (You)' : ''}</td>
                <td className="px-5 py-3.5 text-text-secondary">Lv. {row.level}</td>
                <td className="px-5 py-3.5 font-mono text-mono-md text-xp-gold text-right">{row.xp.toLocaleString()}</td>
              </tr>)}
              {rows.length === 0 && <tr><td colSpan={4} className="p-5 text-text-secondary">No players have earned XP yet. Complete a lesson or quiz to appear here.</td></tr>}
            </tbody>
          </table>
        </section>}
      </main>
    </AppShell>
  );
};
