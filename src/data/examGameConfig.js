// Data-driven configuration for Arena Struktur Data (Mode Ujian Game).
// Tuning values are isolated here following gameplay-code standards.

export const GAME_MODES = {
  adventure: {
    id: "adventure",
    name: "Mode Petualangan",
    desc: "10 soal terukur, 3 nyawa, waktu santai 25 detik per soal.",
    questionCount: 10,
    maxLives: 3,
    secondsPerQuestion: 25,
    basePoints: 100,
    timeBonusPerSec: 4,
    scoreMultiplier: 1,
  },
  bossRush: {
    id: "bossRush",
    name: "Mode Boss Rush",
    desc: "12 soal cepat, 3 nyawa, waktu 15 detik, bonus skor x1.5.",
    questionCount: 12,
    maxLives: 3,
    secondsPerQuestion: 15,
    basePoints: 120,
    timeBonusPerSec: 6,
    scoreMultiplier: 1.5,
  },
};

export const TOPIC_FILTERS = [
  { id: "all", label: "Semua Materi (Campuran)" },
  { id: "linear", label: "Array & Linked List" },
  { id: "restricted", label: "Stack & Queue" },
  { id: "nonlinear", label: "Tree & Graph" },
  { id: "komparasi", label: "Komparasi & WHY" },
];

export const COMBO_TIERS = [
  { minStreak: 5, multiplier: 2.0, title: "UNSTOPPABLE x2.0" },
  { minStreak: 3, multiplier: 1.5, title: "ON FIRE x1.5" },
  { minStreak: 2, multiplier: 1.25, title: "COMBO x1.25" },
  { minStreak: 0, multiplier: 1.0, title: "" },
];

export const GRADE_BANDS = [
  { minPct: 90, rank: "S", label: "Master Struktur Data" },
  { minPct: 75, rank: "A", label: "Arsitek Memori Andal" },
  { minPct: 60, rank: "B", label: "Penjelajah Tangguh" },
  { minPct: 0, rank: "C", label: "Perlu Latihan Lagi" },
];

export const BOSS_STAGES = [
  { name: "Golem Indeks Array", topic: "Array" },
  { name: "Naga Rantai Pointer", topic: "Linked List" },
  { name: "Penjaga Menara LIFO", topic: "Stack" },
  { name: "Gerbang Antrean FIFO", topic: "Queue" },
  { name: "Raja Akar Biner", topic: "Tree" },
  { name: "Jaringan Labirin Graph", topic: "Graph" },
];

