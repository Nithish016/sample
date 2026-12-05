import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AppIcon, PragyaLogoMark, type IconName } from './AppIcon';
import { usePragya } from '../context/PragyaContext';

interface NavItem {
  label: string;
  to: string;
  icon: IconName;
  accent?: boolean;
  key: string;
}

const CORE_NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', to: '/student-dashboard', icon: 'dashboard' },
  { key: 'explore', label: 'Explore Worlds', to: '/explore-worlds', icon: 'explore' },
  { key: 'courses', label: 'My Courses', to: '/course-details', icon: 'school' },
  { key: 'progress', label: 'My Progress', to: '/my-progress', icon: 'insights' },
  { key: 'quizzes', label: 'Quizzes', to: '/quiz-game', icon: 'quiz' },
  { key: 'question-bank', label: 'Question Bank', to: '/question-bank', icon: 'library_books' },
  { key: 'previous-papers', label: 'Previous Papers', to: '/previous-papers', icon: 'description' },
  { key: 'study-resources', label: 'Study Resources', to: '/study-resources', icon: 'menu_book' },
  { key: 'ai-companion', label: 'AI Companion', to: '/ai-companion', icon: 'smart_toy', accent: true },
  { key: 'leaderboard', label: 'Leaderboard', to: '/leaderboard', icon: 'leaderboard' },
  { key: 'help-desk', label: 'Help Desk', to: '/help-desk', icon: 'help' },
  { key: 'settings', label: 'Settings', to: '/settings', icon: 'settings' },
];

const ADVENTURE_INTRO_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', to: '/student-dashboard', icon: 'dashboard' },
  { key: 'explore', label: 'Explore Worlds', to: '/explore-worlds', icon: 'explore' },
  { key: 'courses', label: 'My Courses', to: '/course-adventures', icon: 'school' },
  { key: 'progress', label: 'My Progress', to: '/my-progress', icon: 'insights' },
  { key: 'quizzes', label: 'Quizzes', to: '/quiz-game', icon: 'quiz' },
  { key: 'ai-companion', label: 'AI Companion', to: '/ai-companion', icon: 'smart_toy', accent: true },
  { key: 'leaderboard', label: 'Leaderboard', to: '/leaderboard', icon: 'leaderboard' },
];

