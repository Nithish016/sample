import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppIcon, PragyaLogoMark, type IconName } from '../components/AppIcon';
import { usePragya } from '../context/PragyaContext';

type DungeonState = 'selected' | 'correct' | 'wrong' | 'boss' | 'victory';

const STATE_CONFIG: Record<
  DungeonState,
  {
    gateIcon: IconName;
    gateLabel: string;
    bubble: string;
    badgeClass: string;
    badgeText: string | null;
  }
> = {
  selected: {
    gateIcon: 'lock',
    gateLabel: 'Gate 03 Locked · Solve to Unseal',
    bubble: '"Think carefully! You are almost there."',
    badgeClass: '',
    badgeText: null,
  },
  correct: {
    gateIcon: 'lock_open',
    gateLabel: 'Gate 03 Unsealed! Arcane Strike Activated',
    bubble: '"Direct hit! len([1, 2, 3]) is 3. +150 XP & +50 Coins!"',
    badgeClass: 'rounded-full bg-success-container px-3 py-1 font-label text-label-sm text-on-success-container',
    badgeText: 'Gate Open · +150 XP',
  },
  wrong: {
    gateIcon: 'warning',
    gateLabel: 'Gate Shield Held · -1 Heart',
    bubble: '"Hint: len() counts the total elements in the list [1, 2, 3]."',
    badgeClass: 'rounded-full bg-warning-container px-3 py-1 font-label text-label-sm text-on-warning-container',
    badgeText: 'Hint Active · -1 Heart',
  },
  boss: {
    gateIcon: 'swords',
    gateLabel: 'Boss Chamber · Guardian of Lists',
    bubble: '"Boss Challenge! Double XP if you answer on the first try."',
    badgeClass: 'rounded-full bg-secondary-container px-3 py-1 font-label text-label-sm text-on-secondary-container',
    badgeText: 'Boss Challenge · 2x XP',
  },
  victory: {
    gateIcon: 'emoji_events',
    gateLabel: 'Dungeon Cleared! Treasure Chest Unlocked',
    bubble: '"Victory! You earned the Python Gatekeeper badge!"',
    badgeClass: 'rounded-full bg-xp-gold-container px-3 py-1 font-label text-label-sm text-on-xp-gold-container',
    badgeText: 'Mission Complete · Chest Open',
  },
};

const DUNGEON_OPTIONS = [
  { letter: 'A', label: '2' },
  { letter: 'B', label: '3' },
  { letter: 'C', label: '4' },
  { letter: 'D', label: 'Error' },
];

