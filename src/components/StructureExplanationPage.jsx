"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { PlayIcon, StructureIcon } from "@/components/Icons";
import { StructureConceptAnimation } from "@/components/StructureConceptAnimation";
import { RealLifeSimulation } from "@/components/RealLifeSimulation";
import { getAdjacentStructures, getStructureById } from "@/data/structures";
import { OPERASI, PROFIL_TAHAP } from "@/data/comparison";

export function StructureExplanationPage({ structureId }) {
  const item = getStructureById(structureId);
  const { prev, next } = getAdjacentStructures(structureId);

  if (!item) return null;

  const tahapProfil = PROFIL_TAHAP[item.id];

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
            <span className="font-mono-code text-[var(--ink-muted)]">
              {item.number} {item.name}
            </span>
          </nav>

          {/* Two-step flow switcher: Explanation first, then Simulation */}
          <div className="mb-5 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-sm">
            <span
              aria-current="step"
              className="inline-flex min-h-[40px] items-center rounded-xl bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] sm:text-sm"
            >
              1. Penjelasan Materi
            </span>
            <Link
              href={item.simHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] sm:text-sm"
            >
              <PlayIcon size={12} />
              <span>2. Simulasi Interaktif</span>
            </Link>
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
                  Penjelasan {item.name}
                </h1>
              </div>
            </div>

            <Link
              href={item.simHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-ink)] shadow-sm hover:opacity-90"
            >
              <PlayIcon size={14} />
              <span>Lanjut ke Simulasi {item.name}</span>
            </Link>
          </div>
        </motion.div>

        {/* Bagian 1: Pengertian & Konsep Utama (Full Animasi) */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          aria-labelledby={`konsep-${item.id}`}
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id={`konsep-${item.id}`}
              className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl"
            >
              Apa Itu {item.name} &amp; Cara Kerjanya
            </h2>
            <span className="font-mono-code rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-3.5 py-1.5 text-xs font-semibold text-[var(--cobalt)]">
              {item.tagline}
            </span>
          </div>

          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">{item.summary}</p>

          {item.whyExists ? (
            <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                  WHY
                </span>
                <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                  Kenapa Sih Pakai {item.name}?
                </p>
              </div>
              <h3 className="font-display mt-2 text-base font-bold text-[var(--ink)] sm:text-lg">
                {item.whyTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.whyExists}
              </p>

              {item.whyProblem || item.whenToUse ? (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {item.whyProblem ? (
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
                      <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                        Kalau Tidak Pakai Ini
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                        {item.whyProblem}
                      </p>
                    </div>
                  ) : null}
                  {item.whenToUse ? (
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
                      <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                        Kapan Dipakai
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink)] sm:text-sm">
                        {item.whenToUse}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}

          <StructureConceptAnimation structureId={item.id} />

          {item.facts ? (
            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {item.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-4"
                >
                  <dt className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[var(--ink)]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {item.terms ? (
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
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
              Contoh penerapan sehari-hari:{" "}
              <strong className="font-semibold text-[var(--ink)]">{item.examples}</strong>
            </p>
          ) : null}
        </motion.section>

        {/* Bagian 2: Operasi Utama */}
        {item.operations ? (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.3 }}
            aria-labelledby={`operasi-${item.id}`}
            className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7"
          >
            <h2
              id={`operasi-${item.id}`}
              className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl"
            >
              Operasi Dasar pada {item.name}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {item.operations.map((op) => (
                <div
                  key={op.title}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-4"
                >
                  <h3 className="font-mono-code text-xs font-bold text-[var(--cobalt)]">
                    {op.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">{op.detail}</p>
                </div>
              ))}
            </div>
          </motion.section>
        ) : null}

        {/* Bagian 3: Berapa Tahap & Mengapa (Contoh N = 8) */}
        {tahapProfil ? (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.3 }}
            aria-labelledby={`tahap-${item.id}`}
            className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7"
          >
            <h2
              id={`tahap-${item.id}`}
              className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl"
            >
              Berapa Tahap untuk 8 Data &amp; Mengapa?
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Gambaran sederhana berapa langkah yang dibutuhkan komputer pada {item.name} saat berisi 8 data.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {OPERASI.map((op) => {
                const detail = tahapProfil[op.id];
                return (
                  <div
                    key={op.id}
                    className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--ink)]">{op.label}</span>
                      <span className="font-mono-code shrink-0 rounded-full bg-[var(--cobalt-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--cobalt)]">
                        {detail.steps} tahap ({detail.bigO})
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold text-[var(--accent)]">{detail.how}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      Karena {detail.why}.
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.section>
        ) : null}

        {/* Simulasi Interaktif Kehidupan Sehari-hari */}
        <RealLifeSimulation structureId={item.id} />

        {/* Banner Ajakan ke Halaman Simulasi */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.3 }}
          className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-[var(--cobalt)] bg-[var(--cobalt-soft)]/50 p-6 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--cobalt)]">
              Tahap Berikutnya
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-[var(--ink)] sm:text-2xl">
              Sudah paham konsep {item.name}?
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Buka halaman simulasi untuk mencoba operasi langkah demi langkah dengan data buatan sendiri.
            </p>
          </div>
          <Link
            href={item.simHref}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-ink)] shadow-sm hover:opacity-90"
          >
            <PlayIcon size={14} />
            <span>Mulai Simulasi {item.name}</span>
          </Link>
        </motion.section>

        {/* Pager Antar Materi */}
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
              href="/perbandingan"
              className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cobalt)] px-6 py-2 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
            >
              Lanjut ke Perbandingan
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
