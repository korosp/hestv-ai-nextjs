'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, ImageIcon, X, Bot, User, Trash2, Sparkles } from 'lucide-react';
import { sendChat, buildUserContent, fileToBase64, type Message } from '@/lib/api';

const SUGGESTIONS = [
  'Apa itu kecerdasan buatan?',
  'Bantu saya menulis email profesional',
  'Jelaskan cara kerja machine learning',
  'Buat contoh kode Python sederhana',
];

function formatMd(text: string) {
  return text
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/`([^`]+)`/g,'<code class="px-1.5 py-0.5 rounded dark:bg-[#0b0015] bg-purple-100 dark:text-purple-300 text-purple-700 text-[.82em] font-mono">$1</code>')
    .replace(/\n/g,'<br/>');
}

interface ChatMsg { id: string; role: 'user'|'assistant'; content: string; img?: string; time: string; }

export default function ChatSection() {
  const [msgs, setMsgs]     = useState<ChatMsg[]>([{
    id: '0', role: 'assistant', time: now(),
    content: 'Halo! Saya **HestV–AI**, asisten kecerdasan buatan siap membantu Anda.\n\nSaya bisa menjawab pertanyaan, menganalisis gambar, membantu menulis, coding, dan banyak lagi. Apa yang ingin Anda tanyakan? 🚀',
  }]);
  const [input, setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const [imgB64, setImgB64] = useState<string|null>(null);
  const [history, setHistory] = useState<Message[]>([]);
  const [showSug, setShowSug] = useState(true);

  const bottomRef = useRef<HTMLDivElement>(null);
  const textRef   = useRef<HTMLTextAreaElement>(null);
  const fileRef   = useRef<HTMLInputElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, loading]);

  function now() { return new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}); }

  const send = useCallback(async (forced?: string) => {
    const text = forced ?? input.trim();
    if ((!text && !imgB64) || loading) return;
    setShowSug(false);
    setLoading(true);
    setInput('');
    if (textRef.current) textRef.current.style.height = 'auto';

    const userMsg: ChatMsg = { id: Date.now().toString(), role: 'user', content: text, img: imgB64 ?? undefined, time: now() };
    setMsgs(p => [...p, userMsg]);

    const userContent = buildUserContent(text, imgB64);
    const newHistory: Message[] = [...history, { role:'user', content: userContent as any }];
    setHistory(newHistory);
    setImgB64(null);
    if (fileRef.current) fileRef.current.value = '';

    try {
      const reply = await sendChat(newHistory);
      setHistory(h => [...h, { role:'assistant', content: reply }]);
      setMsgs(p => [...p, { id: Date.now().toString(), role:'assistant', content: reply, time: now() }]);
    } catch (e: any) {
      setMsgs(p => [...p, { id: Date.now().toString(), role:'assistant', time: now(),
        content: `⚠️ **Gagal terhubung ke AI.**\n\nDetail: \`${e.message}\``
      }]);
    } finally { setLoading(false); }
  }, [input, imgB64, loading, history]);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    setImgB64(await fileToBase64(f));
  };

  return (
    <section id="demo" className="py-20 md:py-28 relative dark:bg-[#1a0533]/40 bg-purple-50/30 overflow-hidden">
      <div className="orb w-72 h-72 bottom-0 left-0 dark:bg-purple-800/10 bg-purple-200/20"/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-body font-semibold mb-4
            dark:bg-purple-900/50 bg-purple-100 dark:border-purple-700/50 border-purple-300 border
            dark:text-purple-300 text-purple-700">✦ Demo Langsung</span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl dark:text-white text-gray-900 mb-4">
            Coba <span className="gradient-text">HestV–AI</span> Sekarang
          </h2>
          <p className="dark:text-gray-400 text-gray-600 font-body text-lg">
            Kirim pesan atau foto langsung — tidak perlu daftar.
          </p>
        </div>

        {/* Window */}
        <div className="max-w-2xl mx-auto rounded-3xl overflow-hidden
          dark:bg-[#120022] bg-white
          dark:border-purple-900/50 border-purple-200 border
          shadow-xl shadow-purple-900/20">

          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 dark:bg-[#1a0533]/60 bg-purple-50
            border-b dark:border-purple-900/50 border-purple-200">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
              <Sparkles size={14} className="text-white"/>
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-sm dark:text-white text-gray-900">HestV–AI</p>
              <p className="flex items-center gap-1.5 text-xs dark:text-gray-500 text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-dot"/>Online
              </p>
            </div>
            <button onClick={() => { setMsgs([{id:'0',role:'assistant',time:now(),content:'Chat dibersihkan! Apa yang ingin Anda tanyakan? 🚀'}]); setHistory([]); setShowSug(true); }}
              className="p-2 rounded-lg dark:text-gray-500 text-gray-400 hover:text-red-400 hover:dark:bg-red-900/20 hover:bg-red-50 transition-colors">
              <Trash2 size={15}/>
            </button>
          </div>

          {/* Suggestions */}
          {showSug && (
            <div className="px-4 py-3 flex flex-wrap gap-2 border-b dark:border-purple-900/50 border-purple-200">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 rounded-full font-body
                    dark:bg-purple-900/40 bg-purple-100 dark:border-purple-700/40 border-purple-200 border
                    dark:text-purple-300 text-purple-700 hover:dark:bg-purple-800/50 hover:bg-purple-200 transition-colors">
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 space-y-3 scroll-smooth
            [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-purple-700/40">
            {msgs.map(m => (
              <div key={m.id} className={`flex gap-2.5 chat-bubble-in ${m.role==='user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white
                  ${m.role==='user' ? 'bg-gradient-to-br from-purple-700 to-purple-500' : 'bg-gradient-to-br from-purple-600 to-pink-500'}`}>
                  {m.role==='user' ? <User size={12}/> : <Bot size={12}/>}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm font-body leading-relaxed
                  ${m.role==='user'
                    ? 'bg-gradient-to-br from-purple-700 to-purple-600 text-white rounded-tr-sm'
                    : 'dark:bg-[#1a0533] bg-gray-100 dark:text-gray-200 text-gray-700 rounded-tl-sm'}`}>
                  {m.img && <img src={m.img} alt="img" className="w-full max-w-[200px] rounded-xl mb-2 object-cover"/>}
                  <div dangerouslySetInnerHTML={{ __html: formatMd(m.content) }}/>
                  <div className={`text-[10px] mt-1 opacity-40 ${m.role==='user' ? 'text-right' : ''}`}>{m.time}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex-shrink-0 flex items-center justify-center"><Bot size={12} className="text-white"/></div>
                <div className="dark:bg-[#1a0533] bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="typing-dots flex gap-1.5 items-center h-4">
                    <span className="dark:text-purple-400 text-purple-600"/>
                    <span className="dark:text-purple-400 text-purple-600"/>
                    <span className="dark:text-purple-400 text-purple-600"/>
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef}/>
          </div>

          {/* Image preview */}
          {imgB64 && (
            <div className="px-4 py-2 border-t dark:border-purple-900/50 border-purple-200">
              <div className="relative inline-flex">
                <img src={imgB64} alt="preview" className="h-16 rounded-xl object-cover border dark:border-purple-700 border-purple-200"/>
                <button onClick={() => { setImgB64(null); if (fileRef.current) fileRef.current.value=''; }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] hover:bg-red-600">✕</button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-4 pb-4 pt-3 border-t dark:border-purple-900/50 border-purple-200">
            <div className="flex items-end gap-2 dark:bg-[#1a0533]/60 bg-gray-100 rounded-2xl px-3 py-2">
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile}/>
              <button onClick={() => fileRef.current?.click()}
                className="p-1.5 rounded-lg dark:text-gray-500 text-gray-400 hover:dark:text-purple-400 hover:text-purple-600 transition-colors flex-shrink-0">
                <ImageIcon size={17}/>
              </button>
              <textarea ref={textRef} value={input} rows={1}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key==='Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                onInput={e => { const t=e.currentTarget; t.style.height='auto'; t.style.height=Math.min(t.scrollHeight,100)+'px'; }}
                placeholder="Ketik pesan… (Enter untuk kirim)"
                className="flex-1 bg-transparent outline-none resize-none text-sm font-body dark:text-white text-gray-900 dark:placeholder-gray-600 placeholder-gray-400 py-1.5 min-h-[34px] max-h-24 leading-relaxed"/>
              <button onClick={() => send()} disabled={(!input.trim() && !imgB64) || loading}
                className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all
                  ${(input.trim() || imgB64) && !loading
                    ? 'bg-gradient-to-br from-purple-700 to-pink-500 text-white shadow-glow-sm hover:shadow-glow-md hover:scale-105'
                    : 'dark:bg-[#2d1048] bg-gray-200 dark:text-gray-600 text-gray-400 cursor-not-allowed'}`}>
                <Send size={13}/>
              </button>
            </div>
            <p className="text-[10px] dark:text-gray-700 text-gray-400 font-body mt-2 text-center">
              HestV–AI dapat membuat kesalahan. Verifikasi informasi penting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
