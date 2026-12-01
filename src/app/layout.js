import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Struktur Data | Visualisasi Interaktif Pertemuan 9 & 10",
  description:
    "Media belajar interaktif Bahasa Indonesia untuk enam struktur data (Array, Linked List, Stack, Queue, Tree, Graph) dan simulasi Singly Linked List langkah demi langkah.",
};

// Set data-theme before hydration so light/dark preference paints without flash.
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('tema-monograf-struktur-data');
    var theme = saved === 'dark' || saved === 'light'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${fraunces.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--cobalt)] selection:text-[var(--cobalt-ink)]">
        <a href="#konten-utama" className="skip-link rounded-md">
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
