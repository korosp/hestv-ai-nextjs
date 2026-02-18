// ═══ Testimonials.tsx ════════════════════════════════════
const items = [
  { av:'RK', c:'from-pink-500 to-purple-600', name:'Rina Kusuma', role:'Content Creator',
    text:'"HestV–AI benar-benar mengubah cara saya bekerja! Riset konten 10x lebih cepat. Fitur analisis gambarnya luar biasa."' },
  { av:'BS', c:'from-blue-500 to-indigo-600', name:'Budi Santoso', role:'Software Engineer',
    text:'"Sebagai developer, saya pakai HestV–AI setiap hari. Debug kode, explain logic, bikin dokumentasi — semuanya bisa."' },
  { av:'DR', c:'from-purple-500 to-pink-500', name:'Dewi Rahayu', role:'Mahasiswa S2 UI',
    text:'"Riset skripsi jadi jauh lebih mudah. Upload PDF jurnal dan langsung minta AI rangkumin poin penting."' },
  { av:'HW', c:'from-orange-500 to-purple-600', name:'Hendra Wijaya', role:'Pengusaha Digital',
    text:'"HestV–AI yang paling responsif dalam Bahasa Indonesia. Konteksnya ngerti banget, rasanya kayak ngobrol sama asisten beneran."' },
  { av:'SP', c:'from-teal-500 to-blue-600', name:'Sari Putri', role:'Desainer Grafis',
    text:'"Fitur kirim gambar sangat membantu — bisa minta feedback langsung dari desain yang sudah dibuat."' },
  { av:'AF', c:'from-green-500 to-teal-600', name:'Agus Firmansyah', role:'Guru SMA',
    text:'"Membantu saya membuat materi ajar lebih menarik. Bisa minta AI buatkan soal latihan, rangkuman, bahkan presentasi!"' },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-20 md:py-28 dark:bg-[#0b0015] bg-[#faf5ff] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 dark:bg-purple-900/50 bg-purple-100 dark:border-purple-700/50 border-purple-300 border dark:text-purple-300 text-purple-700">✦ Testimoni</span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl dark:text-white text-gray-900 mb-4">Apa Kata <span className="gradient-text">Pengguna Kami</span></h2>
          <p className="dark:text-gray-400 text-gray-600 text-lg">Lebih dari 10.000 pengguna telah merasakan manfaat HestV–AI.</p>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {items.map(t => (
            <div key={t.name} className="break-inside-avoid dark:bg-[#120022] bg-white dark:border-purple-900/40 border-purple-200 border rounded-2xl p-6 hover:-translate-y-1 transition-transform dark:shadow-[0_4px_32px_rgba(0,0,0,.3)] shadow-[0_4px_24px_rgba(139,63,207,.08)]">
              <div className="text-yellow-400 text-base mb-3 tracking-wider">★★★★★</div>
              <p className="text-sm dark:text-gray-300 text-gray-600 leading-relaxed mb-5">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.c} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>{t.av}</div>
                <div>
                  <div className="font-display font-bold text-sm dark:text-white text-gray-900">{t.name}</div>
                  <div className="text-xs dark:text-gray-500 text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
