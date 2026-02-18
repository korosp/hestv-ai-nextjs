'use client';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button onClick={toggle} aria-label="Toggle tema"
      className="relative w-11 h-6 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500
        dark:bg-purple-900/60 bg-purple-200 border dark:border-purple-700 border-purple-300"
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center
        bg-gradient-to-br from-purple-600 to-purple-400 text-white shadow
        transition-transform duration-300 ${dark ? 'translate-x-0' : 'translate-x-5'}`}>
        {dark ? <Moon size={11}/> : <Sun size={11}/>}
      </span>
    </button>
  );
}
