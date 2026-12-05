import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppIcon, PragyaLogoMark } from '../components/AppIcon';
import { usePragya } from '../context/PragyaContext';
import { api, saveAuthSession } from '../lib/api';

export const LoginRegistrationPage: React.FC = () => {
  const navigate = useNavigate();
  const { setStudentName, setStudentEmail, setCurrentUser } = usePragya();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [portalSpeech, setPortalSpeech] = useState('"Portal synchronized! Ready to continue your coding quest?"');

  const isReg = mode === 'register';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const result = isReg
        ? await api.register({ name: name.trim(), email: email.trim(), password })
        : await api.login({ email: email.trim(), password });
      saveAuthSession(result.token);
      setCurrentUser(result.user);
      setStudentName(result.user.name.split(' ')[0]);
      setStudentEmail(result.user.email);
      setPortalSpeech('"Portal activated! Warping to Student Dashboard..."');
      navigate('/student-dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to authenticate. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
      {/* Left Side: Professional Authentication Panel */}
      <main className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-12 py-10 bg-surface border-r border-outline-variant relative z-10">
        <div className="w-full max-w-md mx-auto flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <Link to="/" className="inline-flex items-center gap-3 w-fit">
              <PragyaLogoMark size="md" />
              <span className="font-display text-title-lg text-text-primary">PRAGYA AI</span>
            </Link>
            <h1 className="font-headline text-headline-md text-text-primary">ENTER THE PRAGYA AI UNIVERSE</h1>
            <p className="font-body text-body-md text-text-secondary">
              Sign in to explore eight fantasy coding kingdoms with your AI robot companion.
            </p>
          </div>

          {/* Mode Switcher */}
          <div role="tablist" aria-label="Authentication Mode" className="grid grid-cols-2 rounded bg-background p-1 border border-outline-variant">
            <button
              role="tab"
              aria-selected={!isReg}
              type="button"
              onClick={() => setMode('signin')}
              className={
                !isReg
                  ? 'rounded-sm bg-primary-container py-2 font-label text-label-lg text-on-primary-container transition-colors'
                  : 'rounded-sm py-2 font-label text-label-lg text-text-secondary hover:text-text-primary transition-colors'
              }
            >
              Sign In
            </button>
            <button
              role="tab"
              aria-selected={isReg}
              type="button"
              onClick={() => setMode('register')}
              className={
                isReg
                  ? 'rounded-sm bg-primary-container py-2 font-label text-label-lg text-on-primary-container transition-colors'
                  : 'rounded-sm py-2 font-label text-label-lg text-text-secondary hover:text-text-primary transition-colors'
              }
            >
              Create Account
            </button>
          </div>

          {/* Auth Form */}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {isReg && (
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-text-primary">Adventurer Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full rounded bg-background border border-outline px-3.5 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/60 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-text-primary">Email Address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="w-full rounded bg-background border border-outline px-3.5 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/60 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                required
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="auth-password" className="font-label text-label-md text-text-primary">
                  Password
                </label>
                <Link to="/help-desk" className="font-label text-label-sm text-secondary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative flex items-center">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  minLength={8}
                  className="w-full rounded bg-background border border-outline pl-3.5 pr-11 py-2.5 font-body text-body-md text-text-primary placeholder:text-text-secondary/60 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Show or hide password"
                  className="absolute right-3 text-text-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
                >
                  <AppIcon name={showPassword ? 'visibility_off' : 'visibility'} size={20} />
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 cursor-pointer w-fit">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded bg-background border-outline text-primary focus:ring-secondary"
              />
              <span className="font-label text-label-md text-text-secondary">Remember me on this device</span>
            </label>

            {error && <p role="alert" className="rounded border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded bg-primary px-5 py-3 font-label text-label-lg text-on-primary shadow-[0_0_24px_rgba(139,124,255,0.38)] hover:brightness-110 transition-all"
            >
              <AppIcon name="bolt" size={18} />
              <span>{submitting ? 'Connecting to PRAGYA AI...' : isReg ? 'Create Account & Enter Universe' : 'Activate Portal & Sign In'}</span>
            </button>
          </form>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-outline-variant w-full" />
            <span className="bg-surface px-3 font-label text-label-sm text-text-secondary whitespace-nowrap">OR CONTINUE WITH</span>
            <div className="border-t border-outline-variant w-full" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/student-dashboard"
              className="inline-flex items-center justify-center gap-2 rounded bg-glass/80 border border-outline-variant py-2.5 font-label text-label-md text-text-primary hover:border-primary transition-colors"
            >
              <AppIcon name="account_circle" size={18} />
              <span>Google</span>
            </Link>
            <Link
              to="/student-dashboard"
              className="inline-flex items-center justify-center gap-2 rounded bg-glass/80 border border-outline-variant py-2.5 font-label text-label-md text-text-primary hover:border-primary transition-colors"
            >
              <AppIcon name="code" size={18} />
              <span>GitHub</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Right Side: Cinematic 3D Fantasy Environment */}
      <section aria-label="3D Fantasy Universe Preview" className="hidden lg:flex lg:col-span-7 relative overflow-hidden items-end justify-between p-10 bg-background">
        <img
          src="/images/hero_world_preview.jpg"
          alt="Floating magical islands and glowing portal in the PRAGYA AI universe"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-background/40" />

        {/* Animated Portal Ring & Floating Crystals */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-72 h-72 rounded-full border border-primary/50 shadow-[0_0_60px_rgba(139,124,255,0.35)] pragya-portal-spin flex items-center justify-center">
            <div className="w-56 h-56 rounded-full border border-dashed border-secondary/60" />
          </div>
        </div>

        {/* Floating Particles */}
        <span className="pragya-particle absolute top-24 left-24 w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_12px_rgba(54,214,197,0.9)]" />
        <span className="pragya-particle absolute top-36 right-28 w-2 h-2 rounded-full bg-xp-gold shadow-[0_0_12px_rgba(255,200,87,0.9)]" />
        <span className="pragya-particle absolute bottom-44 right-44 w-3 h-3 rounded-full bg-primary shadow-[0_0_14px_rgba(139,124,255,0.9)]" />

        {/* Top-Right Status Pill */}
        <div className="absolute top-8 right-8 z-10 inline-flex items-center gap-2 rounded-full bg-glass/85 backdrop-blur-md border border-secondary/40 px-4 py-2 pragya-pulse-glow">
          <span className="h-2 w-2 rounded-full bg-secondary" />
          <span className="font-label text-label-md text-text-primary">Violet Portal Active · 8 Kingdoms Online</span>
        </div>

        {/* Bottom Characters & Portal Activation Banner */}
        <div className="relative z-10 w-full flex items-end justify-between gap-6">
          <div className="flex items-end gap-4">
            <div className="flex flex-col items-center gap-1.5 pragya-character-idle">
              <img
                src="/images/avatar_student_pixel.jpg"
                alt="Animated pixel-art student adventurer"
                className="w-20 h-20 rounded-md object-cover border-2 border-primary shadow-[0_0_24px_rgba(139,124,255,0.5)]"
              />
              <span className="rounded-full bg-primary-container px-2.5 py-0.5 font-label text-label-sm text-on-primary-container">Adventurer</span>
            </div>

            <div className="flex flex-col items-start gap-2 mb-1 pragya-float">
              <div className="rounded-md bg-glass/90 backdrop-blur-md border border-secondary/50 px-4 py-2.5 max-w-xs shadow-[0_0_24px_rgba(54,214,197,0.25)]">
                <p className="font-body text-body-md text-text-primary">{portalSpeech}</p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/images/companion_robot_pixel.jpg"
                  alt="Floating AI robot companion"
                  className="w-14 h-14 rounded-full object-cover border-2 border-secondary shadow-[0_0_20px_rgba(54,214,197,0.5)]"
                />
                <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-label text-label-sm text-on-secondary-container">PRAGYA AI</span>
              </div>
            </div>
          </div>

          <div className="rounded-md bg-glass/85 backdrop-blur-md border border-outline-variant p-4 max-w-xs">
            <p className="font-label text-label-sm text-xp-gold">Daily Streak Bonus</p>
            <p className="font-title text-title-md text-text-primary mt-0.5">+150 XP Waiting in Python Kingdom</p>
          </div>
        </div>
      </section>
    </div>
  );
};
