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
    add: "O(1) di akhir (jika ada slot)",
    insert: "O(n) geser kanan",
    del: "O(n) geser kiri",
    search: "O(n) nilai / O(1) indeks",
    whyPick: "Menyimpan banyak data sejenis dengan akses indeks [i] instan.",
  },
  {
    id: "linked-list",
    name: "Linked List",
    href: "/linked-list",
    add: "O(1) di HEAD / TAIL",
    insert: "O(n) cari posisi, ubah pointer O(1)",
    del: "O(1) di HEAD / O(n) cari nilai",
    search: "O(n) telusur dari HEAD",
    whyPick: "Ukuran dinamis dan tambah/hapus awal tanpa menggeser blok memori.",
  },
  {
    id: "stack",
    name: "Stack",
    href: "/stack",
    add: "O(1) Push di TOP",
    insert: "O(n) harus Pop dulu",
    del: "O(1) Pop dari TOP",
    search: "O(n) Pop satu per satu",
    whyPick: "Menjamin aksi paling baru diproses duluan (LIFO, Undo, Call Stack).",
  },
  {
    id: "queue",
    name: "Queue",
    href: "/queue",
    add: "O(1) Enqueue di REAR",
    insert: "O(n) tidak boleh menyelak",
    del: "O(1) Dequeue dari FRONT",
    search: "O(n) cek dari FRONT",
    whyPick: "Menjaga keadilan urutan pelayanan pertama datang pertama keluar (FIFO).",
  },
  {
    id: "tree",
    name: "Tree",
    href: "/tree",
    add: "O(log n) pada BST/AVL",
    insert: "O(log n) cari cabang lalu pasang",
    del: "O(log n) hapus & sambung cabang",
    search: "O(log n) pangkas setengah cabang",
    whyPick: "Mewakili hierarki bertingkat dan mempercepat pencarian data terurut.",
  },
  {
    id: "graph",
    name: "Graph",
    href: "/graph",
    add: "O(1) tambah vertex/edge",
    insert: "O(1) sambungkan edge baru",
    del: "O(V + E) lepas vertex & edge",
    search: "O(V + E) lewat DFS / BFS",
    whyPick: "Memodelkan jaringan bebas bercabang silang seperti peta rute kota.",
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
              Tabel Komparasi Lengkap: Add, Insert, Delete, Search &amp; Why
            </h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Klik nama struktur pada kolom pertama untuk membuka halaman penjelasan dan simulasinya.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-[var(--line)] text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Struktur
                    </th>
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Add
                    </th>
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Insert
                    </th>
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Delete
                    </th>
                    <th scope="col" className="font-mono-code py-3 pr-4 font-semibold">
                      Search
                    </th>
                    <th scope="col" className="font-mono-code py-3 font-semibold">
                      Why (Kenapa Harus Ada)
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
                      <td className="font-mono-code py-3.5 pr-4 text-xs font-medium text-[var(--ink)]">
                        {row.add}
                      </td>
                      <td className="font-mono-code py-3.5 pr-4 text-xs text-[var(--ink)]">
                        {row.insert}
                      </td>
                      <td className="font-mono-code py-3.5 pr-4 text-xs text-[var(--ink)]">
                        {row.del}
                      </td>
                      <td className="font-mono-code py-3.5 pr-4 text-xs font-medium text-[var(--ink)]">
                        {row.search}
                      </td>
                      <td className="py-3.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                        {row.whyPick}
                      </td>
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