export const DungeonQuizPage: React.FC = () => {
  const { studentName, xp, coins, addXp, addCoins } = usePragya();
  const [choice, setChoice] = useState('B');
  const [dungeonState, setDungeonState] = useState<DungeonState>('selected');
  const [paused, setPaused] = useState(false);

  const cfg = STATE_CONFIG[dungeonState];

  const handleSubmit = () => {
    if (choice === 'B') {
      if (dungeonState !== 'correct') {
        addXp(150);
        addCoins(50);
      }
      setDungeonState('correct');
    } else {
      setDungeonState('wrong');
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between overflow-hidden bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      {/* Full-Bleed 3D Dungeon Environment */}
      <img
        src="/images/dungeon_knowledge_arena.jpg"
        alt="3D Fantasy Dungeon of Knowledge"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/25 to-background/95" />

      {/* TOP GAME HUD */}
      <header className="relative z-20 mx-gutter-lg mt-4 rounded-lg bg-glass/90 backdrop-blur-md border border-outline-variant px-5 py-3 flex flex-wrap items-center justify-between gap-4 shadow-[0_12px_36px_rgba(8,13,24,0.8)]">
        <div className="flex items-center gap-4">
          <Link to="/student-dashboard" className="flex items-center gap-2.5">
            <PragyaLogoMark />
            <span className="font-display text-title-md text-text-primary">PRAGYA AI</span>
          </Link>
          <div className="hidden md:flex flex-col pl-4 border-l border-outline-variant">
            <span className="font-display text-label-lg text-text-primary">THE DUNGEON OF KNOWLEDGE</span>
            <span className="font-label text-label-sm text-secondary">Level 12 · Gate 3 / 10</span>
          </div>
        </div>

        {/* Center: XP Progress & Streak Multiplier */}
        <div className="hidden xl:flex flex-col gap-1 w-72">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-text-primary">XP Progress</span>
            <span className="font-mono text-mono-sm text-xp-gold tabular-nums">
              {xp.toLocaleString()} / 3,000 XP · 2x
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-background border border-outline-variant overflow-hidden">
            <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-primary via-secondary to-xp-gold" />
          </div>
        </div>

        {/* Right: Hearts, Coins, Timer, Pause, Exit */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1 rounded-full bg-surface/90 border border-outline-variant px-3 py-1.5" title="Hearts">
            <AppIcon name="favorite" size={16} filled className="text-error" />
            <span className="font-mono text-mono-sm text-text-primary tabular-nums">
              {dungeonState === 'wrong' ? '4/5' : '5/5'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-surface/90 border border-outline-variant px-3 py-1.5" title="Gold Coins">
            <AppIcon name="monetization_on" size={16} filled className="text-xp-gold" />
            <span className="font-mono text-mono-sm text-xp-gold tabular-nums">{coins.toLocaleString()}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-surface/90 border border-outline-variant px-3 py-1.5" title="Mission Timer">
            <AppIcon name="timer" size={16} className="text-secondary" />
            <span className="font-mono text-mono-sm text-text-primary tabular-nums">{paused ? 'PAUSED' : '01:45'}</span>
          </div>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label="Pause Mission"
            className="inline-flex h-9 w-9 items-center justify-center rounded bg-surface/90 border border-outline-variant text-text-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <AppIcon name={paused ? 'play_arrow' : 'pause'} size={18} />
          </button>
          <Link
            to="/student-dashboard"
            className="inline-flex items-center gap-1.5 rounded bg-surface/90 border border-outline-variant px-3 py-1.5 font-label text-label-md text-text-primary hover:border-error hover:text-error transition-colors"
          >
            <AppIcon name="logout" size={16} />
            <span className="hidden sm:inline">Exit</span>
          </Link>
        </div>
      </header>

      {/* CENTRAL 3D DUNGEON STAGE + CHARACTERS + QUESTION PANEL */}
      <main className="relative z-10 flex-1 flex flex-col justify-between px-gutter-lg py-4 gap-4 max-w-6xl w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-glass/90 backdrop-blur-md border border-primary/50 px-3.5 py-1.5 shadow-[0_0_20px_rgba(139,124,255,0.3)]">
            <AppIcon name={cfg.gateIcon} size={16} className="text-primary" />
            <span className="font-label text-label-md text-text-primary">{cfg.gateLabel}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-glass/85 backdrop-blur-md border border-outline-variant p-1">
            {(
              [
                { key: 'selected', label: 'Selected', cls: 'bg-primary-container text-on-primary-container' },
                { key: 'correct', label: 'Gate Open', cls: 'text-success hover:bg-success-container/50' },
                { key: 'wrong', label: 'Wrong / Hint', cls: 'text-warning hover:bg-warning-container/50' },
                { key: 'boss', label: 'Boss', cls: 'text-secondary hover:bg-secondary-container/50' },
                { key: 'victory', label: 'Victory', cls: 'text-xp-gold hover:bg-xp-gold-container/50' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setDungeonState(btn.key)}
                className={`rounded-full px-2.5 py-1 font-label text-label-sm ${
                  dungeonState === btn.key ? 'bg-primary-container text-on-primary-container' : btn.cls
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dungeon Characters & Gate Feedback Stage */}
        <div className="flex flex-wrap items-end justify-between gap-6 py-2">
          <div className="flex items-end gap-4">
            <div className="flex flex-col items-center gap-1.5">
              <span className="rounded-full bg-primary-container/90 border border-primary/50 px-2.5 py-0.5 font-label text-label-sm text-on-primary-container">
                {studentName} · Lv 12
              </span>
              <img
                src="/images/avatar_student_pixel.jpg"
                alt="Pixel-art student adventurer on dungeon platform"
                className="w-20 h-20 rounded-md object-cover border-2 border-primary shadow-[0_0_24px_rgba(139,124,255,0.45)] pragya-character-idle"
              />
            </div>

            <div className="flex flex-col items-start gap-2 mb-2">
              <div className="rounded-md bg-glass/95 backdrop-blur-md border border-secondary/50 px-3.5 py-2 shadow-[0_0_20px_rgba(54,214,197,0.25)] max-w-xs">
                <p className="font-body text-body-md text-text-primary">{cfg.bubble}</p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/images/companion_robot_pixel.jpg"
                  alt="Floating PRAGYA AI robot companion"
                  className="w-14 h-14 rounded-full object-cover border-2 border-secondary shadow-[0_0_20px_rgba(54,214,197,0.45)] pragya-float"
                />
                <span className="rounded-full bg-secondary-container/90 px-2.5 py-0.5 font-label text-label-sm text-on-secondary-container">
                  AI Companion
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 rounded-md bg-glass/85 backdrop-blur-md border border-xp-gold/40 px-4 py-2.5">
            <AppIcon name="inventory_2" size={24} filled className="text-xp-gold" />
            <div>
              <p className="font-label text-label-md text-xp-gold">Gate 03 Chest</p>
              <p className="font-mono text-mono-sm text-text-primary">+150 XP · +50 Coins</p>
            </div>
          </div>
        </div>

        {/* QUESTION GAME PANEL */}
        <section
          aria-label="Dungeon Challenge Panel"
          className="w-full max-w-4xl mx-auto rounded-lg bg-glass/90 backdrop-blur-md border border-primary/50 p-6 shadow-[0_20px_60px_rgba(8,13,24,0.9)] flex flex-col gap-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-primary-container px-3 py-1 font-label text-label-sm text-on-primary-container">
                Python Challenge — Level 03
              </span>
              <span className="font-mono text-mono-sm text-secondary">Rune Gate #3</span>
            </div>
            {cfg.badgeText && <span className={cfg.badgeClass}>{cfg.badgeText}</span>}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <h1 className="font-headline text-title-lg text-text-primary">
                What is the output of the following Python code?
              </h1>
              <pre className="rounded bg-background/95 border border-outline-variant p-4 font-mono text-mono-md text-secondary overflow-x-auto">{`x = [1, 2, 3]
print(len(x))`}</pre>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DUNGEON_OPTIONS.map((opt) => {
                const isSelected = choice === opt.letter;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    onClick={() => setChoice(opt.letter)}
                    className={
                      isSelected
                        ? 'text-left rounded-md bg-primary-container/70 border-2 border-primary p-3.5 shadow-[0_0_20px_rgba(139,124,255,0.35)] transition-all flex items-center gap-3'
                        : 'text-left rounded-md bg-surface/90 border border-outline-variant p-3.5 hover:border-primary transition-all flex items-center gap-3'
                    }
                  >
                    <span
                      className={
                        isSelected
                          ? 'w-8 h-8 rounded bg-primary font-mono text-mono-md text-on-primary flex items-center justify-center'
                          : 'w-8 h-8 rounded bg-surface-variant font-mono text-mono-md text-text-secondary flex items-center justify-center'
                      }
                    >
                      {opt.letter}
                    </span>
                    <span className="font-mono text-title-md text-text-primary">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant">
            <button
              type="button"
              onClick={() => setDungeonState('wrong')}
              className="inline-flex items-center gap-2 rounded bg-secondary-container/80 border border-secondary/50 px-4 py-2 font-label text-label-md text-on-secondary-container hover:bg-secondary hover:text-on-secondary transition-colors"
            >
              <AppIcon name="lightbulb" size={18} />
              <span>Ask Robot Hint (2 left)</span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 font-label text-label-lg text-on-primary shadow-[0_0_24px_rgba(139,124,255,0.45)] hover:brightness-110 transition-all"
            >
              <AppIcon name="bolt" size={18} />
              <span>Submit Answer</span>
            </button>
          </div>
        </section>
      </main>

      {/* BOTTOM GAME HUD */}
      <footer className="relative z-20 mx-gutter-lg mb-4 rounded-lg bg-glass/90 backdrop-blur-md border border-outline-variant px-5 py-3 flex flex-wrap items-center justify-between gap-4 shadow-[0_8px_32px_rgba(8,13,24,0.8)]">
        <div className="flex items-center gap-3">
          <AppIcon name="flag" size={20} className="text-secondary" />
          <div>
            <p className="font-label text-label-md text-text-primary">
              Objective: Unseal Gate 3 to advance toward the Boss Chamber
            </p>
            <p className="font-label text-label-sm text-text-secondary">Mission Progress: 3 / 10 Gates Cleared</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-xp-gold-container px-3 py-1 font-mono text-mono-sm text-on-xp-gold-container">
            +150 XP · +50 Coins
          </span>
          <span className="rounded-full bg-surface border border-outline-variant px-3 py-1 font-label text-label-sm text-text-primary">
            2 Hints Available
          </span>
          <Link
            to="/ai-companion"
            className="inline-flex items-center gap-1.5 rounded bg-secondary-container border border-secondary/40 px-3.5 py-1.5 font-label text-label-md text-on-secondary-container hover:bg-secondary hover:text-on-secondary"
          >
            <AppIcon name="smart_toy" size={16} />
            <span>AI Companion</span>
          </Link>
        </div>
      </footer>
    </div>
  );
};
