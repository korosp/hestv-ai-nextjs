// ═══ CTASection.tsx ══════════════════════════════════════
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
  return (
    <section className="py-20 dark:bg-[#1a0533]/30 bg-purple-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-purple-800 via-purple-700 to-pink-600 text-center p-12 md:p-20">
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/10 blur-3xl"/>
          <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-white/5 blur-3xl"/>
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 border border-white/30 text-white text-sm font-semibold mb-6">
              ✦ Mulai sekarang — gratis selamanya
            </span>
            <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white mb-5 leading-tight">
              Siap Memaksimalkan<br/>Produktivitas Anda?
            </h2>
            <p className="text-white/80 max-w-xl mx-auto text-lg leading-relaxed mb-10">
              Bergabunglah dengan 10.000+ pengguna. Tidak ada kartu kredit yang diperlukan.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button onClick={() => go('demo')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-display font-bold text-purple-700 text-lg bg-white hover:bg-purple-50 shadow-lg hover:scale-[1.02] transition-all group">
                Coba Gratis Sekarang <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
              </button>
              <button onClick={() => go('harga')}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-display font-bold text-lg border-2 border-white/60 text-white hover:bg-white/10 transition-all">
                Lihat Paket Harga
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-white/60">
              {['✓ Gratis untuk memulai','✓ Tanpa kartu kredit','✓ Batalkan kapan saja','✓ Data Anda aman'].map(t => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default CTASection;
