import React, { createContext, useContext, useState } from 'react';

interface PragyaContextValue {
  studentName: string;
  setStudentName: (name: string) => void;
  studentEmail: string;
  setStudentEmail: (email: string) => void;
  xp: number;
  addXp: (amount: number) => void;
  coins: number;
  spendCoins: (amount: number) => void;
  addCoins: (amount: number) => void;
  hearts: number;
  maxHearts: number;
  streakDays: number;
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
  const [studentName, setStudentName] = useState('Nithish');
  const [studentEmail, setStudentEmail] = useState('nithish@pragya.edu');
  const [xp, setXp] = useState(2450);
  const [coins, setCoins] = useState(1250);
  const [hearts] = useState(3);
  const [maxHearts] = useState(5);
  const [streakDays] = useState(12);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [streakReminders, setStreakReminders] = useState(true);
  const [selectedKingdomId, setSelectedKingdomId] = useState('python');
  const [unreadNotifications, setUnreadNotifications] = useState(2);

  const addXp = (amount: number) => setXp((prev) => prev + amount);
  const spendCoins = (amount: number) => setCoins((prev) => Math.max(0, prev - amount));
  const addCoins = (amount: number) => setCoins((prev) => prev + amount);
  const clearNotifications = () => setUnreadNotifications(0);

  return (
    <PragyaContext.Provider
      value={{
        studentName,
        setStudentName,
        studentEmail,
        setStudentEmail,
        xp,
        addXp,
        coins,
        spendCoins,
        addCoins,
        hearts,
        maxHearts,
        streakDays,
        reducedMotion,
        setReducedMotion,
        streakReminders,
        setStreakReminders,
        selectedKingdomId,
        setSelectedKingdomId,
        unreadNotifications,
        clearNotifications,
      }}
    >
      <div className={reducedMotion ? '[&_*]:!animate-none' : ''}>{children}</div>
    </PragyaContext.Provider>
  );
};

export function usePragya() {
  const ctx = useContext(PragyaContext);
  if (!ctx) throw new Error('usePragya must be used inside PragyaProvider');
  return ctx;
}
