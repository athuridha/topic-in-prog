"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ENAM_STRUKTUR } from "@/data/structures";
import { CONTOH_N, OPERASI, PROFIL_TAHAP } from "@/data/comparison";
import { StructureIcon } from "@/components/Icons";

const TONE = {
  a: {
    ring: "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]",
    bar: "bg-[var(--cobalt)]",
    text: "text-[var(--cobalt)]",
    soft: "bg-[var(--cobalt-soft)] text-[var(--cobalt)]",
  },
  b: {
    ring: "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]",
    bar: "bg-[var(--accent)]",
    text: "text-[var(--accent)]",
    soft: "bg-[var(--accent-soft)] text-[var(--accent)]",
  },
};

function nameOf(id) {
  return ENAM_STRUKTUR.find((item) => item.id === id)?.name ?? id;
}

function StructurePicker({ label, tone, value, blocked, onChange }) {
  return (
    <fieldset>
      <legend className={`font-mono-code text-xs font-bold uppercase tracking-wider ${TONE[tone].text}`}>
        {label}
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {ENAM_STRUKTUR.map((item) => {
          const selected = item.id === value;
          const disabled = item.id === blocked;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              disabled={disabled}
              onClick={() => onChange(item.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                selected
                  ? TONE[tone].ring
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)]"
              }`}
            >
              <StructureIcon id={item.id} size={15} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function StepBar({ tone, name, data }) {
  const pct = Math.max(8, (data.steps / CONTOH_N) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className={`font-bold ${TONE[tone].text}`}>{name}</span>
        <span className="font-mono-code font-bold text-[var(--ink)]">
          {data.steps} tahap ({data.bigO})
        </span>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
        <motion.div
          className={`h-full rounded-full ${TONE[tone].bar}`}
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
        />
      </div>
      <p className="mt-1 text-xs text-[var(--ink-muted)]">{data.how}</p>
    </div>
  );
}

export function ComparisonPicker() {
  const [a, setA] = useState("array");
  const [b, setB] = useState("linked-list");
  const [opFilter, setOpFilter] = useState("all");

  const nameA = nameOf(a);
  const nameB = nameOf(b);

  const allRows = OPERASI.map((op) => {
    const da = PROFIL_TAHAP[a][op.id];
    const db = PROFIL_TAHAP[b][op.id];
    const winner = da.steps === db.steps ? null : da.steps < db.steps ? "a" : "b";
    return { op, da, db, winner };
  });

  const rows = opFilter === "all" ? allRows : allRows.filter((r) => r.op.id === opFilter);

  const winsA = allRows.filter((r) => r.winner === "a").length;
  const winsB = allRows.filter((r) => r.winner === "b").length;
  const ties = allRows.length - winsA - winsB;

  return (
    <section
      aria-labelledby="judul-pembanding"
      className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="judul-pembanding" className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
            Komparasi Dua Struktur (Add, Insert, Delete, Search)
          </h2>
          <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
            Pilih dua struktur data dan filter operasi untuk melihat perbandingan tahap (contoh {CONTOH_N} data) beserta alasannya.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter operasi komparasi">
          {[
            { id: "all", label: "Semua (4)" },
            { id: "add", label: "Add" },
            { id: "insert", label: "Insert" },
            { id: "delete", label: "Delete" },
            { id: "search", label: "Search" },
          ].map((item) => {
            const active = opFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setOpFilter(item.id)}
                className={`font-mono-code inline-flex min-h-[40px] items-center rounded-full border px-3.5 text-xs font-bold transition-colors ${
                  active
                    ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                    : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--cobalt)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <StructurePicker label="Struktur A" tone="a" value={a} blocked={b} onChange={setA} />
        <StructurePicker label="Struktur B" tone="b" value={b} blocked={a} onChange={setB} />
      </div>

      <div
        aria-live="polite"
        className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl bg-[var(--surface-muted)] px-4 py-3 text-sm"
      >
        <span className="font-semibold text-[var(--ink)]">Skor:</span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${TONE.a.soft}`}>
          {nameA} unggul {winsA}
        </span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${TONE.b.soft}`}>
          {nameB} unggul {winsB}
        </span>
        <span className="rounded-full bg-[var(--surface)] px-2.5 py-1 text-xs font-bold text-[var(--ink-muted)]">
          Seri {ties}
        </span>
      </div>

      <ul className="mt-4 divide-y divide-[var(--line)]">
        {rows.map(({ op, da, db, winner }) => {
          const winName = winner === "a" ? nameA : nameB;
          const loseName = winner === "a" ? nameB : nameA;
          const winData = winner === "a" ? da : db;
          return (
            <li key={op.id} className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-3">
                <p className="font-display text-lg font-bold text-[var(--ink)]">{op.label}</p>
                <p className="text-xs text-[var(--ink-muted)]">{op.hint}</p>
                <p
                  className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                    winner ? TONE[winner].soft : "bg-[var(--surface-muted)] text-[var(--ink-muted)]"
                  }`}
                >
                  {winner ? `${winName} lebih cepat` : "Sama cepat"}
                </p>
              </div>

              <div className="space-y-3 md:col-span-4">
                <StepBar tone="a" name={nameA} data={da} />
                <StepBar tone="b" name={nameB} data={db} />
              </div>

              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-3.5 text-sm md:col-span-5">
                <p className="font-mono-code text-xs font-bold text-[var(--cobalt)]">Mengapa?</p>
                {winner ? (
                  <p className="mt-1 leading-relaxed text-[var(--ink)]">
                    {winName} cukup {winData.steps} tahap, sedangkan {loseName} butuh{" "}
                    {winner === "a" ? db.steps : da.steps} tahap, karena {winData.why}.
                  </p>
                ) : (
                  <p className="mt-1 leading-relaxed text-[var(--ink)]">
                    Keduanya butuh {da.steps} tahap. {nameA}: {da.why}. {nameB}: {db.why}.
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-2 flex flex-wrap gap-2">
        {[a, b].map((id) => {
          const st = ENAM_STRUKTUR.find((item) => item.id === id);
          return (
            <Link
              key={id}
              href={st?.simHref ?? "/"}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-bold text-[var(--cobalt)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
            >
              <StructureIcon id={id} size={15} />
              <span>Coba simulasi {nameOf(id)}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
