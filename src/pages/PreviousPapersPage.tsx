import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';

export const PreviousPapersPage: React.FC = () => {
  return (
    <AppShell activeNav="previous-papers">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-text-primary">Previous Papers</h1>
            <p className="font-body text-body-md text-text-secondary">
              Simulate past university &amp; competitive CS exams with timed scoring and AI solution walkthroughs.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-surface border border-outline-variant px-3.5 py-1.5 font-label text-label-md text-text-primary">
              2025 · 2024 · 2023
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md items-stretch">
          <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-label text-label-sm text-on-primary-container">
                  2025 End-Sem
                </span>
                <span className="font-mono text-mono-sm text-success">Best: 88%</span>
              </div>
              <h2 className="font-title text-title-md text-text-primary">CS-204 Data Structures &amp; Algorithms</h2>
              <p className="font-body text-body-md text-text-secondary">
                60 questions · 90 min · Trees, Graphs, Dynamic Programming
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <Link
                to="/quiz-game"
                className="flex-1 text-center rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary hover:brightness-110"
              >
                Retake Exam
              </Link>
              <Link
                to="/ai-companion"
                className="rounded border border-outline px-3.5 py-2 font-label text-label-md text-text-primary hover:border-secondary"
              >
                AI Review
              </Link>
            </div>
          </article>

          <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-label text-label-sm text-on-secondary-container">
                  2024 Mid-Sem
                </span>
                <span className="font-mono text-mono-sm text-xp-gold">+250 XP</span>
              </div>
              <h2 className="font-title text-title-md text-text-primary">CS-301 Database Systems</h2>
              <p className="font-body text-body-md text-text-secondary">
                45 questions · 60 min · Relational Algebra, SQL, Normalization
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <Link
                to="/quiz-game"
                className="flex-1 text-center rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary hover:brightness-110"
              >
                Start Attempt
              </Link>
              <Link
                to="/study-resources"
                className="rounded border border-outline px-3.5 py-2 font-label text-label-md text-text-primary hover:border-primary"
              >
                Notes
              </Link>
            </div>
          </article>

          <article className="rounded-md bg-glass/85 border border-outline-variant p-5 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-warning-container px-2.5 py-0.5 font-label text-label-sm text-on-warning-container">
                  2024 Gate Mock
                </span>
                <span className="font-mono text-mono-sm text-xp-gold">+320 XP</span>
              </div>
              <h2 className="font-title text-title-md text-text-primary">Computer Networks &amp; OS Combined</h2>
              <p className="font-body text-body-md text-text-secondary">
                65 questions · 120 min · TCP/IP, Deadlocks, Paging
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <Link
                to="/quiz-game"
                className="flex-1 text-center rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary hover:brightness-110"
              >
                Start Attempt
              </Link>
              <Link
                to="/study-resources"
                className="rounded border border-outline px-3.5 py-2 font-label text-label-md text-text-primary hover:border-primary"
              >
                Notes
              </Link>
            </div>
          </article>
        </div>
      </main>
    </AppShell>
  );
};
