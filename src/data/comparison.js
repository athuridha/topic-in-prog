// Step counts for a worked example with N = 8 data (worst case), plus Big-O notation.
export const CONTOH_N = 8;

export const OPERASI = [
  { id: "akses", label: "Baca / Ubah (Get & Set)", hint: "Akses atau timpa nilai pada posisi tertentu" },
  { id: "cari", label: "Cari nilai (Search)", hint: "Menemukan nilai yang belum diketahui posisinya" },
  { id: "tambah", label: "Tambah / Sisip data", hint: "Memasukkan 1 data baru tanpa menimpa" },
  { id: "hapus", label: "Hapus data", hint: "Membuang 1 data lalu merapikan" },
];

export const PROFIL_TAHAP = {
  array: {
    akses: { steps: 1, bigO: "O(1)", how: "langsung Get / Set a[i]", why: "alamat kotak dihitung langsung (awal + i x ukuran)" },
    cari: { steps: 8, bigO: "O(n)", how: "cek indeks 0 sampai 7", why: "nilai dicek satu per satu karena posisinya belum diketahui" },
    tambah: { steps: 8, bigO: "O(n)", how: "sisip di awal, geser 8 elemen", why: "elemen lain harus digeser ke kanan agar tidak tertimpa" },
    hapus: { steps: 8, bigO: "O(n)", how: "hapus di awal, geser sisa elemen", why: "celah kosong harus ditutup dengan menggeser elemen ke kiri" },
  },
  "linked-list": {
    akses: { steps: 8, bigO: "O(n)", how: "telusur NEXT dari HEAD", why: "node tersebar di memori sehingga pointer harus diikuti satu per satu" },
    cari: { steps: 8, bigO: "O(n)", how: "telusur node 1 sampai 8", why: "tidak ada indeks, pencarian selalu mulai dari HEAD" },
    tambah: { steps: 1, bigO: "O(1)", how: "tambah di awal, ubah HEAD", why: "cukup mengubah 1 pointer tanpa menggeser data lain" },
    hapus: { steps: 1, bigO: "O(1)", how: "hapus node pertama, pindah HEAD", why: "HEAD cukup dipindah ke node berikutnya" },
  },
  stack: {
    akses: { steps: 1, bigO: "O(1)", how: "Peek elemen TOP", why: "hanya elemen TOP yang boleh dilihat langsung" },
    cari: { steps: 8, bigO: "O(n)", how: "Pop satu per satu dari TOP", why: "elemen bawah baru terlihat setelah elemen atas dikeluarkan" },
    tambah: { steps: 1, bigO: "O(1)", how: "Push ke TOP", why: "data baru selalu diletakkan di puncak tumpukan" },
    hapus: { steps: 1, bigO: "O(1)", how: "Pop dari TOP", why: "data yang dibuang selalu yang paling terakhir masuk" },
  },
  queue: {
    akses: { steps: 1, bigO: "O(1)", how: "Peek elemen FRONT", why: "hanya elemen FRONT yang siap dilayani" },
    cari: { steps: 8, bigO: "O(n)", how: "periksa antrean dari FRONT", why: "antrean diperiksa berurutan sesuai giliran" },
    tambah: { steps: 1, bigO: "O(1)", how: "Enqueue di REAR", why: "data baru langsung ditaruh di ujung belakang" },
    hapus: { steps: 1, bigO: "O(1)", how: "Dequeue dari FRONT", why: "data terdepan keluar tanpa menggeser antrean di belakang" },
  },
  tree: {
    akses: { steps: 4, bigO: "O(log n)", how: "turun dari Root ke target", why: "pohon seimbang berisi 8 data hanya memiliki sekitar 4 tingkat" },
    cari: { steps: 4, bigO: "O(log n)", how: "bandingkan kiri/kanan tiap tingkat", why: "setiap perbandingan langsung memangkas setengah cabang" },
    tambah: { steps: 4, bigO: "O(log n)", how: "cari cabang kosong lalu pasang Leaf", why: "jalur dari Root ke Leaf sependek tinggi pohon" },
    hapus: { steps: 4, bigO: "O(log n)", how: "cari node lalu sambung cabang", why: "pencarian node hanya melewati jalur Root ke Leaf" },
  },
  graph: {
    akses: { steps: 8, bigO: "O(V + E)", how: "telusur DFS atau BFS", why: "tidak ada urutan linear, simpul dicapai melewati edge" },
    cari: { steps: 8, bigO: "O(V + E)", how: "kunjungi simpul dengan DFS/BFS", why: "setiap vertex dan edge mungkin perlu dikunjungi sekali" },
    tambah: { steps: 1, bigO: "O(1)", how: "tambah 1 vertex atau edge baru", why: "simpul atau sisi baru langsung didaftarkan tanpa geser data" },
    hapus: { steps: 8, bigO: "O(V + E)", how: "hapus vertex beserta seluruh edge", why: "semua sisi yang menempel pada vertex harus dilepas" },
  },
};
