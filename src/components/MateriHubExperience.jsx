"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { PlayIcon, StructureIcon } from "@/components/Icons";
import { StructureConceptAnimation } from "@/components/StructureConceptAnimation";
import { ENAM_STRUKTUR } from "@/data/structures";
import { PROFIL_TAHAP } from "@/data/comparison";

const CATEGORY_FILTERS = [
  { id: "all", label: "Semua (6)" },
  { id: "Memori Linear", label: "Memori Linear" },
  { id: "Aturan Akses Terbatas", label: "LIFO & FIFO" },
  { id: "Struktur Non-Linear", label: "Non-Linear" },
];

const GLOSSARY_CARDS = [
  {
    id: "indeks",
    term: "Indeks ([0])",
    snippet: "a[0] = 14  |  a[2] = 8",
    desc: "Nomor alamat kotak di dalam Array yang selalu dimulai dari 0 untuk akses langsung 1 tahap.",
    href: "/array",
  },
  {
    id: "pointer",
    term: "Node & Pointer",
    snippet: "[ 8 | NEXT ] -> [ 15 | NEXT ]",
    desc: "Unit penyimpanan pada Linked List berisi DATA dan panah penunjuk NEXT (serta PREV di Doubly).",
    href: "/linked-list",
  },
  {
    id: "head-null",
    term: "HEAD, TAIL & NULL",
    snippet: "HEAD -> 8 -> ... -> 47 -> NULL",
    desc: "Penunjuk simpul pertama, simpul terakhir, dan penanda ujung kosong yang tidak menunjuk node lagi.",
    href: "/linked-list",
  },
  {
    id: "top-lifo",
    term: "TOP (LIFO)",
    snippet: "Push(40) -> TOP = 40 -> Pop()",
    desc: "Ujung paling atas Stack: data yang paling terakhir masuk selalu paling pertama keluar.",
    href: "/stack",
  },
  {
    id: "front-rear",
    term: "FRONT & REAR (FIFO)",
    snippet: "FRONT [101, 102, 103] REAR",
    desc: "Dua pintu Queue: antrean baru masuk lewat REAR dan yang terawal selalu keluar duluan di FRONT.",
    href: "/queue",
  },
  {
    id: "traversal",
    term: "Traversal",
    snippet: "Preorder · Inorder · BFS · DFS",
    desc: "Cara sistematis mengunjungi seluruh simpul pada cabang Tree atau jaringan Graph tanpa terlewat.",
    href: "/tree",
  },
];

const QUICK_SCENARIOS = [
  {
    need: "Sering baca & ubah data lewat nomor posisi [i] secara instan?",
    pick: "Array",
    href: "/array",
    tag: "O(1) Get/Set",
  },
  {
    need: "Jumlah data terus berubah & sering tambah/hapus di awal tanpa geser?",
    pick: "Linked List",
    href: "/linked-list",
    tag: "O(1) di HEAD",
  },
  {
    need: "Butuh riwayat mundur seperti tombol Undo atau Back browser?",
    pick: "Stack",
    href: "/stack",
    tag: "LIFO · TOP",
  },
  {
    need: "Butuh layanan antrean adil yang datang duluan dilayani duluan?",
    pick: "Queue",
    href: "/queue",
    tag: "FIFO · FRONT",
  },
  {
    need: "Data punya tingkatan folder/silsilah atau butuh pencarian cepat terurut?",
    pick: "Tree",
    href: "/tree",
    tag: "O(log n) BST",
  },
  {
    need: "Memodelkan peta rute kota atau koneksi pertemanan yang saling silang?",
    pick: "Graph",
    href: "/graph",
    tag: "BFS & DFS",
  },
];

