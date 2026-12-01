"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ENAM_STRUKTUR } from "@/data/structures";
import { PlayIcon, StructureIcon } from "@/components/Icons";

export function StructuresOverview() {
  const [arrayItem, linkedListItem, stackItem, queueItem, treeItem, graphItem] =
    ENAM_STRUKTUR;

  return (
    <section
      id="materi"
      aria-labelledby="judul-enam-struktur"
      className="bg-[var(--surface-muted)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
            Ringkasan Materi
          </p>
          <h2
            id="judul-enam-struktur"
            className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            Enam Struktur Data dan Halaman Simulasinya
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Pelajari perbedaan cara penyusunan data di bawah ini, lalu buka halaman khusus
            masing-masing untuk menjalankan animasi langkah demi langkah dan mencoba input
            kustom Anda sendiri.
          </p>
        </div>

        {/* Kelompok 1: Memori Linear (Asymmetric 5/7 editorial spread) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                <span className="inline-flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--cobalt-soft)] text-[var(--cobalt)]">
                    <StructureIcon id={arrayItem.id} size={18} />
                  </span>
                  <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                    {arrayItem.number} / {arrayItem.category}
                  </span>
                </span>
              </div>

              <h3 className="font-display mt-5 text-3xl font-bold text-[var(--ink)]">
                {arrayItem.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                {arrayItem.summary}
              </p>
              <div className="mt-3 flex items-baseline gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/70 px-3.5 py-2.5 text-xs">
                <span className="font-mono-code shrink-0 rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                  WHY
                </span>
                <span className="font-medium leading-snug text-[var(--ink)]">
                  {arrayItem.whyTitle}
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[var(--line)] pt-4">
                {arrayItem.facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-2 text-sm">
                    <dt className="font-mono-code text-xs text-[var(--ink-muted)]">{f.label}</dt>
                    <dd className="font-semibold text-[var(--ink)]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 pt-2">
              <Link
                href={arrayItem.href}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border-2 border-[var(--cobalt)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--cobalt)] transition-colors hover:bg-[var(--cobalt-soft)]"
              >
                <span>Penjelasan Array</span>
              </Link>
              <Link
                href={arrayItem.simHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--cobalt)] px-4 py-2.5 text-sm font-bold text-[var(--cobalt-ink)] transition-colors hover:opacity-90"
              >
                <PlayIcon size={13} />
                <span>Simulasi</span>
              </Link>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.3, delay: 0.06 }}
            className="flex flex-col justify-between rounded-2xl border-2 border-[var(--cobalt)] bg-[var(--surface)] p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                <span className="inline-flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--cobalt)] text-[var(--cobalt-ink)]">
                    <StructureIcon id={linkedListItem.id} size={18} />
                  </span>
                  <span className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
                    {linkedListItem.number} / {linkedListItem.category}
                  </span>
                </span>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  Singly, Doubly &amp; Circular
                </span>
              </div>

              <h3 className="font-display mt-5 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
                {linkedListItem.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
                {linkedListItem.summary}
              </p>
              <div className="mt-3 flex items-baseline gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/70 px-3.5 py-2.5 text-xs">
                <span className="font-mono-code shrink-0 rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                  WHY
                </span>
                <span className="font-medium leading-snug text-[var(--ink)]">
                  {linkedListItem.whyTitle}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--line)] pt-5 sm:grid-cols-3">
                {linkedListItem.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3"
                  >
                    <p className="font-mono-code text-[11px] font-semibold uppercase text-[var(--cobalt)]">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[var(--ink)]">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
              <Link
                href={linkedListItem.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--cobalt)] px-6 py-3 text-sm font-bold text-[var(--cobalt-ink)] transition-colors hover:opacity-90"
              >
                <span>Penjelasan Linked List (3 Jenis)</span>
              </Link>
              <Link
                href={linkedListItem.simHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[var(--cobalt)] bg-[var(--surface)] px-5 py-3 text-sm font-bold text-[var(--cobalt)] transition-colors hover:bg-[var(--cobalt-soft)]"
              >
                <PlayIcon size={14} />
                <span>Simulasi</span>
              </Link>
            </div>
          </motion.article>
        </div>

        {/* Kelompok 2: Aturan Akses Terbatas (White comparative board) */}
        <div className="mt-12 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-9">
          <div className="mb-7 border-b border-[var(--line)] pb-4">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
              Aturan Akses Terbatas
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
              Stack (LIFO) dan Queue (FIFO)
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {[stackItem, queueItem].map((item, idx) => (
              <article
                key={item.id}
                className={`flex flex-col justify-between gap-5 ${
                  idx === 1 ? "border-t border-[var(--line)] pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <StructureIcon id={item.id} size={18} />
                    </span>
                    <div>
                      <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                        {item.number} / {item.tagline}
                      </span>
                      <h4 className="font-display text-2xl font-bold text-[var(--ink)]">
                        {item.name}
                      </h4>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex items-baseline gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/70 px-3.5 py-2.5 text-xs">
                    <span className="font-mono-code shrink-0 rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                      WHY
                    </span>
                    <span className="font-medium leading-snug text-[var(--ink)]">
                      {item.whyTitle}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm text-[var(--ink)]">
                    {item.operations.map((op) => (
                      <li key={op.title}>
                        <strong className="font-mono-code text-xs text-[var(--cobalt)]">
                          {op.title}:
                        </strong>{" "}
                        {op.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[var(--cobalt)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--cobalt)] transition-colors hover:bg-[var(--cobalt-soft)]"
                  >
                    <span>Penjelasan {item.name}</span>
                  </Link>
                  <Link
                    href={item.simHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--cobalt)] px-4 py-2.5 text-sm font-bold text-[var(--cobalt-ink)] transition-colors hover:opacity-90"
                  >
                    <PlayIcon size={13} />
                    <span>Simulasi</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Kelompok 3: Struktur Non-Linear */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {[treeItem, graphItem].map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--cobalt-soft)] text-[var(--cobalt)]">
                    <StructureIcon id={item.id} size={20} />
                  </span>
                  <div>
                    <span className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
                      {item.number} / {item.category}
                    </span>
                    <h3 className="font-display text-3xl font-bold text-[var(--ink)]">
                      {item.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {item.summary}
                </p>
                <div className="mt-3 flex items-baseline gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/70 px-3.5 py-2.5 text-xs">
                  <span className="font-mono-code shrink-0 rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                    WHY
                  </span>
                  <span className="font-medium leading-snug text-[var(--ink)]">
                    {item.whyTitle}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[var(--ink-muted)]">
                  Contoh: {item.examples}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[var(--accent)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
                >
                  <span>Penjelasan {item.name}</span>
                </Link>
                <Link
                  href={item.simHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
                >
                  <PlayIcon size={14} />
                  <span>Simulasi</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
