import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';

const RESOURCES = [
  {
    id: 'closures',
    icon: 'picture_as_pdf' as const,
    iconBg: 'bg-primary-container text-on-primary-container',
    format: 'PDF · 2.4 MB',
    title: 'Python Closures & Decorators Guide',
    summary: '18 pages · Annotated with memory frame diagrams.',
    cta: 'Ask AI Companion about this PDF →',
    previewTitle: 'Python Closures Guide',
    previewPage: 'Page 4 — Enclosing Scope',
    previewText: 'A closure retains a reference to variables from its enclosing lexical scope even after the outer function has returned.',
  },
  {
    id: 'trees',
    icon: 'slideshow' as const,
    iconBg: 'bg-secondary-container text-on-secondary-container',
    format: 'PPTX · 4.1 MB',
    title: 'Trees, AVL & Graph Traversal Deck',
    summary: '42 slides · BFS, DFS, Dijkstra, and rotation cases.',
    cta: 'Ask AI Companion about these slides →',
    previewTitle: 'Trees, AVL & Graphs',
    previewPage: 'Slide 19 — LL & RL Rotations',
    previewText: 'When a subtree balance factor exceeds ±1, single or double rotations restore O(log n) lookup height guarantees.',
  },
  {
    id: 'sql',
    icon: 'sticky_note_2' as const,
    iconBg: 'bg-xp-gold-container text-on-xp-gold-container',
    format: 'NOTES',
    title: 'SQL Joins & Indexing Cheat Sheet',
    summary: 'Quick B-Tree index rules and query plan tips.',
    cta: 'Generate practice quiz →',
    previewTitle: 'SQL Indexing Cheat Sheet',
    previewPage: 'Section 2 — B-Tree Composite Keys',
    previewText: 'Leftmost prefix ordering allows a single composite index on (kingdom_id, xp) to accelerate filtered range scans.',
  },
];

export const StudyResourcesPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState('closures');
  const selected = RESOURCES.find((r) => r.id === selectedId) ?? RESOURCES[0];

  return (
    <AppShell activeNav="study-resources">
      <main className="flex-1 p-gutter-lg grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg min-w-0">
        <section className="xl:col-span-8 flex flex-col gap-5">
          <div>
            <h1 className="font-headline text-headline-lg text-text-primary">Study Resources</h1>
            <p className="font-body text-body-md text-text-secondary">
              Curated PDFs, lecture slide decks, and quick-reference cheat sheets ready for AI Q&amp;A.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {RESOURCES.map((res) => {
              const isSelected = res.id === selectedId;
              return (
                <article
                  key={res.id}
                  onClick={() => setSelectedId(res.id)}
                  className={`cursor-pointer rounded-md bg-glass/85 border p-5 flex flex-col justify-between gap-3 h-full transition-colors ${
                    isSelected ? 'border-primary/50' : 'border-outline-variant hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded ${res.iconBg}`}>
                      <AppIcon name={res.icon} size={20} />
                    </span>
                    <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-mono-sm text-text-secondary">
                      {res.format}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-title text-title-md text-text-primary">{res.title}</h2>
                    <p className="font-body text-body-md text-text-secondary mt-1">{res.summary}</p>
                  </div>
                  <Link
                    to="/ai-companion"
                    onClick={(e) => e.stopPropagation()}
                    className="font-label text-label-md text-secondary hover:underline"
                  >
                    {res.cta}
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* Document Preview Panel */}
        <aside className="xl:col-span-4 rounded-lg bg-surface border border-outline-variant p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-primary">Selected Preview</span>
            <h2 className="font-title text-title-md text-text-primary">{selected.previewTitle}</h2>
            <div className="rounded bg-background border border-outline-variant p-4 font-body text-body-md text-text-secondary space-y-2">
              <p className="text-text-primary font-label">{selected.previewPage}</p>
              <p>{selected.previewText}</p>
            </div>
          </div>
          <Link
            to="/ai-companion"
            className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary px-4 py-2.5 font-label text-label-lg text-on-primary hover:brightness-110"
          >
            <AppIcon name="smart_toy" size={18} />
            <span>Open in AI Companion</span>
          </Link>
        </aside>
      </main>
    </AppShell>
  );
};
