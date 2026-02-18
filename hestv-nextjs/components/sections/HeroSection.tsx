'use client';
// ─── HeroSection.tsx ───────────────────────────────────
import { ArrowRight, Sparkles, Brain, Zap, MessageSquare, Image } from 'lucide-react';

const badges = [
  { icon: Brain,         label:'Analisis Cerdas',  cls:'top-[22%] left-[6%]',   delay:'0s'   },
  { icon: Zap,           label:'Respons Cepat',    cls:'top-[60%] left-[4%]',   delay:'.6s'  },
  { icon: MessageSquare, label:'Multi-bahasa',     cls:'top-[28%] right-[5%]',  delay:'1.2s' },
  { icon: Image,         label:'Kirim Gambar',     cls:'top-[64%] right-[7%]',  delay:'.3s'  },
];

export default function HeroSection() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16
      dark:bg-[radial-gradient(ellipse_90%_60%_at_50%_-5%,#5b1a96_0%,#0b0015_65%)]
      bg-[radial-gradient(ellipse_90%_60%_at_50%_-5%,#e9d5ff_0%,#faf5ff_65%)]">
      {/* Orbs */}
      <div className="orb w-[500px] h-[500px] -top-28 -left-32 dark:bg-purple-800/20 bg-purple-300/30 animate-float"/>
      <div className="orb w-96 h-96 -bottom-24 -right-24 dark:bg-pink-600/10 bg-purple-400/15 animate-float" style={{animationDelay:'.5s'}}/>
      {/* Floating badges */}
      {badges.map(({icon:Icon,label,cls,delay}) => (
        <div key={label} className={`hidden lg:flex absolute items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold animate-float
          dark:bg-purple-900/30 bg-purple-100/80 dark:border-purple-700/40 border-purple-300 border
          dark:text-purple-200 text-purple-700 backdrop-blur-sm ${cls}`} style={{animationDelay:delay}}>
          <Icon size={13}/>{label}
        </div>
      ))}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6
          dark:bg-purple-900/40 bg-purple-100 dark:border-purple-700/50 border-purple-300 border
          dark:text-purple-300 text-purple-700 text-sm font-semibold">
          <Sparkles size={13} className="text-pink-400"/> Ditenagai oleh AI Terdepan
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
        </div>
        <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.06] tracking-tight mb-6">
          Asisten AI yang <span className="gradient-text">Benar-benar</span><br/>
          <span className="gradient-text">Memahami</span> Anda
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl dark:text-gray-400 text-gray-600 font-body leading-relaxed mb-10">
          HestV–AI hadir untuk menjawab pertanyaan, menganalisis dokumen, membaca gambar,
          dan menyelesaikan berbagai tugas dalam satu percakapan yang intuitif.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          <button onClick={() => go('demo')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-display font-bold text-white text-lg
              bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500 shadow-glow-sm hover:shadow-glow-md hover:scale-[1.02] transition-all group">
            Mulai Gratis Sekarang <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
          </button>
          <button onClick={() => go('demo')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-display font-bold text-lg
              border-2 dark:border-purple-500 border-purple-600 dark:text-purple-300 text-purple-700
              hover:dark:bg-purple-900/30 hover:bg-purple-50 transition-all">
            Lihat Demo
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {[['10K+','Pengguna Aktif'],['99.9%','Uptime'],['<0.3s','Waktu Respons'],['15+','Bahasa']].map(([v,l]) => (
            <div key={l} className="dark:bg-purple-900/20 bg-purple-100/80 dark:border-purple-800/40 border-purple-200 border rounded-2xl p-4 text-center">
              <div className="font-display font-extrabold text-2xl md:text-3xl gradient-text mb-1">{v}</div>
              <div className="text-xs dark:text-gray-500 text-gray-500">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
