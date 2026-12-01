"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { StructureIcon } from "@/components/Icons";
import { getAdjacentStructures, getStructureById } from "@/data/structures";

export function StructurePageLayout({ structureId, children }) {
  const item = getStructureById(structureId);
  const { prev, next } = getAdjacentStructures(structureId);

  if (!item) return children;

  return (
    <div className="bg-[var(--surface-muted)]/40 py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header Above Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="mb-6"
        >
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs sm:text-sm">
            <Link
              href="/"
              className="inline-flex min-h-[36px] items-center font-semibold text-[var(--cobalt)] hover:underline"
            >
              Beranda
            </Link>
            <span className="text-[var(--ink-muted)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono-code text-[var(--ink-muted)]">
              {item.number} {item.name}
            </span>
          </nav>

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

            <span className="font-mono-code rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--cobalt)]">
              {item.tagline}
            </span>
          </div>

          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {item.summary}
          </p>
        </motion.div>

        {/* Interactive Simulator (Immediately Above the Fold) */}
        <section aria-label={`Simulasi Interaktif ${item.name}`}>{children}</section>

        {/* Detailed Modul 9 Reference Below Simulator */}
        <section
          aria-labelledby={`materi-${item.id}`}
          className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7"
        >
          <h2
            id={`materi-${item.id}`}
            className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl"
          >
            Ringkasan Materi: {item.name}
          </h2>

          {item.facts ? (
            <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {item.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-3.5"
                >
                  <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {item.operations ? (
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {item.operations.map((op) => (
                <div
                  key={op.title}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-4"
                >
                  <h3 className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
                    {op.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
                    {op.detail}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {item.terms ? (
            <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-mono-code mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                  Istilah Penting pada Tree
                </h3>
                <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {item.terms.map((t) => (
                    <div
                      key={t.term}
                      className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 px-3.5 py-2.5"
                    >
                      <dt className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
                        {t.term}
                      </dt>
                      <dd className="mt-0.5 text-sm text-[var(--ink)]">{t.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {item.variants ? (
                <div className="lg:col-span-5">
                  <h3 className="font-mono-code mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Jenis Tree Utama
                  </h3>
                  <div className="space-y-2.5">
                    {item.variants.map((v) => (
                      <div
                        key={v.name}
                        className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-3.5"
                      >
                        <h4 className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                          {v.name}
                        </h4>
                        <p className="mt-1 text-sm text-[var(--ink)]">{v.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {item.examples ? (
            <p className="mt-4 text-sm text-[var(--ink-muted)]">
              Contoh penerapan: {item.examples}
            </p>
          ) : null}
        </section>

        {/* Chapter Pager */}
        <nav
          aria-label="Navigasi antarstruktur data"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6"
        >
          {prev ? (
            <Link
              href={prev.href}
              className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[var(--cobalt)] bg-[var(--surface)] px-5 py-2 text-sm font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
            >
              Sebelumnya: {prev.number} {prev.name}
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[var(--cobalt)] bg-[var(--surface)] px-5 py-2 text-sm font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
            >
              Kembali ke Beranda
            </Link>
          )}

          {next ? (
            <Link
              href={next.href}
              className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cobalt)] px-6 py-2 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
            >
              Selanjutnya: {next.number} {next.name}
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cobalt)] px-6 py-2 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
            >
              Selesai: Kembali ke Beranda
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
