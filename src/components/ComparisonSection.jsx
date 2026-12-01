"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { StructureIcon } from "@/components/Icons";

const HEAD_TO_HEAD = [
  {
    pair: "Array vs Linked List",
    kesimpulan:
      "Array lebih cepat untuk baca atau ubah posisi [i] (O(1)), Linked List lebih cepat untuk sisip/hapus di awal (O(1)).",
    tahap:
      "Get / Set posisi ke-5 -> Array: 1 tahap O(1) | Linked List: 5 tahap O(n). Cari nilai tanpa indeks -> Keduanya 1..N tahap O(n).",
    why: "Array menghitung alamat memori langsung lewat indeks (awal + i x ukuran), namun sisip/hapus tengah harus menggeser elemen (O(n)). Linked List mengikuti rantai NEXT satu per satu untuk membaca indeks, tetapi cukup memutus 1 pointer di HEAD untuk sisip awal.",
    links: [
      { label: "Uji Array", href: "/array/simulasi" },
      { label: "Uji Linked List", href: "/linked-list/simulasi" },
    ],
  },
  {
    pair: "Stack (LIFO) vs Queue (FIFO)",
    kesimpulan: "Sama-sama 1 tahap saat mengambil ujungnya, berbeda pada siapa yang dilayani duluan.",
    tahap: "Ambil data aktif -> Stack: 1 tahap di TOP | Queue: 1 tahap di FRONT.",
    why: "Stack memakai prinsip terakhir masuk pertama keluar agar riwayat terbaru (seperti Undo atau DFS) bisa dibatalkan instan. Queue melayani antrean pertama di FRONT agar proses berjalan adil sesuai giliran (seperti antrean bank atau BFS).",
    links: [
      { label: "Uji Stack", href: "/stack/simulasi" },
      { label: "Uji Queue", href: "/queue/simulasi" },
    ],
  },
  {
    pair: "Tree (BST / AVL) vs Struktur Linear",
    kesimpulan: "Tree lebih cepat dibanding Array acak atau Linked List saat mencari data terurut.",
    tahap: "Cari di 1.000 data -> Linear: hingga 1.000 tahap | Tree seimbang (AVL): sekitar 10 tahap.",
    why: "Pada Array tak terurut atau Linked List, data diperiksa satu demi satu. Pada Binary Search Tree, tiap cek langsung membuang setengah cabang kiri atau kanan sehingga jumlah tahap turun drastis.",
    links: [
      { label: "Uji Tree", href: "/tree/simulasi" },
      { label: "Uji Linked List", href: "/linked-list/simulasi" },
    ],
  },
  {
    pair: "Tree vs Graph",
    kesimpulan: "Tree lebih rapi untuk aturan bertingkat, Graph lebih lengkap untuk rute yang saling terhubung.",
    tahap: "Telusur seluruh simpul -> Keduanya melewati tiap simpul dan sisi sekali (maksimal V + E tahap).",
    why: "Tree melarang jalur melingkar agar alur dari Root ke Leaf selalu jelas satu jalur (seperti folder). Graph mengizinkan cabang bebas dan loop sehingga peta jalan maupun jaringan pertemanan bisa dimodelkan apa adanya.",
    links: [
      { label: "Uji Tree", href: "/tree/simulasi" },
      { label: "Uji Graph", href: "/graph/simulasi" },
    ],
  },
];

const COMPARISON_ROWS = [
  {
    id: "array",
    name: "Array",
    href: "/array",
    accessSteps: "Get a[i]: 1 tahap O(1) | Search nilai: 1..N tahap O(n)",
    modifySteps: "Set a[i]: 1 tahap O(1) | Sisip/Hapus geser: 1..N tahap O(n)",
    whyPick: "Dipilih saat ukuran data tetap dan program sering membaca atau menimpa indeks [i] secara instan.",
  },
  {
    id: "linked-list",
    name: "Linked List",
    href: "/linked-list",
    accessSteps: "1 sampai N tahap telusur dari HEAD",
    modifySteps: "1 tahap di HEAD (atau 1 hingga N ke posisi target, tanpa geser)",
    whyPick: "Dipilih saat jumlah data sering berubah dan sering menyisip atau menghapus di awal tanpa menggeser isi.",
  },
  {
    id: "stack",
    name: "Stack",
    href: "/stack",
    accessSteps: "1 tahap untuk melihat TOP saja",
    modifySteps: "1 tahap (Push masuk TOP, Pop keluar TOP)",
    whyPick: "Dipilih untuk fitur Undo, tumpukan pemanggilan fungsi, dan pencatatan langkah DFS karena aturan LIFO.",
  },
  {
    id: "queue",
    name: "Queue",
    href: "/queue",
    accessSteps: "1 tahap untuk melihat FRONT saja",
    modifySteps: "1 tahap (Enqueue di REAR, Dequeue di FRONT)",
    whyPick: "Dipilih untuk antrean layanan, printer, dan traversal BFS agar data yang datang duluan selalu keluar duluan.",
  },
  {
    id: "tree",
    name: "Tree",
    href: "/tree",
    accessSteps: "Sekitar setinggi pohon (h tahap di BST/AVL)",
    modifySteps: "Setara tinggi pohon h untuk cari tempat lalu pasang/seimbangkan",
    whyPick: "Dipilih saat data punya tingkatan (Root ke Leaf) atau perlu pencarian cepat lewat pemangkasan cabang.",
  },
  {
    id: "graph",
    name: "Graph",
    href: "/graph",
    accessSteps: "Hingga V + E tahap lewat DFS atau BFS",
    modifySteps: "1 tahap menambah simpul atau menghubungkan edge antar simpul",
    whyPick: "Dipilih saat hubungan antar data bebas dan bercabang silang, seperti peta rute kota dan jaringan sosial.",
  },
];

