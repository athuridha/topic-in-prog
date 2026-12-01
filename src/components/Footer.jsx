import Link from "next/link";
import { GitHubIcon } from "@/components/Icons";

const FOOTER_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Array", href: "/array" },
  { label: "Linked List", href: "/linked-list" },
  { label: "Stack", href: "/stack" },
  { label: "Queue", href: "/queue" },
  { label: "Tree", href: "/tree" },
  { label: "Graph", href: "/graph" },
  { label: "Komparasi", href: "/perbandingan" },
  { label: "Ujian Game", href: "/ujian" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-[var(--ink)]">
            Visualisasi Struktur Data Interaktif
          </p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Media belajar interaktif Bahasa Indonesia untuk enam struktur data dan perbandingannya.
          </p>
          <p className="font-mono-code mt-2.5 text-xs font-semibold text-[var(--ink)]">
            <span className="text-[var(--cobalt)]">Amara Thuridha</span> · NIM 20260804032 · Universitas Esa Unggul
          </p>
        </div>

        <nav aria-label="Navigasi bawah" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center font-medium text-[var(--ink-muted)] hover:text-[var(--cobalt)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/athuridha/topic-in-prog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[var(--cobalt)] hover:underline"
          >
            <GitHubIcon size={17} />
            <span>GitHub</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
