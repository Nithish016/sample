import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Home, Compass, BookOpen, ChartNoAxesColumnIncreasing, Brain, ClipboardList,
  FileText, Library, Bot, Trophy, CircleHelp, Settings, Bell, Coins, Flame,
  Heart, Star, Gift, Store, MapPin, Crown, Lock, CheckCircle2, Play, Sparkles,
  Menu, X, ChevronRight, ScrollText, Zap, Database, Network, Cpu, Code2,
  Sigma, FlaskConical, Trees, Castle, Waves, type LucideIcon
} from 'lucide-react';
import { KINGDOMS } from '../data/pragyaData';
import { usePragya } from '../context/PragyaContext';
import { api } from '../lib/api';
import './student-dashboard.css';

type NavEntry = { label: string; to: string; icon: LucideIcon };
const navigation: NavEntry[] = [
  { label: 'Dashboard', to: '/student-dashboard', icon: Home },
  { label: 'Explore Worlds', to: '/explore-worlds', icon: Compass },
  { label: 'My Courses', to: '/course-details', icon: BookOpen },
  { label: 'My Progress', to: '/my-progress', icon: ChartNoAxesColumnIncreasing },
  { label: 'Quizzes', to: '/quiz-game', icon: Brain },
  { label: 'Question Bank', to: '/question-bank', icon: ClipboardList },
  { label: 'Previous Papers', to: '/previous-papers', icon: FileText },
  { label: 'Study Resources', to: '/study-resources', icon: Library },
  { label: 'AI Companion', to: '/ai-companion', icon: Bot },
  { label: 'Leaderboard', to: '/leaderboard', icon: Trophy },
  { label: 'Help Desk', to: '/help-desk', icon: CircleHelp },
  { label: 'Settings', to: '/settings', icon: Settings },
];

const kingdomVisuals: Record<string, { icon: LucideIcon; position: string; tone: string }> = {
  python: { icon: Code2, position: 'python', tone: 'violet' },
  java: { icon: CoffeeCup, position: 'java', tone: 'amber' },
  dsa: { icon: Trees, position: 'dsa', tone: 'green' },
  networks: { icon: Network, position: 'networks', tone: 'cyan' },
  os: { icon: Cpu, position: 'os', tone: 'orange' },
  dbms: { icon: Database, position: 'dbms', tone: 'blue' },
  datascience: { icon: FlaskConical, position: 'datascience', tone: 'teal' },
  algorithms: { icon: Sigma, position: 'algorithms', tone: 'gold' },
};
function CoffeeCup(props: React.ComponentProps<LucideIcon>) {
  return <Zap {...props} />;
}

