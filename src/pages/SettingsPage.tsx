import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { usePragya } from '../context/PragyaContext';

export const SettingsPage: React.FC = () => {
  const {
    studentName,
    setStudentName,
    studentEmail,
    setStudentEmail,
    reducedMotion,
    setReducedMotion,
    streakReminders,
    setStreakReminders,
  } = usePragya();

  return (
    <AppShell activeNav="settings">
      <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg min-w-0 max-w-4xl">
        <div>
          <h1 className="font-headline text-headline-lg text-text-primary">Settings</h1>
          <p className="font-body text-body-md text-text-secondary">
            Manage your account, learning goals, notifications, and 3D world accessibility.
          </p>
        </div>

        {/* Account Identity */}
        <section className="rounded-md bg-surface border border-outline-variant p-6 flex flex-col gap-4">
          <h2 className="font-title text-title-lg text-text-primary">Account</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-text-primary">Display Name</span>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="rounded bg-background border border-outline px-3.5 py-2 font-body text-body-md text-text-primary focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-text-primary">Email Address</span>
              <input
                type="email"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                className="rounded bg-background border border-outline px-3.5 py-2 font-body text-body-md text-text-primary focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </label>
          </div>
        </section>

        {/* Accessibility & 3D World */}
        <section className="rounded-md bg-surface border border-outline-variant p-6 flex flex-col gap-4">
          <h2 className="font-title text-title-lg text-text-primary">Accessibility &amp; 3D Performance</h2>
          <label className="flex items-center justify-between gap-4 py-2 border-b border-outline-variant cursor-pointer">
            <div>
              <p className="font-title text-title-md text-text-primary">Reduced Motion</p>
              <p className="font-body text-body-md text-text-secondary">
                Pause floating 3D island and ambient cloud animations.
              </p>
            </div>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
              className="h-5 w-5 rounded bg-background border-outline text-primary focus:ring-secondary"
            />
          </label>
          <label className="flex items-center justify-between gap-4 py-2 cursor-pointer">
            <div>
              <p className="font-title text-title-md text-text-primary">Daily Streak Reminders</p>
              <p className="font-body text-body-md text-text-secondary">
                Receive a gentle reminder from your AI Companion at 7:00 PM.
              </p>
            </div>
            <input
              type="checkbox"
              checked={streakReminders}
              onChange={(e) => setStreakReminders(e.target.checked)}
              className="h-5 w-5 rounded bg-background border-outline text-primary focus:ring-secondary"
            />
          </label>
        </section>

        {/* Isolated Danger Zone */}
        <section className="rounded-md bg-surface border border-error/40 p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-title text-title-md text-error">Sign Out</h2>
            <p className="font-body text-body-md text-text-secondary">End your current session on this device.</p>
          </div>
          <Link
            to="/login-registration"
            className="rounded bg-error-container px-4 py-2 font-label text-label-lg text-on-error-container hover:brightness-110"
          >
            Sign Out
          </Link>
        </section>
      </main>
    </AppShell>
  );
};
