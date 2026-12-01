export const INTRO_MATERI = {
  headline: "Animasi Interaktif Enam Struktur Data",
  headlineLead: "Animasi Interaktif",
  headlineAccent: "Enam Struktur Data",
  summary:
    "Lihat cara Array, Linked List, Stack, Queue, Tree, dan Graph bekerja lewat animasi otomatis. Setiap struktur punya halaman simulasi sendiri yang bisa dicoba langkah demi langkah.",
  primaryCta: {
    label: "Mulai dari 01 Array",
    href: "/array",
  },
  secondaryCta: {
    label: "Coba Linked List",
    href: "/linked-list",
  },
};

export const ENAM_STRUKTUR = [
  {
    id: "array",
    href: "/array",
    simHref: "/array/simulasi",
    number: "01",
    name: "Array",
    category: "Memori Linear",
    shortRule: "Indeks dimulai dari 0, ukuran tetap, random access",
    tagline: "Koleksi elemen bertipe sama dengan akses indeks langsung",
    summary:
      "Array adalah koleksi elemen bertipe sama yang disimpan berurutan di memori dan diakses lewat indeks mulai dari 0. Ukurannya tetap (fixed), dan pembacaan elemen berlangsung cepat melalui random access langsung ke nomor indeksnya.",
    facts: [
      { label: "Indeks Awal", value: "Dimulai dari 0" },
      { label: "Ukuran", value: "Tetap (Fixed)" },
      { label: "Pola Akses", value: "Random access via indeks" },
    ],
    operations: [
      {
        title: "Insert (Awal, Tengah, Akhir)",
        detail:
          "Menyisipkan elemen pada indeks pilihan dengan menggeser elemen di kanan satu posisi ke kanan.",
      },
      {
        title: "Search / Read by Index",
        detail:
          "Membaca nilai secara langsung (random access) hanya dengan menunjuk indeksnya.",
      },
      {
        title: "Remove by Index",
        detail:
          "Menghapus elemen pada indeks tertentu lalu menggeser elemen setelahnya ke kiri menutup celah.",
      },
    ],
  },
  {
    id: "linked-list",
    href: "/linked-list",
    simHref: "/linked-list/simulasi",
    number: "02",
    name: "Linked List",
    category: "Memori Linear",
    shortRule: "Singly, Doubly (PREV/NEXT), dan Circular",
    tagline: "Tiga jenis rantai node dinamis: 8 -> 15 -> 23 -> 31 -> 47",
    summary:
      "Kumpulan node yang saling terhubung melalui pointer. Pada Singly Linked List setiap node menyimpan DATA dan NEXT satu arah dari HEAD ke NULL. Pada Doubly Linked List setiap node memiliki PREV, DATA, dan NEXT dengan HEAD serta TAIL untuk penelusuran maju dan mundur. Pada Circular Linked List, NEXT node terakhir melingkar kembali ke node pertama tanpa NULL.",
    facts: [
      { label: "Singly", value: "DATA & NEXT, satu arah ke NULL" },
      { label: "Doubly", value: "PREV, DATA, NEXT (HEAD & TAIL)" },
      { label: "Circular", value: "NEXT akhir kembali ke HEAD" },
    ],
    operations: [
      {
        title: "Tambah di Awal, Akhir, atau Posisi",
        detail:
          "Menyambungkan pointer node baru di HEAD, ujung TAIL/akhir, atau indeks tengah pada ketiga jenis.",
      },
      {
        title: "Cari Nilai",
        detail:
          "Menelusuri node satu per satu (maju dari HEAD atau mundur dari TAIL pada Doubly) hingga ketemu atau mencapai batas.",
      },
      {
        title: "Hapus Nilai / Hapus Node Pertama",
        detail:
          "Memperbarui pointer NEXT/PREV agar melewati node target atau memindahkan HEAD saat node pertama dihapus.",
      },
    ],
  },
  {
    id: "stack",
    href: "/stack",
    simHref: "/stack/simulasi",
    number: "03",
    name: "Stack",
    category: "Aturan Akses Terbatas",
    shortRule: "LIFO: terakhir masuk, pertama keluar",
    tagline: "Tumpukan vertikal dengan penanda TOP",
    summary:
      "Stack bekerja dengan konsep LIFO (Last In, First Out): elemen yang paling terakhir masuk ke tumpukan adalah yang paling pertama keluar. Analogi klasiknya adalah tumpukan piring di meja, dan contoh penerapannya adalah fitur undo pada editor.",
    facts: [
      { label: "Prinsip", value: "LIFO (Last In, First Out)" },
      { label: "Analogi", value: "Tumpukan piring" },
      { label: "Penerapan", value: "Fitur undo pada aplikasi" },
    ],
    operations: [
      {
        title: "Push",
        detail: "Menambah elemen baru ke puncak tumpukan (TOP naik).",
      },
      {
        title: "Pop",
        detail: "Mengambil dan mengeluarkan elemen teratas pada posisi TOP.",
      },
      {
        title: "Peek",
        detail: "Mengintip nilai elemen teratas di TOP tanpa menghapusnya.",
      },
    ],
  },
  {
    id: "queue",
    href: "/queue",
    simHref: "/queue/simulasi",
    number: "04",
    name: "Queue",
    category: "Aturan Akses Terbatas",
    shortRule: "FIFO: pertama masuk, pertama keluar",
    tagline: "Antrean horizontal dengan ujung FRONT dan REAR",
    summary:
      "Queue menerapkan konsep FIFO (First In, First Out): elemen pertama yang masuk antrean adalah elemen pertama yang keluar. Penambahan dilakukan di ujung belakang (REAR) dan pengambilan dilakukan di ujung depan (FRONT), seperti sistem antrean bank.",
    facts: [
      { label: "Prinsip", value: "FIFO (First In, First Out)" },
      { label: "Dua Ujung", value: "FRONT (keluar) & REAR (masuk)" },
      { label: "Penerapan", value: "Sistem antrean bank" },
    ],
    operations: [
      {
        title: "Enqueue",
        detail: "Menambah elemen baru ke ujung belakang antrean (REAR).",
      },
      {
        title: "Dequeue",
        detail: "Mengambil elemen terdepan dari ujung FRONT lalu antrean bergeser.",
      },
      {
        title: "Peek",
        detail: "Mengintip elemen di posisi FRONT tanpa menghapusnya.",
      },
    ],
  },
  {
    id: "tree",
    href: "/tree",
    simHref: "/tree/simulasi",
    number: "05",
    name: "Tree",
    category: "Struktur Non-Linear",
    shortRule: "Hierarkis one-to-many dari Root ke Leaf",
    tagline: "Binary Tree, BST, AVL, serta 4 metode traversal",
    summary:
      "Tree memodelkan hubungan hierarkis one-to-many dengan satu simpul teratas bernama root. Selain Binary Tree, terdapat Binary Search Tree (BST: anak kiri lebih kecil, anak kanan lebih besar) dan Balanced Tree (AVL) yang menjaga ketinggian cabang tetap seimbang. Klik simpul mana saja pada simulasi untuk melihat peran dan penjelasannya.",
    terms: [
      { term: "Root", meaning: "Simpul teratas dan titik awal tree." },
      { term: "Parent", meaning: "Simpul yang memiliki simpul cabang di bawahnya." },
      { term: "Child", meaning: "Simpul turunan langsung dari satu parent." },
      { term: "Sibling", meaning: "Simpul-simpul yang memiliki parent yang sama." },
      { term: "Leaf", meaning: "Simpul di ujung cabang yang tidak memiliki anak." },
      { term: "Height", meaning: "Jumlah tingkat kedalaman dari root hingga leaf terjauh." },
      { term: "Subtree", meaning: "Bagian cabang simpul yang membentuk tree tersendiri." },
    ],
    variants: [
      {
        name: "Binary Tree",
        detail: "Setiap parent maksimal memiliki dua child (kiri dan kanan).",
      },
      {
        name: "Binary Search Tree (BST)",
        detail: "Nilai subtree kiri lebih kecil dari parent, subtree kanan lebih besar.",
      },
      {
        name: "Balanced Tree (AVL)",
        detail: "Menjaga selisih height kiri dan kanan tetap seimbang agar pencarian cepat.",
      },
    ],
    examples: "Struktur folder komputer dan silsilah keluarga.",
  },
  {
    id: "graph",
    href: "/graph",
    simHref: "/graph/simulasi",
    number: "06",
    name: "Graph",
    category: "Struktur Non-Linear",
    shortRule: "Vertex dan Edge (undirected, unweighted)",
    tagline: "Directed/Undirected, Weighted/Unweighted, DFS & BFS",
    summary:
      "Graph adalah kumpulan simpul (vertex) yang dihubungkan oleh sisi (edge) untuk memodelkan hubungan non-hierarkis. Sisi dapat bersifat berarah (directed) atau dua arah (undirected), serta berbobot (weighted) atau tanpa bobot (unweighted). Simulasi ini menampilkan graph undirected, unweighted dengan penelusuran DFS (Stack) dan BFS (Queue).",
    facts: [
      { label: "Komponen", value: "Vertex (simpul) dan Edge (sisi)" },
      { label: "Arah Sisi", value: "Directed atau Undirected" },
      { label: "Bobot Sisi", value: "Weighted atau Unweighted" },
    ],
    operations: [
      {
        title: "DFS (Depth-First Search)",
        detail: "Menelusuri satu jalur sedalam mungkin dengan struktur bantu Stack sebelum mundur.",
      },
      {
        title: "BFS (Breadth-First Search)",
        detail: "Menelusuri tetangga terdekat per lapis dengan struktur bantu Queue.",
      },
    ],
    examples: "Peta jalan antarkota dan jaringan pertemanan di media sosial.",
  },
];

export function getStructureById(id) {
  return ENAM_STRUKTUR.find((item) => item.id === id) || null;
}

export function getAdjacentStructures(id) {
  const index = ENAM_STRUKTUR.findIndex((item) => item.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ENAM_STRUKTUR[index - 1] : null,
    next: index < ENAM_STRUKTUR.length - 1 ? ENAM_STRUKTUR[index + 1] : null,
  };
}