export function ComparisonSection({ variant = "full" }) {
  const isTeaser = variant === "teaser";
  return (
    <section
      id="perbandingan"
      aria-labelledby="judul-perbandingan"
      className={
        isTeaser
          ? "border-t border-[var(--line)] bg-[var(--bg)] py-12 sm:py-18"
          : "bg-[var(--bg)] pt-4 pb-12 sm:pb-18"
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {isTeaser ? "Perbandingan Seluruh Struktur Data" : "Perbandingan Berpasangan"}
            </p>
            <h2
              id="judul-perbandingan"
              className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl"
            >
              Mana yang Lebih Cepat, Berapa Tahap, dan Mengapa?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
              {isTeaser
                ? "Ringkasan singkat empat pasangan yang paling sering dibandingkan. Detail tahap dan alasannya ada di halaman perbandingan."
                : "Bandingkan jumlah tahap yang dibutuhkan tiap struktur data beserta alasan memakainya, lalu uji langsung pada halaman masing-masing."}
            </p>
          </div>
          {isTeaser ? (
            <Link
              href="/perbandingan"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-full bg-[var(--cobalt)] px-6 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
            >
              Buka Halaman Perbandingan
            </Link>
          ) : null}
        </div>

        {/* Kartu Perbandingan Head-to-Head */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {HEAD_TO_HEAD.map((card, idx) => (
            <motion.article
              key={card.pair}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-5 sm:p-6"
            >
              <div>
                <p className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--cobalt)]">
                  {card.pair}
                </p>

                <dl className="mt-3 space-y-2.5 text-sm">
                  <div>
                    <dt className="font-mono-code text-xs font-bold text-[var(--ink)]">
                      Kesimpulan
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--ink)]">{card.kesimpulan}</dd>
                  </div>

                  <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
                    <dt className="font-mono-code text-xs font-bold text-[var(--accent)]">
                      Berapa Tahap
                    </dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-[var(--ink)]">
                      {card.tahap}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono-code text-xs font-bold text-[var(--cobalt)]">
                      Mengapa (Why)
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[var(--ink-muted)]">{card.why}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {card.links.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--cobalt)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
                  >
                    {lnk.label}
                  </Link>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {!isTeaser ? (
          <div className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6">
            <h3 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
              Ringkasan Tahap &amp; Alasan Memilih (N = Jumlah Data)
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Klik nama struktur pada kolom pertama untuk membuka simulasinya secara langsung.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[var(--line)] text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Struktur
                    </th>
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Tahap Akses / Cari
                    </th>
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Tahap Tambah / Hapus
                    </th>
                    <th scope="col" className="font-mono-code py-3 font-semibold">
                      Mengapa Dipilih (Why)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.id} className="align-top hover:bg-[var(--surface-muted)]/40">
                      <td className="py-3.5 pr-4">
                        <Link
                          href={row.href}
                          className="inline-flex min-h-[44px] items-center gap-2 font-bold text-[var(--cobalt)] hover:underline"
                        >
                          <StructureIcon id={row.id} size={16} />
                          <span>{row.name}</span>
                        </Link>
                      </td>
                      <td className="py-3.5 pr-4 font-medium text-[var(--ink)]">
                        {row.accessSteps}
                      </td>
                      <td className="py-3.5 pr-4 text-[var(--ink)]">{row.modifySteps}</td>
                      <td className="py-3.5 text-[var(--ink-muted)]">{row.whyPick}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