export const StudentDashboardPage: React.FC = () => {
  const {
    studentName, setStudentName, setStudentEmail, xp, coins, hearts, maxHearts, streakDays, level, selectedKingdomId,
    setSelectedKingdomId, unreadNotifications, clearNotifications,
    setXp, setCoins, setHearts, setStreakDays, setLevel, setCurrentUser,
  } = usePragya();
  const navigate = useNavigate();
  const [dashboardError, setDashboardError] = useState('');
  useEffect(() => {
    if (!sessionStorage.getItem('pragya_access_token')) {
      navigate('/login-registration', { replace: true });
      return;
    }
    let active = true;
    api.dashboard().then((data) => {
      if (!active) return;
      setCurrentUser(data.user);
      setStudentName(data.user.name.split(' ')[0]);
      setStudentEmail(data.user.email);
      if (data.user.gamification) {
        setXp(data.user.gamification.xp);
        setCoins(data.user.gamification.coins);
        setHearts(data.user.gamification.hearts);
        setStreakDays(data.user.gamification.streakDays);
        setLevel(data.user.gamification.level);
      }
    }).catch((error: unknown) => {
      if (!active) return;
      setDashboardError(error instanceof Error ? error.message : 'Could not load your dashboard.');
      if (error instanceof Error && /token|auth/i.test(error.message)) navigate('/login-registration', { replace: true });
    });
    return () => { active = false; };
  }, [navigate, setCoins, setCurrentUser, setHearts, setLevel, setStreakDays, setStudentEmail, setStudentName, setXp]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const selectedKingdom = KINGDOMS.find((item) => item.id === selectedKingdomId) ?? KINGDOMS[0];
  const xpPercent = Math.min(100, Math.round((xp % 500) / 500 * 100));
  const kingdomCount = useMemo(() => KINGDOMS.filter((item) => item.status !== 'locked').length, []);

  return (
    <div className="pragya-dashboard">
      <aside className={`pd-sidebar ${menuOpen ? 'pd-sidebar-open' : ''}`}>
        <div className="pd-brand">
          <div className="pd-brand-mark"><BookOpen size={31} /><Sparkles size={15} /></div>
          <div className="pd-brand-name">PRAGYA <span>AI</span></div>
          <small>Learn • Play • Achieve</small>
          <button className="pd-mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav className="pd-nav" aria-label="Main navigation">
          {navigation.map(({ label, to, icon: Icon }) => (
            <Link key={label} to={to} onClick={() => setMenuOpen(false)} className={label === 'Dashboard' ? 'pd-nav-link active' : 'pd-nav-link'}>
              <Icon size={18} strokeWidth={2.2} /><span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="pd-streak-card">
          <div className="pd-trophy"><Trophy size={31} /></div>
          <strong>You’re on a<br />{streakDays} Day Streak!</strong>
          <span>Keep your adventure going <Flame size={13} /></span>
        </div>
      </aside>

      {menuOpen && <button className="pd-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}

      <div className="pd-main">
        <header className="pd-topbar">
          <button className="pd-menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu /></button>
          <div className="pd-greeting">
            <img src="/images/avatar_student_pixel.jpg" alt="Student avatar" />
            <div><strong>Hello, {studentName}! <span>👋</span></strong><small>Ready for a new learning adventure?</small></div>
          </div>
          <div className="pd-level-pill">
            <div className="pd-level-star"><Star size={22} fill="currentColor" /><b>Lv.</b></div>
            <div className="pd-level-copy"><strong>Lv. {level}</strong><div className="pd-progress-track"><i style={{ width: `${xpPercent}%` }} /></div></div>
            <b className="pd-xp-count">{xp.toLocaleString()} / 3,000</b>
          </div>
          <div className="pd-stat-pill"><Coins size={22} /><strong>{coins.toLocaleString()}</strong><span className="pd-plus">+</span></div>
          <div className="pd-stat-pill pd-hearts" aria-label={`${hearts} hearts`}>{Array.from({ length: maxHearts }).map((_, i) => <Heart key={i} size={19} fill={i < hearts ? 'currentColor' : 'transparent'} />)}</div>
          <div className="pd-stat-pill pd-streak"><Flame size={22} /><strong>{streakDays} Day Streak</strong></div>
          <div className="pd-notification-wrap">
            <button className="pd-icon-button" aria-label="Notifications" onClick={() => { setNotificationsOpen((open) => !open); if (unreadNotifications) clearNotifications(); }}><Bell size={19} />{unreadNotifications > 0 && <i>{unreadNotifications}</i>}</button>
            {notificationsOpen && <div className="pd-notification-pop"><strong>You're all caught up!</strong><span>Your next Python mission is ready.</span></div>}
          </div>
          <Link to="/settings" className="pd-icon-button" aria-label="Settings"><Settings size={20} /></Link>
        </header>

        {dashboardError && <div role="alert" className="mx-4 mt-2 rounded border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm text-amber-100">Backend connection: {dashboardError}</div>}
        <main className="pd-workspace">
          <section className="pd-world" aria-label="PRAGYA AI fantasy learning world">
            <img className="pd-world-image" src="/images/world_fantasy_map.jpg" alt="Fantasy world of floating educational kingdoms" />
            <div className="pd-world-shade" />
            <div className="pd-world-heading">
              <span><Sparkles size={15} /> {KINGDOMS.length} EDUCATIONAL KINGDOMS</span>
              <Link to="/explore-worlds">Explore World <ChevronRight size={15} /></Link>
            </div>
            <div className="pd-world-center"><div className="pd-portal"><span>✦</span></div><strong>PRAGYA AI</strong><small>Your Learning Adventure Awaits!</small></div>
            <div className="pd-kingdom-layer">
              {KINGDOMS.map((kingdom) => {
                const visual = kingdomVisuals[kingdom.id] ?? kingdomVisuals.python;
                const Icon = visual.icon;
                const locked = kingdom.status === 'locked';
                const active = kingdom.id === selectedKingdom.id;
                return (
                  <button key={kingdom.id} type="button" onClick={() => setSelectedKingdomId(kingdom.id)} className={`pd-kingdom pd-${visual.position} pd-${visual.tone} ${active ? 'selected' : ''} ${locked ? 'locked' : ''}`} aria-pressed={active}>
                    <span className="pd-kingdom-icon"><Icon size={23} /></span>
                    <span className="pd-kingdom-name">{kingdom.name}</span>
                    <span className="pd-kingdom-progress"><i style={{ width: `${kingdom.progress}%` }} /></span>
                    <span className="pd-kingdom-percent">{locked ? <><Lock size={11} /> Locked</> : `${kingdom.progress}%`}</span>
                    {active && <span className="pd-selected-check"><CheckCircle2 size={17} fill="currentColor" /></span>}
                  </button>
                );
              })}
            </div>
            <div className="pd-world-character">
              <img src="/images/avatar_student_pixel.jpg" alt="Your adventurer" />
              <img src="/images/companion_robot_pixel.jpg" alt="PRAGYA robot companion" />
              <div className="pd-speech">Great progress, {studentName}!<br />Keep exploring. 🚀</div>
            </div>
            <div className="pd-world-footer"><span><MapPin size={14} /> {kingdomCount} kingdoms available</span><span><Sparkles size={14} /> Select a kingdom to explore</span></div>
          </section>

          <aside className="pd-kingdom-panel">
            <div className="pd-panel-art">
              <div className="pd-panel-emblem">{React.createElement(kingdomVisuals[selectedKingdom.id]?.icon ?? Code2, { size: 38 })}</div>
              <div><span className="pd-panel-kicker">{selectedKingdom.statusLabel}</span><h2>{selectedKingdom.name}</h2><p>{selectedKingdom.description}</p></div>
            </div>
            <div className="pd-panel-progress"><div><strong>{selectedKingdom.progress}% Complete</strong><span>{selectedKingdom.completedMissions}/{selectedKingdom.totalMissions} missions</span></div><div className="pd-panel-track"><i style={{ width: `${selectedKingdom.progress}%` }} /></div></div>
            <div className="pd-mission-list">
              {[selectedKingdom.nextActivity, 'Practice and revise concepts', 'Complete kingdom challenge'].map((mission, index) => <div key={mission}><CheckCircle2 size={17} className={index === 0 ? 'mission-current' : ''} /><span>{mission}</span></div>)}
            </div>
            <div className="pd-next-mission"><span><Zap size={15} /> NEXT MISSION</span><strong>{selectedKingdom.nextActivity}</strong><small><ScrollText size={13} /> {selectedKingdom.nextDuration} <b>•</b> {selectedKingdom.nextXp}</small></div>
            <Link to={selectedKingdom.status === 'locked' ? '/explore-worlds' : '/video-learning'} className="pd-continue"><span>{selectedKingdom.status === 'locked' ? 'View Unlock Path' : 'Continue Learning'}</span><Play size={17} fill="currentColor" /></Link>
            <Link to="/course-details" className="pd-view-missions">View all missions <ChevronRight size={15} /></Link>
          </aside>
        </main>

        <footer className="pd-bottom-hud">
          <div className="pd-health"><Heart size={29} fill="currentColor" /><div><strong>{hearts * 20}/{maxHearts * 20}</strong><small>Health</small></div></div>
          <div className="pd-bottom-xp"><div className="pd-bottom-xp-track"><i style={{ width: `${xpPercent}%` }} /></div><strong>{xp.toLocaleString()} / 3,000 XP</strong></div>
          <div className="pd-bottom-coins"><Coins size={25} /><div><strong>{coins.toLocaleString()}</strong><small>Coins</small></div></div>
          <Link to="/dungeon-quiz" className="pd-active-quest"><ScrollText size={27} /><div><strong>ACTIVE QUEST</strong><span>Complete 3 Python Challenges</span><small>1 / 3 completed</small></div></Link>
          <div className="pd-shortcuts">
            <Link to="/student-profile"><Gift size={22} /><span>Rewards</span></Link>
            <Link to="/student-profile"><Store size={22} /><span>Shop</span></Link>
            <Link to="/explore-worlds"><MapPin size={22} /><span>Map</span></Link>
            <Link to="/student-profile"><Crown size={22} /><span>Profile</span></Link>
          </div>
        </footer>
      </div>
    </div>
  );
};
