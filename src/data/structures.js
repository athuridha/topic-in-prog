export const INTRO_MATERI = {
  kicker: "Pertemuan 10 / Praktik Visualisasi Materi Pertemuan 9",
  headline: "Animasi Interaktif Struktur Data",
  summary:
    "Struktur data adalah cara menyusun dan menyimpan data di memori agar dapat diakses dan diolah secara efisien. Halaman ini disusun sebagai hasil praktik Pertemuan 10 dari materi Pertemuan 9, memuat penjelasan enam struktur data utama beserta simulasi Singly Linked List yang dapat dijalankan langkah demi langkah.",
  primaryCta: {
    label: "Jalankan Simulasi Linked List",
    href: "#simulasi",
  },
  secondaryCta: {
    label: "Pelajari Enam Struktur Data",
    href: "#materi",
  },
};

export const ENAM_STRUKTUR = [
  {
    id: "array",
    anchorId: "struktur-array",
    number: "01",
    name: "Array",
    category: "Memori Linear",
    shortRule: "Indeks dimulai dari 0, ukuran tetap",
    tagline: "Elemen berurutan dengan akses indeks langsung",
    summary:
      "Kumpulan elemen bertipe sama yang disimpan berurutan dan diakses berdasarkan indeks (dimulai dari 0). Ukurannya tetap, akses elemen cepat karena langsung ke indeksnya.",
    facts: [
      { label: "Indeks Awal", value: "Dimulai dari 0" },
      { label: "Ukuran", value: "Tetap" },
      { label: "Akses Elemen", value: "Langsung ke indeks" },
    ],
  },
  {
    id: "linked-list",
    anchorId: "struktur-linked-list",
    number: "02",
    name: "Linked List",
    category: "Memori Linear",
    shortRule: "HEAD menuju node, NEXT berakhir di NULL",
    tagline: "Rantai node satu arah berisi DATA dan pointer NEXT",
    summary:
      "Kumpulan node yang saling terhubung. Setiap node menyimpan data dan referensi (pointer) NEXT ke node berikutnya. Node pertama ditunjuk oleh HEAD, dan NEXT pada node terakhir bernilai NULL. Pada singly linked list, penelusuran hanya bisa satu arah dari HEAD.",
    operations: [
      {
        title: "Menyisipkan node (di akhir)",
        detail: "Telusuri dari HEAD sampai node terakhir, lalu arahkan NEXT-nya ke node baru.",
      },
      {
        title: "Mencari nilai",
        detail: "Telusuri node satu per satu dan bandingkan nilainya sampai ketemu atau sampai NULL.",
      },
      {
        title: "Menghapus node",
        detail:
          "Arahkan NEXT node sebelumnya ke node setelah node yang dihapus; jika yang dihapus node pertama, HEAD pindah ke node berikutnya.",
      },
    ],
  },
  {
    id: "stack",
    anchorId: "struktur-stack",
    number: "03",
    name: "Stack",
    category: "Aturan Akses Terbatas",
    shortRule: "LIFO: terakhir masuk, pertama keluar",
    tagline: "Tumpukan dengan operasi Push dan Pop",
    summary:
      "Struktur data LIFO (Last In, First Out): elemen terakhir yang masuk adalah yang pertama keluar.",
    operations: [
      {
        title: "Push",
        detail: "Menambah elemen ke atas tumpukan.",
      },
      {
        title: "Pop",
        detail: "Mengambil elemen teratas dari tumpukan.",
      },
    ],
    examples: "Tumpukan piring dan fitur undo.",
  },
  {
    id: "queue",
    anchorId: "struktur-queue",
    number: "04",
    name: "Queue",
    category: "Aturan Akses Terbatas",
    shortRule: "FIFO: pertama masuk, pertama keluar",
    tagline: "Antrean dengan operasi Enqueue dan Dequeue",
    summary:
      "Struktur data FIFO (First In, First Out): elemen pertama yang masuk adalah yang pertama keluar.",
    operations: [
      {
        title: "Enqueue",
        detail: "Menambah elemen ke belakang antrean.",
      },
      {
        title: "Dequeue",
        detail: "Mengambil elemen terdepan dari antrean.",
      },
    ],
    examples: "Antrean kasir dan antrean cetak dokumen.",
  },
  {
    id: "tree",
    anchorId: "struktur-tree",
    number: "05",
    name: "Tree",
    category: "Struktur Non-Linear",
    shortRule: "Hierarkis bercabang dari Root ke Leaf",
    tagline: "Susunan simpul bertingkat dan bercabang",
    summary:
      "Struktur data hierarkis bercabang yang menyusun simpul dari akar paling atas hingga simpul daun di ujung cabang.",
    terms: [
      { term: "Root", meaning: "Simpul teratas pada tree." },
      { term: "Parent", meaning: "Simpul yang memiliki simpul turunan." },
      { term: "Child", meaning: "Simpul yang berada langsung di bawah parent." },
      { term: "Leaf", meaning: "Simpul tanpa anak." },
      { term: "Subtree", meaning: "Bagian cabang yang membentuk tree tersendiri." },
    ],
    examples: "Struktur folder dan silsilah keluarga.",
  },
  {
    id: "graph",
    anchorId: "struktur-graph",
    number: "06",
    name: "Graph",
    category: "Struktur Non-Linear",
    shortRule: "Vertex dan Edge non-hierarkis",
    tagline: "Jaringan simpul dan sisi tanpa tingkatan baku",
    summary:
      "Kumpulan simpul (vertex) yang dihubungkan oleh sisi (edge), untuk memodelkan hubungan antarsimpul yang tidak hierarkis.",
    facts: [
      { label: "Vertex", value: "Simpul yang menyimpan titik atau entitas" },
      { label: "Edge", value: "Sisi yang menghubungkan dua simpul" },
      { label: "Hubungan", value: "Tidak hierarkis" },
    ],
    examples: "Peta jalan dan jaringan pertemanan di media sosial.",
  },
];
