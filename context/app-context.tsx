import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'hec_user';

interface UserData {
  role: 'medical-student' | 'pa-student' | 'clinician' | null;
  specialty: string;
  completedScreenings: string[];
  savedTools: string[];
  onboarded: boolean;
}

const defaultUser: UserData = {
  role: null,
  specialty: '',
  completedScreenings: [],
  savedTools: [],
  onboarded: false,
};

interface AppContextType {
  user: UserData | null;
  completeOnboarding: (role: UserData['role'], specialty: string) => void;
  markScreeningUsed: (conditionId: string) => void;
  toggleSaved: (conditionId: string) => void;
  resetUser: () => void;
}

const AppContext = createContext<AppContextType>({
  user: null,
  completeOnboarding: () => {},
  markScreeningUsed: () => {},
  toggleSaved: () => {},
  resetUser: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (raw) setUser(JSON.parse(raw));
    });
  }, []);

  function save(data: UserData) {
    setUser(data);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function completeOnboarding(role: UserData['role'], specialty: string) {
    save({ ...defaultUser, role, specialty, onboarded: true });
  }

  function markScreeningUsed(conditionId: string) {
    if (!user) return;
    if (user.completedScreenings.includes(conditionId)) return;
    save({ ...user, completedScreenings: [...user.completedScreenings, conditionId] });
  }

  function toggleSaved(conditionId: string) {
    if (!user) return;
    const saved = user.savedTools.includes(conditionId)
      ? user.savedTools.filter(id => id !== conditionId)
      : [...user.savedTools, conditionId];
    save({ ...user, savedTools: saved });
  }

  function resetUser() {
    setUser(null);
    AsyncStorage.removeItem(STORAGE_KEY);
  }

  return (
    <AppContext.Provider value={{ user, completeOnboarding, markScreeningUsed, toggleSaved, resetUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
