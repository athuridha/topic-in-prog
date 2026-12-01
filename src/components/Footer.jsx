import Link from "next/link";
import { GitHubIcon, LayersIcon } from "@/components/Icons";

const FOOTER_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Materi", href: "/materi" },
  { label: "Komparasi", href: "/perbandingan" },
  { label: "Ujian", href: "/ujian" },
];

function ExternalArrow() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] pb-28 pt-8 lg:pb-10 lg:pt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="inline-flex w-fit min-h-[44px] items-center gap-2.5 text-[var(--ink)] no-underline"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--cobalt)] text-[var(--cobalt-ink)]">
                <LayersIcon size={16} />
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                Struktur Data
              </span>
            </Link>

            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ink-muted)]">
              <a
                href="https://athuridha.space/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 font-bold text-[var(--ink)] transition-colors hover:text-[var(--cobalt)]"
              >
                <span>Amara Thuridha</span>
                <ExternalArrow />
              </a>
              <span aria-hidden="true">·</span>
              <span className="font-mono-code">NIM 20260804032</span>
              <span aria-hidden="true">·</span>
              <span>Universitas Esa Unggul</span>
            </p>
          </div>

          <nav
            aria-label="Navigasi bawah"
            className="flex flex-wrap items-center gap-1 sm:gap-2"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--cobalt)]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/athuridha/topic-in-prog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--cobalt)]"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
