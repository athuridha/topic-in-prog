// Step counts for a worked example with N = 8 data, worst case, kept simple for learning.
export const CONTOH_N = 8;

export const OPERASI = [
  { id: "akses", label: "Baca 1 data", hint: "Mengambil data di posisi tertentu" },
  { id: "cari", label: "Cari nilai", hint: "Menemukan nilai yang belum diketahui posisinya" },
  { id: "tambah", label: "Tambah data", hint: "Memasukkan 1 data baru" },
  { id: "hapus", label: "Hapus data", hint: "Membuang 1 data" },
];

export const PROFIL_TAHAP = {
  array: {
    akses: { steps: 1, how: "langsung ke indeks [i]", why: "alamat setiap kotak bisa dihitung dari indeksnya" },
    cari: { steps: 8, how: "cek indeks 0 sampai 7", why: "nilai dicek satu per satu dari depan" },
    tambah: { steps: 8, how: "sisip di awal, geser 8 elemen", why: "elemen lain harus digeser agar ada tempat kosong" },
    hapus: { steps: 8, how: "hapus di awal, geser sisa elemen", why: "celah kosong harus ditutup dengan menggeser elemen" },
  },
  "linked-list": {
    akses: { steps: 8, how: "telusur NEXT dari HEAD", why: "node tersebar di memori, jadi harus diikuti satu per satu" },
    cari: { steps: 8, how: "telusur node 1 sampai 8", why: "tidak ada indeks, penelusuran selalu mulai dari HEAD" },
    tambah: { steps: 1, how: "tambah di awal, ubah HEAD", why: "cukup mengubah 1 pointer tanpa menggeser data" },
    hapus: { steps: 1, how: "hapus node pertama, pindah HEAD", why: "HEAD cukup dipindah ke node berikutnya" },
  },
  stack: {
    akses: { steps: 1, how: "Peek elemen TOP", why: "hanya elemen TOP yang boleh dilihat langsung" },
    cari: { steps: 8, how: "Pop satu per satu", why: "elemen bawah baru terlihat setelah elemen atas diambil" },
    tambah: { steps: 1, how: "Push ke TOP", why: "data baru selalu diletakkan di atas tumpukan" },
    hapus: { steps: 1, how: "Pop dari TOP", why: "data yang dibuang selalu yang paling atas" },
  },
  queue: {
    akses: { steps: 1, how: "Peek elemen FRONT", why: "hanya elemen FRONT yang siap dilayani" },
    cari: { steps: 8, how: "periksa antrean dari FRONT", why: "antrean diperiksa urut sesuai giliran" },
    tambah: { steps: 1, how: "Enqueue di REAR", why: "data baru langsung ditaruh di ujung belakang" },
    hapus: { steps: 1, how: "Dequeue dari FRONT", why: "data terdepan langsung keluar tanpa menggeser yang lain" },
  },
  tree: {
    akses: { steps: 4, how: "turun dari Root ke posisi target", why: "pohon seimbang berisi 8 data hanya punya 4 tingkat" },
    cari: { steps: 4, how: "bandingkan kiri atau kanan di tiap tingkat", why: "setiap perbandingan membuang setengah cabang" },
    tambah: { steps: 4, how: "cari tempat kosong lalu pasang Leaf", why: "jalur dari Root ke Leaf hanya sepanjang tinggi pohon" },
    hapus: { steps: 4, how: "cari node lalu sambung ulang cabang", why: "node dicari lewat jalur Root ke Leaf yang pendek" },
  },
  graph: {
    akses: { steps: 8, how: "telusur DFS atau BFS", why: "tidak ada urutan tetap, vertex dicapai lewat edge" },
    cari: { steps: 8, how: "kunjungi vertex dengan DFS atau BFS", why: "setiap vertex mungkin perlu dikunjungi sekali" },
    tambah: { steps: 1, how: "tambah 1 vertex baru", why: "vertex baru cukup didaftarkan, edge bisa menyusul" },
    hapus: { steps: 8, how: "hapus vertex beserta edge-nya", why: "semua edge yang terhubung juga harus dilepas" },
  },
};
