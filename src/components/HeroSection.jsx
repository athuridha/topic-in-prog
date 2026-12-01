"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ENAM_STRUKTUR, INTRO_MATERI } from "@/data/structures";
import { PlayIcon, StructureIcon } from "@/components/Icons";
import { HeroIsometricScene } from "@/components/HeroIsometricScene";

export function HeroSection() {
  return (
    <section
      id="pengantar"
      aria-labelledby="judul-utama"
      className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg)] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5"
          >
            <h1
              id="judul-utama"
              className="font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-tight"
            >
              <span className="block text-[var(--ink)]">{INTRO_MATERI.headlineLead}</span>
              <span className="block text-[var(--cobalt)]">{INTRO_MATERI.headlineAccent}</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {INTRO_MATERI.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={INTRO_MATERI.primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-bold text-[var(--accent-ink)] shadow-sm transition-colors hover:opacity-90"
              >
                <PlayIcon size={14} />
                <span>{INTRO_MATERI.primaryCta.label}</span>
              </Link>
            </div>

            <a
              href="https://athuridha.space/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka profil Amara Thuridha di athuridha.space"
              className="group mt-6 inline-flex min-h-[58px] items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 shadow-sm transition-all hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]/40"
            >
              <span className="font-display inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--cobalt)] text-sm font-extrabold tracking-tight text-[var(--cobalt-ink)] shadow-sm transition-transform group-hover:scale-105">
                AT
              </span>
              <span className="flex flex-col text-left">
                <span className="flex items-center gap-1.5">
                  <span className="font-display text-sm font-bold text-[var(--ink)] group-hover:text-[var(--cobalt)] sm:text-base">
                    Amara Thuridha
                  </span>
                  <span className="font-mono-code rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                    athuridha.space
                  </span>
                </span>
                <span className="font-mono-code text-[11px] font-medium text-[var(--ink-muted)]">
                  NIM 20260804032 · Universitas Esa Unggul
                </span>
              </span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="ml-1 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cobalt)]"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </motion.div>

          <div className="lg:col-span-7 lg:-mr-6">
            <HeroIsometricScene />
          </div>
        </div>

        {/* Quick 6-route strip */}
        <nav
          aria-label="Pintasan cepat enam halaman struktur data"
          className="mt-10 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-8 sm:grid-cols-3 lg:grid-cols-6"
        >
          {ENAM_STRUKTUR.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex min-h-[54px] items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] px-3.5 py-2.5 transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--cobalt)] group-hover:bg-[var(--cobalt)] group-hover:text-[var(--cobalt-ink)]">
                <StructureIcon id={item.id} size={17} />
              </span>
              <span className="flex flex-col">
                <span className="font-mono-code text-[10px] font-semibold text-[var(--accent)]">
                  {item.number}
                </span>
                <span className="text-sm font-bold text-[var(--ink)]">
                  {item.name}
                </span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
