import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AppIcon, type IconName } from '../components/AppIcon';

const GUIDES: { icon: IconName; color: string; title: string; desc: string }[] = [
  {
    icon: 'explore',
    color: 'text-primary',
    title: 'Kingdom Unlocks',
    desc: 'How XP levels and prerequisite missions unlock locked worlds.',
  },
  {
    icon: 'smart_toy',
    color: 'text-secondary',
    title: 'AI Companion & PDFs',
    desc: 'Supported file formats and citation-grounded Q&A tips.',
  },
  {
    icon: 'favorite',
    color: 'text-xp-gold',
    title: 'Hearts & Streaks',
    desc: 'Refilling quiz hearts with coins and protecting daily streaks.',
  },
];

export const HelpDeskPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [kingdom, setKingdom] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredGuides = GUIDES.filter(
    (g) =>
      !query.trim() ||
      g.title.toLowerCase().includes(query.toLowerCase()) ||
      g.desc.toLowerCase().includes(query.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTopic('');
    setKingdom('');
  };

  return (
    <AppShell activeNav="help-desk">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0 max-w-5xl">
        <div className="flex flex-col gap-3">
          <h1 className="font-headline text-headline-lg text-text-primary">Help Desk</h1>
          <p className="font-body text-body-md text-text-secondary">
            Search guides on kingdoms, XP mechanics, AI PDF uploads, or submit a support request.
          </p>
          <div className="relative max-w-xl">
            <AppIcon
              name="search"
              size={18}
              className="pointer-events-none absolute left-3.5 top-3 text-text-secondary"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help articles (e.g., unlock kingdoms, streak freeze)..."
              className="w-full rounded bg-surface border border-outline pl-10 pr-4 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/60 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          {filteredGuides.map((guide) => (
            <article key={guide.title} className="rounded-md bg-glass/85 border border-outline-variant p-5 flex flex-col gap-2">
              <AppIcon name={guide.icon} size={24} className={guide.color} />
              <h2 className="font-title text-title-md text-text-primary">{guide.title}</h2>
              <p className="font-body text-body-md text-text-secondary">{guide.desc}</p>
            </article>
          ))}
        </section>

        <form onSubmit={handleSubmit} className="rounded-md bg-surface border border-outline-variant p-6 flex flex-col gap-4">
          <h2 className="font-title text-title-lg text-text-primary">Submit a Support Ticket</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-text-primary">Topic</span>
              <input
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="e.g., Video playback or XP sync"
                className="rounded bg-background border border-outline px-3.5 py-2 font-body text-body-md text-text-primary focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-text-primary">Kingdom (Optional)</span>
              <input
                type="text"
                value={kingdom}
                onChange={(e) => setKingdom(e.target.value)}
                placeholder="Python Kingdom"
                className="rounded bg-background border border-outline px-3.5 py-2 font-body text-body-md text-text-primary focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="w-fit rounded bg-primary px-5 py-2.5 font-label text-label-lg text-on-primary hover:brightness-110"
            >
              Send Support Request
            </button>
            {submitted && (
              <span className="rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container">
                Ticket #PRG-408 logged — PRAGYA Support will reply shortly.
              </span>
            )}
          </div>
        </form>
      </main>
    </AppShell>
  );
};
