"use client";

import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { label: "Pengantar", href: "#pengantar" },
  { label: "Enam Struktur", href: "#materi" },
  { label: "Simulasi Linked List", href: "#simulasi" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#pengantar"
          className="inline-flex min-h-[44px] items-baseline gap-2.5 text-[var(--ink)] no-underline"
        >
          <span className="font-display text-xl font-bold tracking-tight sm:text-2xl">
            Struktur Data
          </span>
          <span className="font-mono-code hidden text-xs font-medium text-[var(--cobalt)] sm:inline">
            P9 &amp; P10
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="navigasi-seluler"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] md:hidden"
          >
            {menuOpen ? "Tutup" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="navigasi-seluler"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="border-t border-[var(--line)] bg-[var(--surface)] px-4 py-3 md:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
