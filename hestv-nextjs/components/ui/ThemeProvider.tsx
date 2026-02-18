'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'dark' | 'light';
const Ctx = createContext<{ theme: Theme; toggle: () => void }>({ theme:'dark', toggle:()=>{} });

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('hestv-theme') as Theme | null;
    if (saved) setTheme(saved);
    else if (matchMedia('(prefers-color-scheme:light)').matches) setTheme('light');
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('hestv-theme', theme);
  }, [theme, ready]);

  const toggle = () => setTheme(p => p === 'dark' ? 'light' : 'dark');
  if (!ready) return <>{children}</>;
  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
