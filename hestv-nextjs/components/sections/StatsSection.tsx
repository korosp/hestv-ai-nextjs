'use client';
// ═══ StatsSection.tsx ════════════════════════════════════
import { useEffect, useRef, useState } from 'react';

const stats = [
  { target:10, suffix:'K+',  label:'Pengguna Aktif',   desc:'Pengguna mempercayai HestV-AI' },
  { target:5,  suffix:'J+',  label:'Pesan Terkirim',   desc:'Total percakapan diproses'     },
  { target:99.9,suffix:'%', label:'Kepuasan',          desc:'Rating survei pengguna',       dec:1 },
  { target:15, suffix:'+',  label:'Bahasa Didukung',   desc:'Bahasa yang dipahami AI'       },
];

function Counter({ target, suffix, dec=0, started }: { target:number; suffix:string; dec?:number; started:boolean }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    const dur = 2400; const s = performance.now();
    const ease = (t:number) => 1-Math.pow(1-t,4);
    const fn = (now:number) => {
      const prog = Math.min((now-s)/dur,1);
      setVal(parseFloat((ease(prog)*target).toFixed(dec)));
      if (prog<1) requestAnimationFrame(fn);
    };
    requestAnimationFrame(fn);
  },[target,started,dec]);
  return <span className="gradient-text">{val.toFixed(dec)}{suffix}</span>;
}

export function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if(e.isIntersecting) setGo(true); }, {threshold:.3});
    if(ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  },[]);
  return (
    <section ref={ref} id="stats" className="py-20 dark:bg-[#0b0015] bg-[#faf5ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl dark:text-white text-gray-900 mb-2">Dipercaya Ribuan Pengguna</h2>
          <p className="dark:text-gray-400 text-gray-500">Angka yang membuktikan keunggulan HestV–AI</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(s => (
            <div key={s.label} className="p-6 rounded-2xl dark:bg-[#120022] bg-white dark:border-purple-900/40 border-purple-200 border shadow-sm hover:-translate-y-1 transition-transform">
              <div className="font-display font-extrabold text-3xl mb-1"><Counter {...s} started={go}/></div>
              <div className="font-display font-bold dark:text-white text-gray-900 mb-1">{s.label}</div>
              <div className="text-sm dark:text-gray-500 text-gray-500">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default StatsSection;