export const QUESTION_BANK = [
  {
    id: "q-arr-set",
    topic: "Array",
    group: "linear",
    visual: "a = [14, 29, 8, 41, 63]  ->  Set a[2] = 55",
    prompt: "Berapa tahap yang dibutuhkan Array untuk mengubah a[2] menjadi 55?",
    options: [
      "1 tahap (O(1)) karena alamat indeks dihitung langsung",
      "3 tahap (O(n)) karena harus melewati indeks 0 dan 1",
      "5 tahap (O(n)) karena semua elemen harus digeser",
      "2 tahap karena harus membuat node baru",
    ],
    correctIndex: 0,
    explanation:
      "Operasi Set a[i] dan Get a[i] pada Array selalu O(1) karena alamat kotak dihitung langsung lewat rumus alamat awal + i x ukuran.",
  },
  {
    id: "q-arr-why",
    topic: "Array",
    group: "komparasi",
    visual: "100 nilai siswa -> 1 nama variabel: nilai[0..99]",
    prompt: "WHY: Mengapa struktur data Array diciptakan dalam pemrograman?",
    options: [
      "Agar data bisa bercabang bebas membentuk siklus",
      "Untuk menyimpan banyak data sejenis dalam satu nama dengan akses indeks instan",
      "Agar jumlah memori selalu tumbuh dinamis tanpa batas ukuran",
      "Supaya elemen terakhir masuk selalu paling pertama keluar",
    ],
    correctIndex: 1,
    explanation:
      "Array menghilangkan kebutuhan membuat puluhan variabel terpisah dan memungkinkan akses acak instan lewat indeks mulai dari 0.",
  },
  {
    id: "q-arr-insert",
    topic: "Array",
    group: "linear",
    visual: "Loker [0..4] -> Sisip Payung di [1]",
    prompt: "Mengapa menyisipkan elemen baru (Insert) di awal atau tengah Array termasuk O(n)?",
    options: [
      "Karena indeks Array dimulai dari angka 1",
      "Karena Array harus mencari pointer HEAD dulu",
      "Karena elemen di sebelah kanan harus digeser satu per satu agar tidak tertimpa",
      "Karena Array tidak boleh menyimpan angka duplikat",
    ],
    correctIndex: 2,
    explanation:
      "Elemen Array tersusun berdempetan (contiguous). Menyisipkan tanpa menimpa berarti menggeser seluruh elemen setelah posisi target ke kanan.",
  },
  {
    id: "q-ll-why",
    topic: "Linked List",
    group: "komparasi",
    visual: "HEAD -> [8|NEXT] -> [15|NEXT] -> [23|NEXT] -> NULL",
    prompt: "WHY: Masalah apa pada Array yang dipecahkan oleh Linked List?",
    options: [
      "Kebutuhan akses acak O(1) memakai indeks langsung",
      "Ukuran tetap dan beban geser elemen saat tambah/hapus di awal atau tengah",
      "Menjaga urutan antrean FIFO pada kasir minimarket",
      "Memangkas setengah cabang pencarian pada data terurut",
    ],
    correctIndex: 1,
    explanation:
      "Linked List menggunakan node + pointer sehingga ukurannya dinamis dan menyisip/menghapus node cukup mengubah tautan pointer tanpa menggeser blok memori.",
  },
  {
    id: "q-ll-circular",
    topic: "Linked List",
    group: "linear",
    visual: "Circular Linked List: 8 -> 15 -> 23 -> (kembali ke 8)",
    prompt: "Apa ciri utama Circular Linked List dibanding Singly Linked List biasa?",
    options: [
      "Setiap node wajib memiliki pointer PREV dan NEXT",
      "Pointer NEXT node terakhir menunjuk kembali ke HEAD sehingga tidak berakhir di NULL",
      "Ukurannya bersifat tetap seperti Array",
      "Hanya bisa diakses dari elemen paling atas (TOP)",
    ],
    correctIndex: 1,
    explanation:
      "Pada Circular Linked List tidak ada penanda NULL di ujung node terakhir karena NEXT-nya melingkar kembali ke node pertama (HEAD).",
  },
  {
    id: "q-ll-doubly",
    topic: "Linked List",
    group: "linear",
    visual: "NULL <- [PREV | 15 | NEXT] <-> [PREV | 23 | NEXT] -> NULL",
    prompt: "Keunggulan utama Doubly Linked List dibanding Singly Linked List adalah...",
    options: [
      "Bisa mengakses indeks tengah dalam O(1)",
      "Dapat menelusuri maju dari HEAD maupun mundur dari TAIL berkat pointer PREV",
      "Memakai lebih sedikit memori daripada Array",
      "Tidak membutuhkan penunjuk HEAD sama sekali",
    ],
    correctIndex: 1,
    explanation:
      "Pointer PREV pada setiap node Doubly Linked List memungkinkan traversal dua arah (maju dari HEAD dan mundur dari TAIL).",
  },
  {
    id: "q-stack-trace",
    topic: "Stack",
    group: "restricted",
    visual: "Stack awal: [10, 20, 30 (TOP)] -> Pop() -> Push(45)",
    prompt: "Setelah menjalankan Pop() satu kali lalu Push(45), elemen apa yang kini berada di TOP?",
    options: ["10", "20", "30", "45"],
    correctIndex: 3,
    explanation:
      "Pop() mengeluarkan 30 (TOP menjadi 20), lalu Push(45) menaruh 45 di puncak tumpukan sehingga TOP kini 45.",
  },
  {
    id: "q-stack-why",
    topic: "Stack",
    group: "restricted",
    visual: "Prinsip LIFO: Last In, First Out",
    prompt: "Kasus nyata mana yang paling tepat menggunakan struktur data Stack?",
    options: [
      "Antrean pembayaran di kasir minimarket",
      "Fitur Undo di editor teks dan riwayat tombol Back pada browser",
      "Peta rute terpendek antarkota",
      "Daftar piksel warna pada gambar 2D",
    ],
    correctIndex: 1,
    explanation:
      "Fitur Undo dan Back browser menuntut aksi yang paling terakhir dilakukan harus dibatalkan atau dikunjungi kembali lebih dulu (LIFO).",
  },
  {
    id: "q-queue-trace",
    topic: "Queue",
    group: "restricted",
    visual: "Queue: FRONT [Budi, Siti, Andi] REAR -> Dequeue() -> Enqueue(Rina)",
    prompt: "Setelah Dequeue() sekali dan Enqueue(Rina), siapa yang berada di posisi FRONT dan REAR?",
    options: [
      "FRONT: Budi, REAR: Rina",
      "FRONT: Siti, REAR: Rina",
      "FRONT: Rina, REAR: Siti",
      "FRONT: Andi, REAR: Rina",
    ],
    correctIndex: 1,
    explanation:
      "Dequeue() melayani Budi dari FRONT sehingga Siti maju ke FRONT, sedangkan Enqueue(Rina) menempatkan Rina di belakang (REAR).",
  },
  {
    id: "q-queue-why",
    topic: "Queue",
    group: "komparasi",
    visual: "REAR (Masuk) ------> FRONT (Keluar)",
    prompt: "WHY: Mengapa sistem antrean printer atau bank memakai Queue, bukan Stack?",
    options: [
      "Karena Queue memiliki akses acak lewat indeks",
      "Karena Queue menjamin urutan adil FIFO: yang datang lebih awal dilayani duluan",
      "Karena Queue tidak bisa mengalami kondisi kosong",
      "Karena Queue membentuk struktur hierarki bercabang",
    ],
    correctIndex: 1,
    explanation:
      "Dengan aturan FIFO pada dua ujung (REAR dan FRONT), antrean paling awal selalu diproses terlebih dahulu dalam O(1).",
  },
  {
    id: "q-tree-bst",
    topic: "Tree",
    group: "nonlinear",
    visual: "BST Root = 50, Kiri = 30 (20, 40), Kanan = 70 (60, 80)",
    prompt: "Saat mencari nilai 60 pada Binary Search Tree tersebut, urutan simpul yang dicek adalah...",
    options: [
      "20 -> 30 -> 40 -> 50 -> 60",
      "50 -> 30 -> 70 -> 60",
      "50 -> 70 -> 60",
      "50 -> 70 -> 80 -> 60",
    ],
    correctIndex: 2,
    explanation:
      "Dari Root 50: 60 > 50 (turun ke kanan 70); dari 70: 60 < 70 (turun ke kiri 60). Cukup 3 tahap karena seluruh subtree kiri dilewati.",
  },
  {
    id: "q-tree-terms",
    topic: "Tree",
    group: "nonlinear",
    visual: "Laptop/ -> Foto/ -> Wisuda.jpg (tanpa subfolder)",
    prompt: "Dalam istilah struktur data Tree, file ujung yang tidak punya cabang anak disebut...",
    options: ["Root", "Parent", "Sibling", "Leaf"],
    correctIndex: 3,
    explanation:
      "Leaf (daun) adalah simpul di ujung paling bawah cabang yang tidak memiliki child.",
  },
  {
    id: "q-tree-why",
    topic: "Tree",
    group: "komparasi",
    visual: "1.000.000 data terurut: Linear (1.000.000 tahap) vs Tree BST/AVL (~20 tahap)",
    prompt: "WHY: Kenapa sih pakai Tree dibanding daftar lurus (Array/Linked List) untuk data bertingkat dan pencarian besar?",
    options: [
      "Karena Tree tidak butuh memori sama sekali",
      "Karena Tree menata hubungan induk-anak secara alami dan memangkas separuh cabang pencarian di tiap langkah (O(log n))",
      "Karena Tree hanya boleh diambil dari posisi paling atas (TOP)",
      "Karena Tree melarang adanya simpul Root",
    ],
    correctIndex: 1,
    explanation:
      "Tree sangat cocok untuk hierarki (folder, menu, DOM) dan pada BST/AVL pencarian hanya perlu O(log n) langkah.",
  },
  {
    id: "q-graph-why",
    topic: "Graph",
    group: "nonlinear",
    visual: "Rumah -- Pasar -- Stasiun -- Kampus -- Mall -- Sekolah",
    prompt: "WHY: Mengapa peta jalan kota dimodelkan memakai Graph dan bukan Tree?",
    options: [
      "Karena Tree tidak boleh memiliki lebih dari 2 node",
      "Karena peta jalan memiliki rute bercabang silang dan siklus (cycle) yang dilarang pada Tree",
      "Karena Graph hanya bekerja dengan prinsip LIFO",
      "Karena Graph tidak memiliki vertex",
    ],
    correctIndex: 1,
    explanation:
      "Tree bersifat hierarkis satu arah tanpa siklus, sedangkan Graph mengizinkan koneksi banyak-ke-banyak serta jalur melingkar antar vertex.",
  },
  {
    id: "q-graph-bfs",
    topic: "Graph",
    group: "nonlinear",
    visual: "BFS = Breadth-First Search | DFS = Depth-First Search",
    prompt: "Struktur data bantu apa yang dipakai algoritma BFS dan DFS pada Graph?",
    options: [
      "BFS memakai Stack, DFS memakai Queue",
      "BFS memakai Queue, DFS memakai Stack",
      "Keduanya wajib memakai Circular Linked List",
      "Keduanya hanya memakai Array statis",
    ],
    correctIndex: 1,
    explanation:
      "BFS memakai Queue (FIFO) untuk menelusuri tetangga per lapis, sedangkan DFS memakai Stack (LIFO) untuk menyelam sedalam satu cabang.",
  },
  {
    id: "q-cmp-search",
    topic: "Komparasi",
    group: "komparasi",
    visual: "N = 1.000 data terurut -> Search nilai target",
    prompt: "Manakah perbandingan kompleksitas Search yang paling cepat untuk data terurut skala besar?",
    options: [
      "Balanced Tree (AVL/BST): O(log n), sekitar 10 tahap",
      "Linked List dari HEAD: O(n), hingga 1.000 tahap",
      "Stack (Pop satu per satu): O(n), hingga 1.000 tahap",
      "Queue (Dequeue satu per satu): O(n), hingga 1.000 tahap",
    ],
    correctIndex: 0,
    explanation:
      "Pada Tree seimbang (AVL/BST), setiap perbandingan membuang separuh kandidat sehingga 1.000 data hanya butuh sekitar log2(1000) ~ 10 tahap.",
  },
  {
    id: "q-cmp-delete",
    topic: "Komparasi",
    group: "komparasi",
    visual: "Delete elemen paling depan (awal)",
    prompt: "Struktur mana yang mampu menghapus elemen paling depan dalam 1 tahap O(1) tanpa menggeser isi?",
    options: [
      "Array (karena indeks dimulai dari 0)",
      "Linked List (ubah HEAD) dan Queue (Dequeue FRONT)",
      "Hanya Array karena memorinya bersebelahan",
      "Tidak ada struktur yang bisa O(1)",
    ],
    correctIndex: 1,
    explanation:
      "Menghapus elemen awal pada Linked List cukup memindahkan pointer HEAD (O(1)), dan pada Queue cukup memajukan FRONT (O(1)), sedangkan Array harus menggeser semua elemen ke kiri (O(n)).",
  },
];