export function MateriHubExperience() {
  const pillUid = useId().replace(/:/g, "");
  const [spotlightId, setSpotlightId] = useState("array");
  const [category, setCategory] = useState("all");
  const [activeTermId, setActiveTermId] = useState("indeks");

  const spotlight =
    ENAM_STRUKTUR.find((item) => item.id === spotlightId) || ENAM_STRUKTUR[0];
  const spotlightProfile = PROFIL_TAHAP[spotlight.id];
  const filteredStructures =
    category === "all"
      ? ENAM_STRUKTUR
      : ENAM_STRUKTUR.filter((item) => item.category === category);
  const activeTerm =
    GLOSSARY_CARDS.find((g) => g.id === activeTermId) || GLOSSARY_CARDS[0];

  return (
    <div className="bg-[var(--bg)] pb-16 pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Bagian 1: Interactive Live Preview Studio */}
        <section aria-labelledby="judul-pusat-materi">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Pusat Materi Interaktif
              </p>
              <h1
                id="judul-pusat-materi"
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl"
              >
                Jelajahi Enam Struktur Data
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                Struktur data menentukan <strong className="text-[var(--ink)]">berapa tahap</strong>{" "}
                komputer bekerja saat membaca, menambah, menghapus, atau mencari data. Klik struktur
                di bawah untuk melihat animasinya berjalan langsung.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/perbandingan"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--ink)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] sm:text-sm"
              >
                Buka Komparasi
              </Link>
              <Link
                href="/ujian"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--accent)] px-5 text-xs font-bold text-[var(--accent-ink)] hover:opacity-90 sm:text-sm"
              >
                Coba Ujian Game
              </Link>
            </div>
          </div>

          {/* Interactive Spotlight Box */}
          <div className="mt-7 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6">
            {/* Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Pratinjau animasi enam struktur data"
              className="flex flex-wrap gap-1.5 border-b border-[var(--line)] pb-4"
            >
              {ENAM_STRUKTUR.map((item) => {
                const selected = item.id === spotlight.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSpotlightId(item.id)}
                    className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-bold transition-colors sm:text-sm ${
                      selected
                        ? "text-[var(--cobalt-ink)]"
                        : "border border-[var(--line)] bg-[var(--surface-muted)]/60 text-[var(--ink)] hover:border-[var(--cobalt)]"
                    }`}
                  >
                    {selected ? (
                      <motion.span
                        layoutId={`materiSpot-${pillUid}`}
                        className="absolute inset-0 rounded-full bg-[var(--cobalt)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <StructureIcon id={item.id} size={15} />
                      <span>
                        {item.number} {item.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Spotlight Split Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={spotlight.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code rounded-md bg-[var(--cobalt-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
                      {spotlight.category}
                    </span>
                    <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                      {spotlight.number} / 06
                    </span>
                  </div>

                  <h2 className="font-display mt-2 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
                    {spotlight.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {spotlight.whyExists}
                  </p>

                  {spotlightProfile ? (
                    <dl className="mt-4 grid grid-cols-2 gap-2">
                      {[
                        { label: "Add", val: spotlightProfile.add.bigO },
                        { label: "Insert", val: spotlightProfile.insert.bigO },
                        { label: "Delete", val: spotlightProfile.delete.bigO },
                        { label: "Search", val: spotlightProfile.search.bigO },
                      ].map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 px-3 py-2 text-xs"
                        >
                          <dt className="font-semibold text-[var(--ink-muted)]">{metric.label}</dt>
                          <dd className="font-mono-code font-bold text-[var(--cobalt)]">
                            {metric.val}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link
                      href={spotlight.href}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--cobalt)] px-5 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
                    >
                      Penjelasan &amp; 3D {spotlight.name}
                    </Link>
                    <Link
                      href={spotlight.simHref}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-ink)] hover:opacity-90"
                    >
                      <PlayIcon size={13} />
                      <span>Simulasi</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <StructureConceptAnimation structureId={spotlight.id} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Bagian 2: Peta Materi dengan Filter Kategori */}
        <section aria-labelledby="judul-peta-materi">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                Katalog Materi Lengkap
              </p>
              <h2
                id="judul-peta-materi"
                className="font-display mt-1 text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl"
              >
                Pilih Struktur untuk Mulai Belajar
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori struktur data">
              {CATEGORY_FILTERS.map((f) => {
                const active = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(f.id)}
                    className={`font-mono-code inline-flex min-h-[40px] items-center rounded-full border px-3.5 text-xs font-bold transition-colors ${
                      active
                        ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                        : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--cobalt)]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredStructures.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm transition-colors hover:border-[var(--cobalt)]/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--cobalt-soft)] text-[var(--cobalt)]">
                      <StructureIcon id={item.id} size={19} />
                    </span>
                    <span className="font-mono-code rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-2.5 py-1 text-[10px] font-bold text-[var(--ink-muted)]">
                      {item.number} · {item.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-bold text-[var(--ink)]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.shortRule}.
                  </p>

                  <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 px-3.5 py-2.5">
                    <p className="font-mono-code text-[11px] font-semibold text-[var(--cobalt)]">
                      Kenapa dipakai
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink)]">
                      {item.whyTitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--line)] pt-4">
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 text-xs font-bold text-[var(--ink)] hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                  >
                    Penjelasan
                  </Link>
                  <Link
                    href={item.simHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90"
                  >
                    <PlayIcon size={12} />
                    <span>Simulasi</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Bagian 3: Interactive Kapan Pakai Apa? + Glosarium Klik-Langsung */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Panduan Cepat Memilih */}
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-6 lg:col-span-7">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Panduan Cepat
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-[var(--ink)] sm:text-2xl">
              Kasus Seperti Ini, Pakai Struktur Apa?
            </h2>

            <ul className="mt-4 space-y-2.5">
              {QUICK_SCENARIOS.map((sc) => (
                <li key={sc.pick}>
                  <Link
                    href={sc.href}
                    className="group flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/60 px-4 py-3 transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]/35"
                  >
                    <span className="text-xs font-medium leading-snug text-[var(--ink)] sm:text-sm">
                      {sc.need}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5">
                      <span className="font-mono-code rounded-full bg-[var(--cobalt)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--cobalt-ink)]">
                        {sc.pick}
                      </span>
                      <span className="font-mono-code text-[10px] font-semibold text-[var(--ink-muted)]">
                        {sc.tag}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Glosarium Interaktif */}
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-6 lg:col-span-5">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
                Istilah Dasar Interaktif
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-[var(--ink)] sm:text-2xl">
                Klik Istilah untuk Lihat Contoh
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {GLOSSARY_CARDS.map((g) => {
                  const active = g.id === activeTerm.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveTermId(g.id)}
                      className={`font-mono-code inline-flex min-h-[40px] items-center rounded-xl border px-3 text-xs font-bold transition-colors ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--cobalt)]"
                      }`}
                    >
                      {g.term}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTerm.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/70 p-4"
                >
                  <p className="font-mono-code rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-xs font-bold text-[var(--cobalt)]">
                    {activeTerm.snippet}
                  </p>
                  <h3 className="font-display mt-3 text-base font-bold text-[var(--ink)]">
                    {activeTerm.term}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {activeTerm.desc}
                  </p>
                  <Link
                    href={activeTerm.href}
                    className="font-mono-code mt-3 inline-flex text-xs font-bold text-[var(--cobalt)] hover:underline"
                  >
                    Lihat di halaman materi -&gt;
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
