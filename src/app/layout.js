import { Outfit, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { MotionRoot } from "@/components/MotionRoot";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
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
  title: {
    default: "Struktur Data | Visualisasi & Simulasi Interaktif",
    template: "%s | Struktur Data",
  },
  description:
    "Media belajar interaktif Bahasa Indonesia bergaya edukasi isometrik dengan halaman simulasi terpisah untuk Array, Linked List, Stack, Queue, Tree, dan Graph. Oleh Amara Thuridha (NIM 20260804032), Universitas Esa Unggul.",
  authors: [{ name: "Amara Thuridha", url: "https://athuridha.space/" }],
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
      className={`${outfit.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--cobalt)] selection:text-[var(--cobalt-ink)]">
        <a href="#konten-utama" className="skip-link rounded-md">
          Lewati ke konten utama
        </a>
        <MotionRoot>
          <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)]">
            <Header />
            <main id="konten-utama" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </MotionRoot>
      </body>
    </html>
  );
}
