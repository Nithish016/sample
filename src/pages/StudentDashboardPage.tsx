import React from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AppIcon } from '../components/AppIcon';
import { KINGDOMS } from '../data/pragyaData';
import { usePragya } from '../context/PragyaContext';

export const StudentDashboardPage: React.FC = () => {
  const { studentName, xp, selectedKingdomId, setSelectedKingdomId } = usePragya();
  const selectedKingdom = KINGDOMS.find((k) => k.id === selectedKingdomId) ?? KINGDOMS[0];
  const xpRemaining = Math.max(0, 3000 - xp);

  return (
    <AppShell activeNav="dashboard" showWeeklyChallenge>
      <main className="flex-1 flex flex-col min-w-0 relative">
        <div className="flex-1 grid grid-cols-1 xl:grid-cols-[1fr_304px] gap-gutter-md p-gutter-md">
          {/* Central 3D Fantasy World Viewport */}
          <section
            aria-label="3D Fantasy Learning World"
            className="relative rounded-lg overflow-hidden border border-outline-variant bg-surface min-h-[540px] shadow-[0_16px_48px_rgba(8,13,24,0.8)]"
          >
            <img
              src="/images/world_fantasy_map.jpg"
              alt="Isometric 3D Fantasy Open-World Educational Kingdoms"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-background/40" />

            {/* World Top Overlay Controls */}
            <div className="relative z-10 flex items-center justify-between p-4 gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-glass/85 backdrop-blur-md border border-outline-variant px-3.5 py-1.5">
                <AppIcon name="public" size={16} className="text-secondary" />
                <span className="font-label text-label-md text-text-primary">8 Educational Kingdoms · 4 Active</span>
              </div>
              <Link
                to="/explore-worlds"
                className="inline-flex items-center gap-1.5 rounded-full bg-glass/85 backdrop-blur-md border border-outline-variant px-3.5 py-1.5 text-text-primary hover:border-primary transition-colors duration-state-change"
              >
                <AppIcon name="open_in_full" size={16} />
                <span className="font-label text-label-md">Expand Map</span>
              </Link>
            </div>

            {/* Eight Kingdom Floating Landmarks */}
            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 mt-8">
              {KINGDOMS.map((kingdom) => {
                const isSelected = kingdom.id === selectedKingdom.id;
                const isLocked = kingdom.status === 'locked';

                return (
                  <button
                    key={kingdom.id}
                    type="button"
                    onClick={() => setSelectedKingdomId(kingdom.id)}
                    className={
                      isSelected
                        ? 'text-left rounded-md bg-glass/95 backdrop-blur-md border-2 border-primary p-3 shadow-[0_0_24px_rgba(139,124,255,0.45)] transition-transform duration-state-change hover:-translate-y-0.5'
                        : isLocked
                        ? 'text-left rounded-md bg-surface/95 backdrop-blur-md border border-outline-variant p-3 hover:border-outline transition-transform duration-state-change hover:-translate-y-0.5'
                        : `text-left rounded-md bg-glass/90 backdrop-blur-md border ${kingdom.borderClass} p-3 hover:border-primary transition-transform duration-state-change hover:-translate-y-0.5`
                    }
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-label text-label-sm ${kingdom.badgeContainerClass}`}>
                        <AppIcon name={kingdom.icon} size={12} />
                        <span>{isSelected ? 'Selected' : kingdom.badgeText}</span>
                      </span>
                      <span className={`font-mono text-mono-sm tabular-nums ${kingdom.textColorClass}`}>
                        {isLocked ? kingdom.levelReq : `${kingdom.progress}%`}
                      </span>
                    </div>
                    <p className="font-label text-label-lg text-text-primary">{kingdom.shortName}</p>
                    {isLocked ? (
                      <span className="font-label text-label-sm text-text-secondary block mt-1">{kingdom.unlockRequirement}</span>
                    ) : (
                      <div className="mt-2 h-1.5 w-full rounded-full bg-background overflow-hidden">
                        <div className={`h-full rounded-full ${kingdom.progressBarClass}`} style={{ width: `${kingdom.progress}%` }} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Right-Side Contextual Kingdom Information Panel */}
          <aside aria-label="Selected Kingdom Details" className="flex flex-col gap-gutter-md">
            <article
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="rounded-lg bg-glass/90 backdrop-blur-md border border-primary/40 p-5 shadow-[0_16px_40px_rgba(8,13,24,0.75)] flex flex-col gap-4 h-full justify-between"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={selectedKingdom.emblemImage}
                    alt={`${selectedKingdom.name} emblem`}
                    className="w-14 h-14 rounded-md object-cover border border-primary/50"
                  />
                  <div>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-label text-label-sm mb-1 ${selectedKingdom.badgeContainerClass}`}>
                      {selectedKingdom.statusLabel}
                    </span>
                    <h2 className="font-headline text-title-lg text-text-primary">{selectedKingdom.name}</h2>
                  </div>
                </div>

                <p className="font-body text-body-md text-text-secondary text-pretty">{selectedKingdom.description}</p>

                {/* Progress Bar */}
                <div className="rounded bg-surface/80 border border-outline-variant p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-text-secondary">Kingdom Mastery</span>
                    <span className="font-mono text-mono-md text-primary tabular-nums">{selectedKingdom.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-background overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-hud-reward"
                      style={{ width: `${selectedKingdom.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between font-label text-label-sm text-text-secondary pt-1">
                    <span>
                      Completed: {selectedKingdom.completedMissions}/{selectedKingdom.totalMissions}
                    </span>
                    <span>Pending: {selectedKingdom.pendingText}</span>
                  </div>
                </div>

                {/* Recommended Next Activity */}
                <div className="rounded bg-surface/80 border border-outline-variant p-3.5 flex flex-col gap-2">
                  <span className="font-label text-label-sm text-secondary">Recommended Next Activity</span>
                  <h3 className="font-title text-title-md text-text-primary">{selectedKingdom.nextActivity}</h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-1 font-label text-label-sm text-text-secondary">
                      <AppIcon name="schedule" size={15} />
                      <span>{selectedKingdom.nextDuration}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-xp-gold-container px-2.5 py-0.5 font-mono text-mono-sm text-on-xp-gold-container">
                      {selectedKingdom.nextXp}
                    </span>
                  </div>
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <footer className="flex flex-col gap-2.5 pt-2">
                {selectedKingdom.status === 'locked' ? (
                  <Link
                    to="/explore-worlds"
                    className="w-full inline-flex items-center justify-center gap-2 rounded bg-surface-variant border border-outline px-5 py-2.5 text-text-secondary hover:border-primary hover:text-text-primary transition-colors"
                  >
                    <AppIcon name="lock" size={18} />
                    <span className="font-label text-label-lg">View Unlock Path</span>
                  </Link>
                ) : (
                  <Link
                    to="/video-learning"
                    data-component-id="button-with-icon"
                    data-component-type="button"
                    data-component-variant="with-icon"
                    className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-2.5 text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.3)] transition-all duration-state-change hover:brightness-110"
                  >
                    <AppIcon name="play_arrow" size={18} />
                    <span className="font-label text-label-lg">Continue Learning</span>
                  </Link>
                )}
                <Link
                  to="/course-details"
                  data-component-id="button-secondary"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="w-full inline-flex items-center justify-center gap-2 rounded bg-surface/70 border border-outline px-5 py-2 text-text-primary transition-colors duration-state-change hover:border-primary"
                >
                  <span className="font-label text-label-lg">View Missions</span>
                </Link>
              </footer>
            </article>
          </aside>
        </div>

        {/* Bottom Game HUD */}
        <section
          aria-label="Player and Companion HUD"
          className="mx-gutter-md mb-gutter-md rounded-lg bg-glass/90 backdrop-blur-md border border-outline-variant px-5 py-3 flex flex-wrap items-center justify-between gap-4 shadow-[0_8px_32px_rgba(8,13,24,0.7)]"
        >
          {/* Left: Pixel Student Adventurer */}
          <div className="flex items-center gap-3">
            <img
              src="/images/avatar_student_pixel.jpg"
              alt="Pixel-art student adventurer Nithish"
              className="w-11 h-11 rounded bg-surface object-cover border border-primary/50 pragya-character-idle"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-title text-title-md text-text-primary">{studentName}</span>
                <span className="rounded-full bg-primary-container px-2 py-0.5 font-mono text-mono-sm text-on-primary-container">Lv 12</span>
              </div>
              <span className="font-label text-label-sm text-text-secondary">{xpRemaining} XP to Level 13</span>
            </div>
          </div>

          {/* Center: Pixel Robot Companion + Speech Bubble + Active Quest */}
          <div className="flex items-center gap-4">
            <img
              src="/images/companion_robot_pixel.jpg"
              alt="PRAGYA AI pixel-art robot companion"
              className="w-11 h-11 rounded-full bg-surface object-cover border border-secondary/60 shadow-[0_0_14px_rgba(54,214,197,0.3)] pragya-float"
            />
            <div className="flex flex-col gap-0.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary-container/70 border border-secondary/40 px-3 py-1">
                <span className="font-body text-body-md text-on-secondary-container">&quot;Ready for your next coding adventure?&quot;</span>
              </div>
              <div className="flex items-center gap-2 pl-1">
                <span className="font-label text-label-sm text-text-secondary">Active Quest: Complete Python Functions</span>
                <span className="font-mono text-mono-sm text-xp-gold">+150 XP</span>
              </div>
            </div>
          </div>

          {/* Right: Shortcuts */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/dungeon-quiz"
              className="inline-flex items-center gap-1.5 rounded bg-surface/80 border border-primary/40 px-3 py-2 text-text-primary hover:border-primary transition-colors duration-state-change"
            >
              <AppIcon name="swords" size={18} className="text-primary" />
              <span className="font-label text-label-md">Dungeon Quiz</span>
            </Link>
            <Link
              to="/student-profile"
              className="inline-flex items-center gap-1.5 rounded bg-surface/80 border border-outline-variant px-3 py-2 text-text-primary hover:border-xp-gold transition-colors duration-state-change"
            >
              <AppIcon name="emoji_events" size={18} className="text-xp-gold" />
              <span className="font-label text-label-md">Achievements</span>
            </Link>
            <Link
              to="/ai-companion"
              className="inline-flex items-center gap-1.5 rounded bg-secondary-container border border-secondary/40 px-3.5 py-2 text-on-secondary-container hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change"
            >
              <AppIcon name="smart_toy" size={18} />
              <span className="font-label text-label-md">AI Companion</span>
            </Link>
          </div>
        </section>
      </main>
    </AppShell>
  );
};
