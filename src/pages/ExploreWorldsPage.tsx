import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { KINGDOMS } from '../data/pragyaData';
import { usePragya } from '../context/PragyaContext';

type WorldFilter = 'all' | 'in_progress' | 'available' | 'locked';

export const ExploreWorldsPage: React.FC = () => {
  const [filter, setFilter] = useState<WorldFilter>('all');
  const { setSelectedKingdomId } = usePragya();

  const filtered = KINGDOMS.filter((k) => {
    if (filter === 'all') return true;
    return k.status === filter;
  });

  return (
    <AppShell activeNav="explore">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        {/* Header & Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-text-primary">Explore Worlds</h1>
            <p className="font-body text-body-md text-text-secondary">
              Navigate the 3D archipelago and inspect unlock requirements for all eight kingdoms.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'all' as const, label: 'All (8)' },
              { key: 'in_progress' as const, label: 'In Progress (4)' },
              { key: 'available' as const, label: 'Available (1)' },
              { key: 'locked' as const, label: 'Locked (3)' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={
                  filter === tab.key
                    ? 'rounded-full bg-primary px-4 py-1.5 font-label text-label-md text-on-primary'
                    : 'rounded-full bg-glass border border-outline-variant px-4 py-1.5 font-label text-label-md text-text-primary hover:border-primary'
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Expanded 3D World Map */}
        <section className="relative rounded-lg overflow-hidden border border-primary/40 min-h-[380px] bg-surface shadow-[0_16px_48px_rgba(8,13,24,0.8)]">
          <img
            src="/images/world_fantasy_map.jpg"
            alt="Full 3D Fantasy World Map"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-background/30" />
          <div className="relative z-10 p-5 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-glass/85 backdrop-blur-md border border-outline-variant px-3.5 py-1.5 font-label text-label-md text-text-primary">
              <AppIcon name="3d_rotation" size={16} className="text-secondary" />
              Isometric World Camera · Click any island to fast-travel
            </span>
            <Link
              to="/course-adventures"
              className="inline-flex items-center gap-2 rounded-full bg-primary-container/90 border border-primary/40 px-4 py-1.5 font-label text-label-md text-on-primary-container hover:brightness-110"
            >
              <AppIcon name="map" size={16} />
              <span>12 Story Adventures</span>
            </Link>
          </div>
        </section>

        {/* Kingdom Directory Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
          {filtered.map((kingdom) => {
            if (kingdom.status === 'locked') {
              return (
                <div
                  key={kingdom.id}
                  className="rounded-md bg-surface/80 border border-outline-variant p-4 flex flex-col justify-between gap-3 opacity-80"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-surface-variant px-2.5 py-0.5 font-label text-label-sm text-text-secondary">
                        <AppIcon name="lock" size={12} />
                        Locked
                      </span>
                      <span className="font-mono text-mono-sm text-text-secondary">{kingdom.levelReq}</span>
                    </div>
                    <h2 className="font-title text-title-md text-text-secondary">{kingdom.name}</h2>
                    <p className="font-body text-body-md text-text-secondary mt-1">{kingdom.shortDesc}</p>
                  </div>
                  <span className="font-label text-label-sm text-text-secondary">{kingdom.pendingText}</span>
                </div>
              );
            }

            return (
              <Link
                key={kingdom.id}
                to="/course-details"
                onClick={() => setSelectedKingdomId(kingdom.id)}
                className={`rounded-md bg-glass/85 border ${
                  kingdom.id === 'python' ? 'border-primary/50 hover:border-primary' : 'border-outline-variant hover:border-primary'
                } p-4 flex flex-col justify-between gap-3 transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`rounded-full px-2.5 py-0.5 font-label text-label-sm ${kingdom.badgeContainerClass}`}>
                      {kingdom.statusLabel}
                    </span>
                    <span className={`font-mono text-mono-sm ${kingdom.textColorClass}`}>{kingdom.progress}%</span>
                  </div>
                  <h2 className="font-title text-title-md text-text-primary">{kingdom.name}</h2>
                  <p className="font-body text-body-md text-text-secondary mt-1">{kingdom.shortDesc}</p>
                </div>
                <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                  <div className={`h-full ${kingdom.progressBarClass}`} style={{ width: `${kingdom.progress}%` }} />
                </div>
              </Link>
            );
          })}
        </section>
      </main>
    </AppShell>
  );
};
