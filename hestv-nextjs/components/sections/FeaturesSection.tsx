// ═══ FeaturesSection.tsx ════════════════════════════════
export function FeaturesSection() {
  const feats = [
    { g:'from-purple-700 to-purple-400', title:'Kecerdasan Kontekstual', desc:'AI kami memahami konteks percakapan mendalam, jawaban relevan dan akurat.',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M9.5 2A6.5 6.5 0 0 1 16 8.5"/><path d="M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"/></svg> },
    { g:'from-pink-600 to-purple-600', title:'Analisis Gambar & Foto', desc:'Kirim foto atau gambar, AI akan menganalisis dan menjawab pertanyaan tentangnya.', badge:'NEW',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg> },
    { g:'from-blue-600 to-purple-500', title:'Baca Dokumen', desc:'Upload PDF atau Word, AI akan membaca dan merangkum isinya untuk Anda.',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
    { g:'from-purple-600 to-indigo-500', title:'Multi-bahasa', desc:'Berkomunikasi dalam 15+ bahasa termasuk Bahasa Indonesia, Inggris, Mandarin.',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
    { g:'from-yellow-500 to-orange-500', title:'Respons Ultra Cepat', desc:'Teknologi streaming terbaru memastikan jawaban muncul dalam milidetik.',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
    { g:'from-green-500 to-teal-500', title:'Privasi Terjamin', desc:'Data percakapan Anda terenkripsi end-to-end. Tidak disimpan atau dijual.',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
    { g:'from-cyan-500 to-blue-500', title:'Bantuan Coding', desc:'Tulis, debug, dan jelaskan kode dalam 20+ bahasa pemrograman.',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> },
    { g:'from-purple-500 to-pink-500', title:'Riwayat Percakapan', desc:'Simpan dan akses kembali percakapan sebelumnya kapan saja.',
      icon:<svg width="22" height="22" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
  ];
  return (
    <section id="fitur" className="py-20 md:py-28 relative overflow-hidden
      dark:bg-gradient-to-b dark:from-[#0b0015] dark:via-[#1a0533]/40 dark:to-[#0b0015]
      bg-gradient-to-b from-[#faf5ff] via-purple-50/50 to-[#faf5ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 dark:bg-purple-900/50 bg-purple-100 dark:border-purple-700/50 border-purple-300 border dark:text-purple-300 text-purple-700">✦ Fitur Unggulan</span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl dark:text-white text-gray-900 mb-4">
            Semua yang Anda Butuhkan,<br/><span className="gradient-text">dalam Satu Platform</span>
          </h2>
          <p className="max-w-2xl mx-auto dark:text-gray-400 text-gray-600 text-lg">HestV–AI menggabungkan kemampuan AI terdepan dalam antarmuka mudah digunakan.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {feats.map(f => (
            <div key={f.title} className="relative group p-6 rounded-2xl dark:bg-[#120022]/60 bg-white dark:border-purple-900/40 border-purple-200 border hover:-translate-y-1 transition-all duration-300 cursor-default overflow-hidden
              dark:shadow-[0_4px_32px_rgba(0,0,0,.4)] shadow-[0_4px_24px_rgba(139,63,207,.1)]">
              {f.badge && <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white">{f.badge}</span>}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.g} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>{f.icon}</div>
              <h3 className="font-display font-bold text-base dark:text-white text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm dark:text-gray-400 text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default FeaturesSection;
