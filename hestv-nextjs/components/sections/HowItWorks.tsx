// ═══ HowItWorks.tsx ═══════════════════════════════════════
export function HowItWorks() {
  const steps = [
    { n:'01', g:'from-purple-700 to-purple-400', title:'Buka HestV–AI', desc:'Tidak perlu instalasi atau registrasi. Langsung buka website dan mulai chat.',
      icon:<svg width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
    { n:'02', g:'from-pink-600 to-purple-600', title:'Kirim Pertanyaan atau Gambar', desc:'Ketik pertanyaan atau upload gambar/dokumen untuk dianalisis AI.',
      icon:<svg width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
    { n:'03', g:'from-indigo-600 to-purple-600', title:'AI Memproses Secara Cerdas', desc:'HestV–AI memahami konteks dan memberikan jawaban yang tepat dan relevan.',
      icon:<svg width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> },
    { n:'04', g:'from-purple-600 to-pink-500', title:'Gunakan Hasilnya', desc:'Salin, unduh, atau lanjutkan percakapan. Semua riwayat tersimpan otomatis.',
      icon:<svg width="24" height="24" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> },
  ];
  return (
    <section id="cara-kerja" className="py-20 md:py-28 dark:bg-[#0b0015] bg-[#faf5ff] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 dark:bg-purple-900/50 bg-purple-100 dark:border-purple-700/50 border-purple-300 border dark:text-purple-300 text-purple-700">✦ Cara Kerja</span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl dark:text-white text-gray-900 mb-4">Mudah dalam <span className="gradient-text">4 Langkah</span></h2>
          <p className="dark:text-gray-400 text-gray-600 text-lg">Mulai menggunakan HestV–AI hanya dalam hitungan detik.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s,i) => (
            <div key={s.n} className="relative group p-6 rounded-2xl text-center dark:bg-[#120022] bg-white dark:border-purple-900/40 border-purple-200 border hover:-translate-y-1 transition-all">
              <div className="absolute top-4 left-4 font-display font-extrabold text-5xl dark:text-white/[.03] text-black/[.03] pointer-events-none select-none">{s.n}</div>
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${s.g} flex items-center justify-center mx-auto mb-5 shadow-glow-sm group-hover:shadow-glow-md group-hover:scale-110 transition-all`}>{s.icon}</div>
              <h3 className="font-display font-bold text-base dark:text-white text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm dark:text-gray-400 text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default HowItWorks;
