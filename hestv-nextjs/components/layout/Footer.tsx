import { Sparkles } from 'lucide-react';

const cols = {
  Produk:     [['Fitur','#fitur'],['Demo','#demo'],['Harga','#harga'],['Roadmap','#'],['Changelog','#']],
  Perusahaan: [['Tentang Kami','#'],['Blog','#'],['Karir','#'],['Pers','#'],['Kontak','#']],
  Dukungan:   [['Dokumentasi','#'],['API Reference','#'],['Status','#'],['FAQ','#'],['Komunitas','#']],
  Legal:      [['Privasi','#'],['Syarat & Ketentuan','#'],['Cookie Policy','#'],['GDPR','#']],
};

export default function Footer() {
  return (
    <footer className="dark:bg-[#0b0015] bg-[#faf5ff] dark:border-t-purple-900/40 border-t-purple-200 border-t pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-700 to-pink-500 flex items-center justify-center shadow shadow-purple-700/40">
                <Sparkles size={15} className="text-white"/>
              </div>
              <span className="font-display font-bold text-lg tracking-tight">HestV<span className="gradient-text">–AI</span></span>
            </div>
            <p className="text-sm dark:text-gray-500 text-gray-500 leading-relaxed mb-5 max-w-xs">
              Asisten kecerdasan buatan terdepan yang memahami bahasa Anda dan siap membantu setiap saat.
            </p>
            <div className="flex gap-2">
              {[
                <path key="tw" d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>,
                <><rect key="ig1" x="2" y="2" width="20" height="20" rx="5"/><path key="ig2" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/></>,
                <path key="gh" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>,
                <><path key="em1" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline key="em2" points="22,6 12,13 2,6"/></>,
              ].map((d, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg dark:bg-[#120022] bg-white dark:border-purple-900/40 border-purple-200 border flex items-center justify-center dark:text-gray-500 text-gray-400 hover:dark:text-purple-400 hover:text-purple-600 hover:dark:bg-purple-900/30 hover:bg-purple-50 transition-all">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">{d}</svg>
                </a>
              ))}
            </div>
          </div>
          {/* Link cols */}
          {Object.entries(cols).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-sm dark:text-white text-gray-900 mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(([label, href]) => (
                  <li key={label}><a href={href} className="text-sm dark:text-gray-500 text-gray-500 hover:dark:text-purple-400 hover:text-purple-600 transition-colors">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="dark:border-t-purple-900/40 border-t-purple-200 border-t pt-8 flex flex-wrap justify-between items-center gap-4 text-sm dark:text-gray-600 text-gray-400">
          <span>© {new Date().getFullYear()} HestV–AI. Seluruh hak dilindungi.</span>
          <span>Dibuat dengan <span className="text-red-400">♥</span> di Indonesia 🇮🇩</span>
        </div>
      </div>
    </footer>
  );
}
