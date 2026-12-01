// Step counts for N = 8 data (worst case) covering Add, Insert, Delete, and Search.
export const CONTOH_N = 8;

export const OPERASI = [
  { id: "add", label: "Add (Tambah Ujung)", hint: "Menambah data baru di ujung standar (akhir / HEAD / TOP / REAR)" },
  { id: "insert", label: "Insert (Sisip Posisi)", hint: "Menyisipkan data baru di posisi tengah atau indeks tertentu" },
  { id: "delete", label: "Delete (Hapus Data)", hint: "Menghapus elemen lalu merapikan celah atau pointer" },
  { id: "search", label: "Search (Cari Nilai)", hint: "Menemukan nilai tertentu di dalam struktur data" },
];

export const PROFIL_TAHAP = {
  array: {
    add: { steps: 1, bigO: "O(1)", how: "tambah di slot akhir kosong", why: "langsung isi indeks terakhir selama kapasitas masih tersedia" },
    insert: { steps: 8, bigO: "O(n)", how: "sisip di awal/tengah, geser elemen", why: "elemen di sebelah kanan harus digeser satu per satu agar tidak tertimpa" },
    delete: { steps: 8, bigO: "O(n)", how: "hapus di awal/tengah, geser kiri", why: "celah kosong harus ditutup dengan menggeser sisa elemen ke kiri" },
    search: { steps: 8, bigO: "O(n)", how: "cek indeks [0..7] (Get indeks = O(1))", why: "jika indeks belum diketahui, nilai diperiksa satu per satu dari depan" },
  },
  "linked-list": {
    add: { steps: 1, bigO: "O(1)", how: "tambah di HEAD / TAIL", why: "cukup buat node baru dan sambungkan 1 pointer tanpa geser memori" },
    insert: { steps: 4, bigO: "O(n)", how: "jalan ke posisi lalu sambung pointer", why: "harus menelusuri pointer NEXT hingga posisi target, lalu ubah pointer O(1)" },
    delete: { steps: 1, bigO: "O(1)", how: "hapus HEAD (hapus nilai tertentu O(n))", why: "menghapus di ujung HEAD cukup memindahkan pointer tanpa menggeser node lain" },
    search: { steps: 8, bigO: "O(n)", how: "telusur node 1 sampai 8 dari HEAD", why: "tidak memiliki indeks langsung sehingga harus mengikuti rantai NEXT satu per satu" },
  },
  stack: {
    add: { steps: 1, bigO: "O(1)", how: "Push ke puncak (TOP)", why: "data baru selalu diletakkan langsung di posisi TOP" },
    insert: { steps: 8, bigO: "O(n)", how: "Pop elemen atas dulu baru sisip", why: "Stack hanya mengizinkan akses lewat TOP, tidak bisa menyisip langsung di tengah" },
    delete: { steps: 1, bigO: "O(1)", how: "Pop dari puncak (TOP)", why: "hanya elemen teratas di TOP yang langsung diambil keluar" },
    search: { steps: 8, bigO: "O(n)", how: "Pop satu per satu dari TOP", why: "elemen di bawah baru terlihat setelah elemen di atasnya dikeluarkan" },
  },
  queue: {
    add: { steps: 1, bigO: "O(1)", how: "Enqueue di belakang (REAR)", why: "data baru langsung ditempatkan di ujung belakang antrean" },
    insert: { steps: 8, bigO: "O(n)", how: "tidak bisa menyelak tengah langsung", why: "aturan FIFO hanya membolehkan masuk dari REAR dan keluar dari FRONT" },
    delete: { steps: 1, bigO: "O(1)", how: "Dequeue dari depan (FRONT)", why: "elemen terdepan langsung keluar tanpa menggeser antrean secara fisik" },
    search: { steps: 8, bigO: "O(n)", how: "periksa antrean dari FRONT ke REAR", why: "antrean harus diperiksa satu demi satu sesuai urutan giliran" },
  },
  tree: {
    add: { steps: 4, bigO: "O(log n)", how: "turun BST/AVL lalu pasang Leaf", why: "pohon seimbang berisi 8 data hanya memiliki sekitar 4 tingkat dari Root" },
    insert: { steps: 4, bigO: "O(log n)", how: "cari cabang sesuai aturan lalu sisip", why: "setiap perbandingan kiri/kanan memangkas setengah cabang yang perlu dicek" },
    delete: { steps: 4, bigO: "O(log n)", how: "cari node target lalu sambung cabang", why: "jalur dari Root ke node target hanya sepanjang tinggi pohon" },
    search: { steps: 4, bigO: "O(log n)", how: "bandingkan kiri atau kanan di tiap level", why: "pencarian pada BST/AVL memangkas separuh ruang pencarian di setiap langkah" },
  },
  graph: {
    add: { steps: 1, bigO: "O(1)", how: "tambah vertex atau edge baru", why: "simpul atau sisi baru langsung didaftarkan tanpa menggeser simpul lain" },
    insert: { steps: 1, bigO: "O(1)", how: "hubungkan edge antar 2 vertex", why: "cukup menambahkan koneksi pada daftar ketetanggaan kedua simpul" },
    delete: { steps: 8, bigO: "O(V + E)", how: "hapus vertex beserta seluruh edge", why: "seluruh sisi yang menempel pada simpul yang dihapus harus dilepas" },
    search: { steps: 8, bigO: "O(V + E)", how: "telusur lewat DFS atau BFS", why: "karena tidak berurutan linear, penelusuran perlu menandai simpul agar tidak berputar" },
  },
};
