import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { QUESTION_BANK_ITEMS } from '../data/pragyaData';

const CATEGORIES = ['All Kingdoms', 'Python', 'Data Structures', 'DBMS & SQL', 'Java'];

export const QuestionBankPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Kingdoms');

  const items = QUESTION_BANK_ITEMS.filter((q) => {
    const matchCategory = category === 'All Kingdoms' || q.category === category;
    const matchSearch =
      !search.trim() ||
      q.title.toLowerCase().includes(search.toLowerCase()) ||
      q.kingdom.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <AppShell activeNav="question-bank">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-text-primary">Question Bank</h1>
            <p className="font-body text-body-md text-text-secondary">
              Practice 420+ curated coding and theory problems across all eight kingdoms.
            </p>
          </div>
          <div className="relative w-full sm:w-80">
            <AppIcon
              name="search"
              size={18}
              className="pointer-events-none absolute left-3 top-2.5 text-text-secondary"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topic, tag, or problem..."
              className="w-full rounded bg-surface border border-outline pl-10 pr-4 py-2 font-body text-body-md text-text-primary placeholder:text-text-secondary/60 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={
                category === cat
                  ? 'rounded-full bg-primary px-4 py-1.5 font-label text-label-md text-on-primary'
                  : 'rounded-full bg-surface border border-outline-variant px-4 py-1.5 font-label text-label-md text-text-primary hover:border-primary'
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Question List */}
        <section className="rounded-md bg-surface border border-outline-variant divide-y divide-outline-variant">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-surface-variant/50 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <AppIcon
                  name={item.solved ? 'check_circle' : 'radio_button_unchecked'}
                  size={20}
                  className={item.solved ? 'text-success' : 'text-primary'}
                />
                <div>
                  <h2 className="font-title text-title-md text-text-primary">{item.title}</h2>
                  <p className="font-label text-label-sm text-text-secondary">{item.kingdom}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-2.5 py-0.5 font-label text-label-sm ${item.badgeClass}`}>
                  {item.difficulty}
                </span>
                <span className="font-mono text-mono-sm text-xp-gold">{item.xp}</span>
                <Link
                  to="/quiz-game"
                  className={
                    item.solved
                      ? 'rounded border border-outline px-3.5 py-1.5 font-label text-label-md text-text-primary hover:border-primary'
                      : 'rounded bg-primary px-3.5 py-1.5 font-label text-label-md text-on-primary hover:brightness-110'
                  }
                >
                  {item.actionLabel}
                </Link>
              </div>
            </div>
          ))}
        </section>
      </main>
    </AppShell>
  );
};
