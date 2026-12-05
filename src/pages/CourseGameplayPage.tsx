import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppIcon } from '../components/AppIcon';
import { usePragya } from '../context/PragyaContext';

const CHOICES = [
  { id: 'A', label: 'A. if sensor.read() == "safe": rusty.jump()', isCorrect: false },
  { id: 'B', label: 'B. if sensor.read() == "gap": rusty.jump()', isCorrect: true },
  { id: 'C', label: 'C. while sensor.read() == "gap": rusty.stop()', isCorrect: false },
];

export const CourseGameplayPage: React.FC = () => {
  const { xp, coins } = usePragya();
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [companionMsg, setCompanionMsg] = useState(
    '"Check the sensor before stepping! If tile_ahead == \'gap\', Rusty must jump."'
  );
  const [paused, setPaused] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState<'none' | 'inventory' | 'journal'>('none');

  const chosenObj = CHOICES.find((c) => c.id === selectedChoice);

  const handleSelectChoice = (c: (typeof CHOICES)[number]) => {
    setSelectedChoice(c.id);
    if (c.isCorrect) {
      setCompanionMsg('"Awesome! You triggered jump() only when the gap hazard appeared."');
    } else {
      setCompanionMsg('"Not quite — check what value sensor.read() returns right before a gap."');
    }
  };

  return (
    <div className="bg-background text-on-background font-body antialiased min-h-screen flex flex-col">
      {/* TOP GAMEPLAY HUD */}
      <header className="sticky top-0 z-30 h-20 bg-surface/95 backdrop-blur-md border-b border-outline-variant px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/course-intro"
            className="inline-flex items-center gap-2 rounded bg-glass border border-outline-variant px-3 py-1.5 font-label text-label-md text-text-secondary hover:text-text-primary"
          >
            <AppIcon name="arrow_back" size={18} />
            <span>Exit</span>
          </Link>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-text-primary">Rusty the Lost Robot</span>
            <span className="font-mono text-mono-sm text-secondary">Ch. 02 · The Broken Bridge</span>
          </div>
        </div>

        {/* Overall Course Progress */}
        <div className="hidden lg:flex flex-col gap-1 w-72">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-text-secondary">Course Progress</span>
            <span className="font-mono text-mono-sm text-xp-gold tabular-nums">40% · Mission 2/5</span>
          </div>
          <div className="h-2 rounded-full bg-background border border-outline-variant overflow-hidden">
            <div className="h-full w-[40%] rounded-full bg-gradient-to-r from-primary via-secondary to-xp-gold" />
          </div>
        </div>

        {/* RPG Resources & Controls */}
        <div className="flex items-center gap-2.5">
          <div className="rounded-full bg-glass border border-outline-variant px-3 py-1.5 flex items-center gap-1.5">
            <AppIcon name="battery_charging_full" size={16} className="text-secondary" />
            <span className="font-mono text-mono-sm text-text-primary tabular-nums">4/5</span>
          </div>
          <div className="rounded-full bg-glass border border-outline-variant px-3 py-1.5 flex items-center gap-1.5">
            <AppIcon name="monetization_on" size={16} filled className="text-xp-gold" />
            <span className="font-mono text-mono-sm text-xp-gold tabular-nums">{coins.toLocaleString()}</span>
          </div>
          <div className="hidden sm:block rounded-full bg-primary-container px-3 py-1.5 font-mono text-mono-sm text-on-primary-container tabular-nums">
            Lv 12 · {xp.toLocaleString()} XP
          </div>
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label="Pause Mission"
            className="inline-flex h-9 w-9 items-center justify-center rounded bg-glass border border-outline-variant text-text-primary hover:border-primary"
          >
            <AppIcon name={paused ? 'play_arrow' : 'pause'} size={18} />
          </button>
        </div>
      </header>

      {/* MAIN GAMEPLAY WORKSPACE */}
      <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-5 p-5">
        {/* Left / Center: Playable Junk Planet Grid */}
        <section className="xl:col-span-7 relative rounded-lg overflow-hidden border border-primary/40 bg-surface flex flex-col justify-between min-h-[600px]">
          <img
            src="/images/rusty_junk_planet.jpg"
            alt="Junk Planet Broken Bridge 3D Environment"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="relative z-10 p-5 flex items-center justify-between gap-4 bg-gradient-to-b from-background/90 to-transparent">
            <div className="rounded-full bg-glass/90 border border-secondary/40 px-3.5 py-1.5 flex items-center gap-2">
              <AppIcon name="flag" size={16} className="text-secondary" />
              <span className="font-label text-label-md text-text-primary">
                Goal: Reach the Energy Relay across the Broken Bridge
              </span>
            </div>
            <span className="rounded-full bg-xp-gold-container/90 border border-xp-gold/40 px-3 py-1 font-mono text-mono-sm text-on-xp-gold-container shrink-0">
              +250 XP
            </span>
          </div>

          {/* Interactive Playable Grid */}
          <div className="relative z-10 px-6 py-4 flex items-center justify-center">
            <div className="rounded-lg bg-background/85 backdrop-blur-md border border-outline-variant p-4 grid grid-cols-5 gap-2.5 w-full max-w-xl shadow-[0_16px_48px_rgba(8,13,24,0.85)]">
              <div className="aspect-square rounded bg-surface-variant/80 border border-outline-variant flex items-center justify-center">
                <img
                  src="/images/rusty_robot_pixel.jpg"
                  alt="Rusty on start tile"
                  className="w-12 h-12 rounded object-cover border-2 border-secondary pragya-character-idle"
                />
              </div>
              <div className="aspect-square rounded bg-surface/80 border border-outline-variant flex items-center justify-center">
                <span className="font-mono text-mono-sm text-text-secondary">Safe</span>
              </div>
              <div className="aspect-square rounded bg-error-container/70 border border-error/60 flex flex-col items-center justify-center gap-0.5">
                <AppIcon name="warning" size={20} className="text-error" />
                <span className="font-mono text-mono-sm text-on-error-container">Gap</span>
              </div>
              <div className="aspect-square rounded bg-surface/80 border border-outline-variant flex items-center justify-center">
                <AppIcon name="bolt" size={22} filled className="text-xp-gold" />
              </div>
              <div className="aspect-square rounded bg-primary-container/70 border border-primary flex flex-col items-center justify-center gap-0.5 pragya-pulse-glow">
                <AppIcon name="radio_button_checked" size={22} className="text-on-primary-container" />
                <span className="font-mono text-mono-sm text-on-primary-container">Relay</span>
              </div>
              {/* Row 2 */}
              <div className="aspect-square rounded bg-surface/60 border border-outline-variant/60" />
              <div className="aspect-square rounded bg-error-container/60 border border-error/50 flex items-center justify-center">
                <AppIcon name="local_fire_department" size={18} className="text-error" />
              </div>
              <div className="aspect-square rounded bg-surface/60 border border-outline-variant/60" />
              <div className="aspect-square rounded bg-surface/60 border border-outline-variant/60" />
              <div className="aspect-square rounded bg-surface/60 border border-outline-variant/60" />
            </div>
          </div>

          {/* AI Companion Floating Guidance */}
          <div className="relative z-10 p-5 bg-gradient-to-t from-background/95 to-transparent flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/companion_robot_pixel.jpg"
                alt="PRAGYA AI Companion"
                className="w-12 h-12 rounded-full border-2 border-secondary object-cover pragya-float"
              />
              <div className="rounded-md bg-glass/95 border border-secondary/50 px-4 py-2.5 max-w-md">
                <p className="font-label text-label-sm text-secondary">PRAGYA AI Companion · Thinking</p>
                <p className="font-body text-body-md text-text-primary">{companionMsg}</p>
              </div>
            </div>
            <Link
              to="/course-checkpoint"
              className="rounded bg-secondary-container border border-secondary/50 px-3.5 py-2 font-label text-label-md text-on-secondary-container hover:opacity-90"
            >
              Open Story Checkpoint
            </Link>
          </div>
        </section>

        {/* Right: Integrated Learning & Interactive Challenge Panel */}
        <section className="xl:col-span-5 flex flex-col gap-4">
          <article className="rounded-md bg-glass/90 border border-outline-variant p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-label text-label-sm text-on-primary-container">
                Learning Event · Conditionals
              </span>
              <Link to="/study-resources" className="font-label text-label-sm text-secondary hover:underline">
                Open Detailed Notes
              </Link>
            </div>
            <h1 className="font-headline text-headline-md text-text-primary">
              Hazard Detection with <span className="font-mono text-secondary">if / else</span>
            </h1>
            <p className="font-body text-body-md text-text-secondary">
              The bridge ahead has a missing plasma plank. Use an <span className="font-mono text-text-primary">if</span> statement so Rusty inspects each tile and jumps only when a gap is detected.
            </p>
            <pre className="rounded bg-background border border-outline-variant p-3 font-mono text-mono-sm text-text-primary overflow-x-auto">
              <code>{`for step in range(4):
    if sensor.read() == "gap":
        rusty.jump()
    else:
        rusty.move()`}</code>
            </pre>
          </article>

          <article className="rounded-md bg-glass/90 border border-primary/40 p-5 flex flex-col gap-4 flex-1 justify-between">
            <div className="flex flex-col gap-3">
              <h2 className="font-title text-title-lg text-text-primary">Complete Rusty&apos;s Bridge Logic</h2>
              <p className="font-body text-body-md text-text-secondary">
                Choose the missing condition so Rusty safely clears the gap on Tile 3:
              </p>

              <div className="flex flex-col gap-2" role="radiogroup" aria-label="Select condition">
                {CHOICES.map((c) => {
                  const active = selectedChoice === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectChoice(c)}
                      className={`text-left rounded border px-4 py-3 font-mono text-mono-sm text-text-primary transition-colors ${
                        active
                          ? 'bg-primary-container/30 border-primary'
                          : 'bg-surface border-outline-variant hover:border-primary'
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>

              {chosenObj && (
                <div
                  className={
                    chosenObj.isCorrect
                      ? 'rounded p-3 font-body text-body-md bg-success-container text-on-success-container'
                      : 'rounded p-3 font-body text-body-md bg-error-container text-on-error-container'
                  }
                >
                  {chosenObj.isCorrect
                    ? 'Bridge logic verified! Rusty jumps cleanly over the plasma gap.'
                    : 'Careful! That condition causes Rusty to miss the jump or stall.'}
                </div>
              )}

              {activeDrawer !== 'none' && (
                <div className="rounded bg-surface border border-secondary/40 p-3 font-body text-body-md text-text-secondary">
                  {activeDrawer === 'inventory'
                    ? 'Inventory (3 Parts): Optical Sensor v2, Servo Coil, Plasma Cell.'
                    : 'Quest Journal: Ch.01 Cleared · Ch.02 Active (Broken Bridge) · Ch.03 Next.'}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-outline-variant">
              <button
                type="button"
                onClick={() =>
                  setCompanionMsg('"Hint: Compare sensor.read() to \\"gap\\" so Rusty jumps right before the broken plank!"')
                }
                className="inline-flex items-center gap-1.5 rounded bg-secondary-container/80 border border-secondary/40 px-3.5 py-2 font-label text-label-md text-on-secondary-container"
              >
                <AppIcon name="lightbulb" size={18} />
                <span>Ask AI Hint</span>
              </button>
              <Link
                to="/mission-complete"
                className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 font-label text-label-lg text-on-primary shadow-[0_0_16px_rgba(139,124,255,0.4)]"
              >
                <AppIcon name="play_arrow" size={18} />
                <span>Run Simulation</span>
              </Link>
            </div>
          </article>
        </section>
      </main>

      {/* BOTTOM GAMEPLAY CONTROLS */}
      <footer className="bg-surface/95 border-t border-outline-variant px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/course-world-map"
            className="inline-flex items-center gap-1.5 rounded bg-glass border border-outline-variant px-3.5 py-2 font-label text-label-md text-text-primary hover:border-secondary"
          >
            <AppIcon name="map" size={18} className="text-secondary" />
            <span>World Map</span>
          </Link>
          <button
            type="button"
            onClick={() => setActiveDrawer((d) => (d === 'inventory' ? 'none' : 'inventory'))}
            className="inline-flex items-center gap-1.5 rounded bg-glass border border-outline-variant px-3.5 py-2 font-label text-label-md text-text-primary hover:border-primary"
          >
            <AppIcon name="backpack" size={18} className="text-xp-gold" />
            <span>Inventory (3 Parts)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveDrawer((d) => (d === 'journal' ? 'none' : 'journal'))}
            className="inline-flex items-center gap-1.5 rounded bg-glass border border-outline-variant px-3.5 py-2 font-label text-label-md text-text-primary hover:border-primary"
          >
            <AppIcon name="menu_book" size={18} className="text-primary" />
            <span>Quest Journal</span>
          </button>
        </div>
        <Link
          to="/mission-complete"
          className="inline-flex items-center gap-2 rounded bg-success px-4 py-2 font-label text-label-md text-on-success"
        >
          <span>Complete Mission &amp; Claim Rewards</span>
          <AppIcon name="arrow_forward" size={18} />
        </Link>
      </footer>
    </div>
  );
};