interface AppShellProps {
  children: React.ReactNode;
  activeNav?: string;
  showWeeklyChallenge?: boolean;
  coursesTarget?: 'details' | 'adventures';
  compactIntroShell?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  activeNav,
  showWeeklyChallenge = false,
  coursesTarget = 'details',
  compactIntroShell = false,
}) => {
  const { studentName, xp, coins, hearts, maxHearts, streakDays, unreadNotifications, clearNotifications } = usePragya();
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = (compactIntroShell ? ADVENTURE_INTRO_ITEMS : CORE_NAV_ITEMS).map((item) =>
    item.key === 'courses' && coursesTarget === 'adventures'
      ? { ...item, to: '/course-adventures' }
      : item
  );

  const isActive = (item: NavItem) => {
    if (activeNav) return item.key === activeNav;
    return location.pathname === item.to;
  };

  const xpPercent = Math.min(100, Math.round((xp / 3000) * 100));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 h-20 bg-surface/95 backdrop-blur-md border-b border-outline-variant px-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded bg-glass/80 border border-outline-variant text-text-primary hover:border-primary"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link
            to="/student-dashboard"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
          >
            <PragyaLogoMark />
            <span className="font-display text-title-lg text-text-primary tracking-tight">PRAGYA AI</span>
          </Link>

          <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-outline-variant">
            <span className="font-body text-body-md text-text-secondary">Welcome back,</span>
            <span className="font-label text-label-lg text-text-primary">{studentName}!</span>
          </div>
        </div>

        {/* Center: Level & XP Progress */}
        <div className="hidden lg:flex flex-col gap-1.5 w-80">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-text-primary">Level 12 — Code Explorer</span>
            <span className="font-mono text-mono-sm text-xp-gold tabular-nums">
              {xp.toLocaleString()} / 3,000 XP
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-background border border-outline-variant overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-xp-gold transition-all duration-hud-reward"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>

        {/* Right: Game HUD Indicators + Profile */}
        <div className="flex items-center gap-3 relative">
          <div
            className="hidden sm:flex items-center gap-2 rounded-full bg-glass/80 border border-outline-variant px-3 py-1.5"
            title="Gold Coins"
          >
            <AppIcon name="monetization_on" size={16} filled className="text-xp-gold" />
            <span className="font-mono text-mono-sm text-xp-gold tabular-nums">{coins.toLocaleString()}</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1.5 rounded-full bg-glass/80 border border-outline-variant px-3 py-1.5"
            title="Hearts Remaining"
          >
            <AppIcon name="favorite" size={16} filled className="text-error" />
            <span className="font-mono text-mono-sm text-text-primary tabular-nums">
              {hearts}/{maxHearts}
            </span>
          </div>

          {!compactIntroShell && (
            <>
              <div
                className="hidden md:flex items-center gap-1.5 rounded-full bg-glass/80 border border-outline-variant px-3 py-1.5"
                title="Daily Streak"
              >
                <AppIcon name="local_fire_department" size={16} filled className="text-warning" />
                <span className="font-mono text-mono-sm text-text-primary tabular-nums">{streakDays}d</span>
              </div>

              <button
                type="button"
                aria-label="Notifications"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  if (unreadNotifications > 0) clearNotifications();
                }}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded bg-glass/80 border border-outline-variant text-text-primary transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <AppIcon name="notifications" size={20} />
                {unreadNotifications > 0 && (
                  <span
                    role="status"
                    aria-label="Unread notifications"
                    className="absolute top-2 right-2 inline-block h-2 w-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(54,214,197,0.8)]"
                  />
                )}
              </button>
            </>
          )}

          <Link
            to="/student-profile"
            className={`flex items-center gap-2.5 rounded-full bg-glass/80 border pl-1.5 pr-3 py-1 transition-colors duration-state-change hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              location.pathname === '/student-profile' ? 'border-primary' : 'border-outline-variant'
            }`}
          >
            <img
              src="/images/avatar_student_pixel.jpg"
              alt="Nithish avatar"
              className="w-7 h-7 rounded-full object-cover border border-primary/50"
            />
            <span className="hidden md:inline font-label text-label-md text-text-primary">{studentName}</span>
            {!compactIntroShell && <AppIcon name="expand_more" size={16} className="text-text-secondary" />}
          </Link>

          {notifOpen && (
            <div className="absolute right-0 top-14 w-80 rounded-md bg-glass/95 backdrop-blur-md border border-primary/40 p-4 shadow-[0_16px_40px_rgba(8,13,24,0.85)] z-50 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-text-primary">Notifications</span>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  aria-label="Close notifications"
                  className="text-text-secondary hover:text-text-primary"
                >
                  <AppIcon name="close" size={16} />
                </button>
              </div>
              <div className="rounded bg-surface/90 border border-outline-variant p-3 text-body-md text-text-primary">
                <p className="font-label text-label-sm text-xp-gold">+150 XP Bonus Ready</p>
                <p className="text-text-secondary mt-0.5">Complete Mission 13 in Python Kingdom today.</p>
              </div>
              <div className="rounded bg-surface/90 border border-outline-variant p-3 text-body-md text-text-primary">
                <p className="font-label text-label-sm text-secondary">Rusty Story Quest</p>
                <p className="text-text-secondary mt-0.5">Chapter 02: The Broken Bridge awaits.</p>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Application Shell */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Mobile/Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div
              className="fixed inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-50 w-[240px] bg-surface border-r border-outline-variant p-4 flex flex-col justify-between overflow-y-auto">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const active = isActive(item);
                  return (
                    <Link
                      key={item.key}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={
                        active
                          ? 'flex items-center gap-3 rounded px-3 py-2.5 bg-primary-container/60 text-on-primary-container border border-primary/40 shadow-[0_0_16px_rgba(139,124,255,0.2)]'
                          : 'flex items-center gap-3 rounded px-3 py-2.5 text-text-secondary hover:bg-surface-variant hover:text-text-primary'
                      }
                    >
                      <AppIcon
                        name={item.icon}
                        size={20}
                        filled={active}
                        className={item.accent && !active ? 'text-secondary' : ''}
                      />
                      <span className="font-label text-label-lg">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </aside>
          </div>
        )}

        {/* Persistent Desktop Left Sidebar */}
        <aside className="hidden lg:flex flex-col w-[228px] shrink-0 bg-surface border-r border-outline-variant p-4 justify-between">
          <nav aria-label="Primary Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'flex items-center gap-3 rounded px-3 py-2.5 bg-primary-container/60 text-on-primary-container border border-primary/40 shadow-[0_0_16px_rgba(139,124,255,0.2)] transition-colors duration-state-change'
                      : 'flex items-center gap-3 rounded px-3 py-2.5 text-text-secondary hover:bg-surface-variant hover:text-text-primary transition-colors duration-state-change'
                  }
                >
                  <AppIcon
                    name={item.icon}
                    size={20}
                    filled={active}
                    className={item.accent && !active ? 'text-secondary' : ''}
                  />
                  <span className="font-label text-label-lg">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {showWeeklyChallenge && (
            <div className="rounded-md bg-glass/70 border border-outline-variant p-3.5 flex flex-col gap-2 mt-4">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-secondary">Weekly Challenge</span>
                <span className="font-mono text-mono-sm text-xp-gold">+400 XP</span>
              </div>
              <p className="font-body text-body-md text-text-primary text-pretty">Solve 15 Coding Quests</p>
              <div className="h-1.5 w-full rounded-full bg-background overflow-hidden">
                <div className="h-full w-[73%] rounded-full bg-secondary" />
              </div>
              <span className="font-mono text-mono-sm text-text-secondary">11 / 15 completed</span>
            </div>
          )}
        </aside>

        {children}
      </div>
    </div>
  );
};
