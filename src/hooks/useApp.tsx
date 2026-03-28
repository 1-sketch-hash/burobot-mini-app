import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Lang, detectLang } from '@/lib/i18n';
import { getTelegramUser, getTelegramTheme, initTelegram } from '@/lib/telegram';

interface AppState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: 'light' | 'dark';
  userId: number | null;
  userName: string | null;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ru');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [userId, setUserId] = useState<number | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    initTelegram();

    const user = getTelegramUser();
    if (user) {
      setUserId(user.id);
      setUserName(user.firstName);
      setLang(detectLang(user.languageCode));
    }

    const tgTheme = getTelegramTheme();
    setTheme(tgTheme);

    if (tgTheme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  return (
    <AppContext.Provider value={{ lang, setLang, theme, userId, userName }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
