import React, { createContext, useContext, useState } from 'react';
import type { ApiUser } from '../lib/api';

interface PragyaContextValue {
  studentName: string;
  setStudentName: (name: string) => void;
  studentEmail: string;
  setStudentEmail: (email: string) => void;
  currentUser: ApiUser | null;
  setCurrentUser: (user: ApiUser | null) => void;
  xp: number;
  setXp: (xp: number) => void;
  addXp: (amount: number) => void;
  coins: number;
  setCoins: (coins: number) => void;
  spendCoins: (amount: number) => void;
  addCoins: (amount: number) => void;
  hearts: number;
  setHearts: (hearts: number) => void;
  maxHearts: number;
  streakDays: number;
  setStreakDays: (days: number) => void;
  level: number;
  setLevel: (level: number) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  streakReminders: boolean;
  setStreakReminders: (val: boolean) => void;
  selectedKingdomId: string;
  setSelectedKingdomId: (id: string) => void;
  unreadNotifications: number;
  clearNotifications: () => void;
}

const PragyaContext = createContext<PragyaContextValue | null>(null);

export const PragyaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [studentName, setStudentName] = useState('Adventurer');
  const [studentEmail, setStudentEmail] = useState('');
  const [currentUser, setCurrentUser] = useState<ApiUser | null>(null);
  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(100);
  const [hearts, setHearts] = useState(5);
  const [maxHearts] = useState(5);
  const [streakDays, setStreakDays] = useState(0);
  const [level, setLevel] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [streakReminders, setStreakReminders] = useState(true);
  const [selectedKingdomId, setSelectedKingdomId] = useState('python');
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  const addXp = (amount: number) => setXp((prev) => prev + amount);
  const spendCoins = (amount: number) => setCoins((prev) => Math.max(0, prev - amount));
  const addCoins = (amount: number) => setCoins((prev) => prev + amount);
  const clearNotifications = () => setUnreadNotifications(0);

  return (
    <PragyaContext.Provider value={{
      studentName, setStudentName, studentEmail, setStudentEmail,
      currentUser, setCurrentUser, xp, setXp, addXp, coins, setCoins,
      spendCoins, addCoins, hearts, setHearts, maxHearts, streakDays,
      setStreakDays, level, setLevel, reducedMotion, setReducedMotion,
      streakReminders, setStreakReminders, selectedKingdomId,
      setSelectedKingdomId, unreadNotifications, clearNotifications,
    }}>
      <div className={reducedMotion ? '[&_*]:!animate-none' : ''}>{children}</div>
    </PragyaContext.Provider>
  );
};

export function usePragya() {
  const ctx = useContext(PragyaContext);
  if (!ctx) throw new Error('usePragya must be used inside PragyaProvider');
  return ctx;
}
