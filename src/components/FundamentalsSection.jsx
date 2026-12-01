"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ENAM_STRUKTUR } from "@/data/structures";
import { StructureIcon } from "@/components/Icons";

const BASIC_GLOSSARY = [
  {
    term: "Indeks ([0])",
    desc: "Alamat urutan kotak di dalam Array yang selalu dimulai dari 0.",
  },
  {
    term: "Node & Pointer",
    desc: "Kotak data Linked List berisi nilai DATA dan penunjuk NEXT/PREV ke kotak lain.",
  },
  {
    term: "HEAD, TAIL & NULL",
    desc: "Penanda awal list, ujung akhir list, dan penanda kosong (tidak menunjuk ke mana pun).",
  },
  {
    term: "TOP (LIFO)",
    desc: "Ujung paling atas Stack: yang terakhir masuk selalu paling dulu keluar.",
  },
  {
    term: "FRONT & REAR (FIFO)",
    desc: "Dua pintu Queue: data baru masuk di REAR dan keluar duluan lewat FRONT.",
  },
  {
    term: "Traversal",
    desc: "Cara mengunjungi simpul Tree atau Graph satu per satu secara teratur.",
  },
];

const FOUR_OPERATIONS = [
  { label: "1. Akses / Baca", desc: "Ambil data lewat indeks atau telusur." },
  { label: "2. Sisip (Insert)", desc: "Tambah data baru di posisi tertentu." },
  { label: "3. Cari (Search)", desc: "Temukan lokasi nilai yang dicari." },
  { label: "4. Hapus (Delete)", desc: "Buang data lalu rapikan susunannya." },
];

export function FundamentalsSection() {
  const linearItems = ENAM_STRUKTUR.filter(
    (item) => item.category === "Memori Linear" || item.category === "Aturan Akses Terbatas"
  );
  const nonLinearItems = ENAM_STRUKTUR.filter(
    (item) => item.category === "Struktur Non-Linear"
  );

  return (
    <section
      id="penjelasan-dasar"
      aria-labelledby="judul-penjelasan-dasar"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Blok 1: Apa & Mengapa Struktur Data */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Penjelasan Dasar
            </p>
            <h2
              id="judul-penjelasan-dasar"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl"
            >
              Apa &amp; Mengapa Struktur Data?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
              Struktur data adalah cara menata data di memori komputer. Pilihan struktur data
              menentukan{" "}
              <strong className="font-semibold text-[var(--ink)]">
                berapa banyak tahap
              </strong>{" "}
              yang dilakukan program saat membaca, menambah, atau mencari data.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-4 lg:col-span-5">
            {FOUR_OPERATIONS.map((op) => (
              <div
                key={op.label}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3"
              >
                <p className="font-mono-code text-xs font-bold text-[var(--cobalt)]">
                  {op.label}
                </p>
                <p className="mt-1 text-xs leading-snug text-[var(--ink-muted)]">{op.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Blok 2: Linear vs Non-Linear */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-5 sm:p-6">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
              Kelompok 1: Linear
            </p>
            <h3 className="font-display mt-1 text-xl font-bold text-[var(--ink)]">
              Tersusun Berurutan Satu Jalur
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              Data berbaris lurus dari depan ke belakang. Cocok untuk daftar, tumpukan, dan antrean.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {linearItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                >
                  <StructureIcon id={item.id} size={15} />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-5 sm:p-6">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Kelompok 2: Non-Linear
            </p>
            <h3 className="font-display mt-1 text-xl font-bold text-[var(--ink)]">
              Tersusun Bercabang &amp; Jaringan
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              Data bercabang atau saling terhubung bebas. Cocok untuk silsilah, pencarian cepat, dan peta rute.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {nonLinearItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <StructureIcon id={item.id} size={15} />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Blok 3: Glosarium Ringkas */}
        <div className="mt-8">
          <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
            Istilah Dasar Simulasi
          </h3>
          <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BASIC_GLOSSARY.map((entry) => (
              <div
                key={entry.term}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4"
              >
                <dt className="font-mono-code text-xs font-bold text-[var(--cobalt)]">
                  {entry.term}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {entry.desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
