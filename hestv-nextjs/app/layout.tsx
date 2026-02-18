import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import '@/styles/globals.css';
import ThemeProvider from '@/components/ui/ThemeProvider';

const syne  = Syne({ subsets:['latin'], weight:['400','600','700','800'], variable:'--font-syne', display:'swap' });
const dm    = DM_Sans({ subsets:['latin'], weight:['300','400','500','600'], variable:'--font-dm', display:'swap' });

export const metadata: Metadata = {
  title: 'HestV–AI | Asisten Kecerdasan Buatan',
  description: 'Asisten AI terdepan. Jawab pertanyaan, analisis gambar, bantu coding & lebih banyak lagi.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${syne.variable} ${dm.variable} font-body antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
