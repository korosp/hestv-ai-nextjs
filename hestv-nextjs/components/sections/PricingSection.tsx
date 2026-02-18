// ═══ PricingSection.tsx ════════════════════════════════
const plans = [
  { g:'from-gray-500 to-gray-600', name:'Starter', price:'Gratis', period:'', desc:'Untuk pengguna yang baru mulai mengenal AI',
    features:['50 pesan per hari','Akses model AI dasar','Riwayat 7 hari','Upload gambar (1/chat)','Dukungan komunitas'],
    cta:'Mulai Gratis', outline:true, popular:false },
  { g:'from-purple-700 to-pink-500', name:'Pro', price:'Rp 99.000', period:'/bulan', desc:'Untuk individu dan kreator profesional',
    features:['Pesan tak terbatas','Akses GPT-4o terbaru','Riwayat tak terbatas','Upload gambar & PDF','Analisis file lanjutan','Respons prioritas','Email support 24/7'],
    cta:'Mulai Pro', outline:false, popular:true },
  { g:'from-indigo-600 to-purple-600', name:'Enterprise', price:'Custom', period:'', desc:'Untuk tim dan perusahaan besar',
    features:['Semua fitur Pro','API akses penuh','Model kustom','SSO & manajemen tim','SLA garansi','Dedicated manager'],
    cta:'Hubungi Kami', outline:true, popular:false },
];

export default function PricingSection() {
  return (
    <section id="harga" className="py-20 md:py-28 relative overflow-hidden dark:bg-[#1a0533]/30 bg-purple-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 dark:bg-purple-900/50 bg-purple-100 dark:border-purple-700/50 border-purple-300 border dark:text-purple-300 text-purple-700">✦ Harga</span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl dark:text-white text-gray-900 mb-4">Pilih Paket yang <span className="gradient-text">Tepat</span></h2>
          <p className="dark:text-gray-400 text-gray-600 text-lg">Mulai gratis, upgrade kapan saja. Tidak ada biaya tersembunyi.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
          {plans.map(p => (
            <div key={p.name} className={`relative rounded-3xl p-7 flex flex-col dark:bg-[#120022] bg-white border overflow-hidden
              ${p.popular ? 'dark:border-purple-600/60 border-purple-400 shadow-glow-md scale-[1.02]' : 'dark:border-purple-900/40 border-purple-200'}
              hover:-translate-y-1 transition-all duration-300`}>
              {p.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-b-xl text-xs font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 text-white">TERPOPULER</div>
              )}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.g} flex items-center justify-center mb-4 mt-2`}>
                <svg width="18" height="18" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-xl dark:text-white text-gray-900 mb-2">{p.name}</h3>
              <div className="flex items-baseline gap-1.5 mb-2">
                <span className={`font-display font-extrabold text-3xl ${p.popular ? 'gradient-text' : 'dark:text-white text-gray-900'}`}>{p.price}</span>
                {p.period && <span className="dark:text-gray-400 text-gray-500 text-sm">{p.period}</span>}
              </div>
              <p className="text-sm dark:text-gray-400 text-gray-500 mb-5 leading-relaxed">{p.desc}</p>
              <ul className="space-y-2.5 mb-7 flex-1">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm dark:text-gray-300 text-gray-600">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="text-purple-500 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-full font-display font-bold text-sm transition-all
                ${p.outline
                  ? 'border-2 dark:border-purple-600 border-purple-500 dark:text-purple-300 text-purple-700 hover:dark:bg-purple-900/30 hover:bg-purple-50'
                  : 'bg-gradient-to-r from-purple-700 to-pink-500 text-white shadow-glow-sm hover:shadow-glow-md'}`}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
        <p className="text-center dark:text-gray-600 text-gray-400 text-sm mt-8">Semua harga sudah termasuk pajak. Bisa dibatalkan kapan saja.</p>
      </div>
    </section>
  );
}
