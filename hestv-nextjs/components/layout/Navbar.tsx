'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';

const links = [
  ['Fitur','#fitur'],['Demo','#demo'],['Cara Kerja','#cara-kerja'],
  ['Harga','#harga'],['Testimoni','#testimoni'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
        ${scrolled ? 'nav-glass dark:bg-[#0b0015]/80 bg-white/80 border-b dark:border-purple-900/50 border-purple-200 shadow-lg shadow-purple-900/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

          {/* Logo */}
          <button onClick={() => go('#hero')} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-700 to-pink-500 flex items-center justify-center shadow shadow-purple-700/40">
              <Sparkles size={15} className="text-white"/>
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              HestV<span className="gradient-text">–AI</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(([label, href]) => (
              <button key={href} onClick={() => go(href)}
                className="px-4 py-2 rounded-full text-sm font-body dark:text-gray-400 text-gray-500
                  hover:dark:text-white hover:text-gray-900 hover:dark:bg-white/5 hover:bg-gray-100 transition-all">
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => go('#demo')}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-display font-bold text-white
                bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500 shadow shadow-purple-700/40
                hover:shadow-glow-sm hover:scale-105 transition-all">
              Coba Sekarang
            </button>
            <button onClick={() => setOpen(v => !v)} className="md:hidden p-2 rounded-lg dark:text-gray-300 text-gray-600 hover:dark:bg-white/10 hover:bg-gray-100 transition-colors">
              {open ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)}/>
          <div className="absolute top-0 right-0 h-full w-64 dark:bg-[#120022] bg-white border-l dark:border-purple-900/50 border-purple-100 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b dark:border-purple-900/50 border-purple-100">
              <span className="font-display font-bold">Menu</span>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:dark:bg-white/10 hover:bg-gray-100"><X size={18}/></button>
            </div>
            <nav className="flex flex-col gap-1 p-3 flex-1">
              {links.map(([label, href]) => (
                <button key={href} onClick={() => go(href)}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-body dark:text-gray-300 text-gray-700 hover:dark:bg-purple-900/40 hover:bg-purple-50 transition-colors">
                  {label}
                </button>
              ))}
            </nav>
            <div className="p-4 border-t dark:border-purple-900/50 border-purple-100">
              <button onClick={() => go('#demo')}
                className="w-full py-3 rounded-full font-display font-bold text-white text-sm
                  bg-gradient-to-r from-purple-700 to-pink-500">
                Coba Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
