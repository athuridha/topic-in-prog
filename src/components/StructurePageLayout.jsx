"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { PlayIcon, StructureIcon } from "@/components/Icons";
import { getAdjacentStructures, getStructureById } from "@/data/structures";

export function StructurePageLayout({ structureId, children }) {
  const item = getStructureById(structureId);
  const { prev, next } = getAdjacentStructures(structureId);

  if (!item) return children;

  return (
    <div className="bg-[var(--surface-muted)]/40 py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-6"
        >
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <Link
              href="/"
              className="inline-flex min-h-[36px] items-center font-semibold text-[var(--cobalt)] hover:underline"
            >
              Beranda
            </Link>
            <span className="text-[var(--ink-muted)]" aria-hidden="true">
              /
            </span>
            <Link
              href={item.href}
              className="inline-flex min-h-[36px] items-center font-semibold text-[var(--cobalt)] hover:underline"
            >
              {item.number} {item.name}
            </Link>
            <span className="text-[var(--ink-muted)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono-code text-[var(--ink-muted)]">Simulasi</span>
          </nav>

          {/* Two-step flow switcher matching the explanation page */}
          <div className="mb-5 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-sm">
            <Link
              href={item.href}
              className="inline-flex min-h-[40px] items-center rounded-xl px-4 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] sm:text-sm"
            >
              1. Penjelasan Materi
            </Link>
            <span
              aria-current="step"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] sm:text-sm"
            >
              <PlayIcon size={12} />
              <span>2. Simulasi Interaktif</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--cobalt)] text-[var(--cobalt-ink)]">
                <StructureIcon id={item.id} size={24} />
              </span>
              <div>
                <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {item.number} / {item.category}
                </p>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
                  Simulasi {item.name}
                </h1>
              </div>
            </div>

            <Link
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--cobalt)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] sm:text-sm"
            >
              Baca Penjelasan {item.name}
            </Link>
          </div>
        </motion.div>

        {/* Interactive Simulator */}
        <section aria-label={`Simulasi Interaktif ${item.name}`}>{children}</section>

        {/* Pager */}
        <nav
          aria-label="Navigasi simulasi struktur data"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6"
        >
          <Link
            href={prev ? prev.href : item.href}
            className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[var(--cobalt)] bg-[var(--surface)] px-5 py-2 text-sm font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
          >
            {prev ? `Sebelumnya: Materi ${prev.number} ${prev.name}` : `Kembali ke Penjelasan ${item.name}`}
          </Link>

          {next ? (
            <Link
              href={next.href}
              className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cobalt)] px-6 py-2 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
            >
              Selanjutnya: Materi {next.number} {next.name}
            </Link>
          ) : (
            <Link
              href="/perbandingan"
              className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cobalt)] px-6 py-2 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
            >
              Lanjut ke Halaman Perbandingan
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
