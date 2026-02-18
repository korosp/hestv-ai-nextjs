export const API_URL   = 'https://api.deline.web.id/ai/openai';
export const API_MODEL = 'gpt-4o';
export const SYSTEM_PROMPT = 'Kamu adalah HestV–AI, asisten kecerdasan buatan yang cerdas, ramah, dan membantu. Kamu berbicara dalam Bahasa Indonesia yang natural dan mudah dipahami.';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string | ContentPart[];
}

export interface ContentPart {
  type: 'text' | 'image_url';
  text?: string;
  image_url?: { url: string };
}

export async function sendChat(history: Message[]): Promise<string> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: API_MODEL,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
      max_tokens: 1024,
      stream: false,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status}: ${text}`);
  }

  const data = await res.json();
  return (
    data?.choices?.[0]?.message?.content ??
    data?.message ??
    data?.content ??
    'Maaf, tidak ada respons.'
  );
}

export function buildUserContent(text: string, base64?: string | null): string | ContentPart[] {
  if (!base64) return text;
  return [
    { type: 'image_url', image_url: { url: base64 } },
    { type: 'text', text: text || 'Apa isi gambar ini? Deskripsikan secara detail.' },
  ];
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload  = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
