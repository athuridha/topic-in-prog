"use client";

import { useEffect, useState } from "react";
import { EyeIcon, PlayIcon, PlusIcon, ResetIcon, SearchIcon, TrashIcon } from "@/components/Icons";
import { RealLife3DCanvas } from "@/components/three/RealLife3DCanvas";
import { buildArray3D } from "@/components/three/buildArray3D";
import { buildLinkedList3D } from "@/components/three/buildLinkedList3D";
import { buildStack3D } from "@/components/three/buildStack3D";
import { buildQueue3D } from "@/components/three/buildQueue3D";
import { buildTree3D } from "@/components/three/buildTree3D";
import { buildGraph3D } from "@/components/three/buildGraph3D";

function RealLifeHeader({ title, context, story }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
      <div>
        <p className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
          Simulasi 3D Kehidupan Sehari-hari
        </p>
        <h3 className="font-display mt-1 text-xl font-bold text-[var(--ink)] sm:text-2xl">
          {title}
        </h3>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">{story}</p>
      </div>
      <span className="font-mono-code rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[var(--cobalt)]">
        {context}
      </span>
    </div>
  );
}

function StatusStrip({ text }) {
  return (
    <div
      aria-live="polite"
      className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] px-4 py-3 text-sm font-medium text-[var(--ink)]"
    >
      {text}
    </div>
  );
}

// 1. Array: 3D Rak Loker Nomor [0]..[4] lengkap dengan Set, Get, Search, Sisip, & Acak
function ArrayRealLife() {
  const INITIAL = ["Kunci", "Helm", "Tas", "Jaket", "Sepatu"];
  const ITEM_OPTIONS = ["Payung", "Topi", "Botol", "Kunci", "Helm", "Tas", "Jaket", "Sepatu"];
  const [lockers, setLockers] = useState(INITIAL);
  const [activeIdx, setActiveIdx] = useState(3);
  const [foundIdx, setFoundIdx] = useState(null);
  const [selectedItem, setSelectedItem] = useState("Payung");
  const [searching, setSearching] = useState(false);
  const [scanIdx, setScanIdx] = useState(-1);
  const [status, setStatus] = useState(
    "Klik pintu loker 3D untuk memilih indeks & barang, lalu coba Set (ganti), Get (buka), Search (cari), atau Sisip (geser)."
  );

  useEffect(() => {
    if (!searching) return undefined;
    if (scanIdx < 0 || scanIdx >= lockers.length) {
      setSearching(false);
      setFoundIdx(null);
      setStatus(`Barang "${selectedItem}" tidak ada di loker [0..4] setelah dicek satu per satu (O(n)).`);
      return undefined;
    }

    const currentItem = lockers[scanIdx];
    if (currentItem === selectedItem) {
      const hitTimer = window.setTimeout(() => {
        setSearching(false);
        setFoundIdx(scanIdx);
        setActiveIdx(scanIdx);
        setStatus(
          `Search O(n) selesai! "${selectedItem}" ditemukan di Loker [${scanIdx}] setelah memeriksa ${scanIdx + 1} loker.`
        );
      }, 650);
      return () => window.clearTimeout(hitTimer);
    }

    const timer = window.setTimeout(() => {
      const next = scanIdx + 1;
      setScanIdx(next);
      if (next < lockers.length) {
        setActiveIdx(next);
        setStatus(`Search cek Loker [${next}] (${lockers[next]} != ${selectedItem})...`);
      }
    }, 700);
    return () => window.clearTimeout(timer);
  }, [searching, scanIdx, lockers, selectedItem]);

  const stopSearch = () => {
    setSearching(false);
    setScanIdx(-1);
    setFoundIdx(null);
  };

  const selectSlot = (idx) => {
    stopSearch();
    setActiveIdx(idx);
    if (lockers[idx]) {
      setSelectedItem(lockers[idx]);
    }
    setStatus(
      `Get 1 tahap O(1): Loker [${idx}] terbuka, berisi "${lockers[idx]}". Indeks [${idx}] dan barang "${lockers[idx]}" ikut terpilih.`
    );
  };

  const handleSetLocker = () => {
    stopSearch();
    const prev = lockers[activeIdx];
    const next = lockers.map((v, i) => (i === activeIdx ? selectedItem : v));
    setLockers(next);
    setFoundIdx(activeIdx);
    setStatus(
      `Set 1 tahap O(1): Isi Loker [${activeIdx}] langsung diganti dari "${prev}" menjadi "${selectedItem}" tanpa menggeser loker lain.`
    );
  };

  const handleStartSearch = () => {
    setFoundIdx(null);
    setScanIdx(0);
    setActiveIdx(0);
    setSearching(true);
    setStatus(`Search dimulai dari Loker [0] mencari "${selectedItem}" (${lockers[0]})...`);
  };

  const insertAtOne = () => {
    stopSearch();
    const next = [lockers[0], selectedItem, lockers[1], lockers[2], lockers[3]];
    setLockers(next);
    setActiveIdx(1);
    setFoundIdx(1);
    setStatus(
      `Sisip Geser O(n): Untuk menyisipkan "${selectedItem}" ke Loker [1], barang [1..3] digeser ke kanan dan "${lockers[4]}" keluar.`
    );
  };

  const randomizeLockers = () => {
    stopSearch();
    const pool = [...ITEM_OPTIONS].sort(() => Math.random() - 0.5).slice(0, 5);
    setLockers(pool);
    setActiveIdx(0);
    setSelectedItem(pool[0]);
    setStatus("Isi seluruh 5 loker diacak ulang.");
  };

  const reset = () => {
    stopSearch();
    setLockers(INITIAL);
    setActiveIdx(3);
    setSelectedItem("Payung");
    setStatus("Rak loker 3D dikembalikan ke posisi awal [0..4].");
  };

  return (
    <div>
      <RealLifeHeader
        title="Rak Loker 3D Bernomor [0] sampai [4]"
        context="Set / Get O(1) vs Search / Geser O(n)"
        story="Mengakses atau mengganti isi Loker [i] langsung butuh 1 tahap, sedangkan mencari atau menyisip tanpa menimpa butuh membuka atau menggeser loker lain."
      />

      <div className="mb-4 flex flex-wrap items-end gap-2">
        <div>
          <label
            htmlFor="pilih-barang-loker"
            className="block text-[11px] font-semibold text-[var(--ink-muted)]"
          >
            Barang Target / Baru
          </label>
          <select
            id="pilih-barang-loker"
            value={selectedItem}
            onChange={(e) => setSelectedItem(e.target.value)}
            className="font-mono-code mt-1 min-h-[44px] rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-bold text-[var(--ink)] sm:text-sm"
          >
            {ITEM_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSetLocker}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-ink)] hover:opacity-90 sm:text-sm"
        >
          <span>Ganti Isi [{activeIdx}] (Set O(1))</span>
        </button>

        <button
          type="button"
          onClick={() => selectSlot(activeIdx)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90 sm:text-sm"
        >
          <EyeIcon size={14} />
          <span>Buka [{activeIdx}] (Get)</span>
        </button>

        <button
          type="button"
          onClick={handleStartSearch}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--cobalt)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] sm:text-sm"
        >
          <SearchIcon size={14} />
          <span>Cari "{selectedItem}" (Search)</span>
        </button>

        <button
          type="button"
          onClick={insertAtOne}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] sm:text-sm"
        >
          <PlusIcon size={14} />
          <span>Sisip ke [1] (Geser)</span>
        </button>

        <button
          type="button"
          onClick={randomizeLockers}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)]"
        >
          <span>Acak</span>
        </button>

        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--ink-muted)] hover:border-[var(--cobalt)]"
        >
          <ResetIcon size={13} />
          <span>Reset</span>
        </button>
      </div>

      <RealLife3DCanvas
        cameraPos={[0, 3.6, 8.2]}
        cameraTarget={[0, 0.85, 0]}
        stateData={{ lockers, activeIdx, foundIdx }}
        buildScene={buildArray3D}
        onSelectObject={(idx) => {
          if (typeof idx === "number") selectSlot(idx);
        }}
        ariaLabel="Simulasi 3D rak loker bernomor 0 sampai 4 dengan fitur ganti, buka, cari, dan sisip barang"
      />

      <div className="mt-3 flex flex-wrap gap-1.5">
        {lockers.map((item, idx) => (
          <button
            key={`${idx}-${item}`}
            type="button"
            onClick={() => selectSlot(idx)}
            className={`font-mono-code inline-flex min-h-[38px] items-center rounded-lg border px-3 text-xs font-bold ${
              idx === activeIdx
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--cobalt)]"
            }`}
          >
            [{idx}] {item}
          </button>
        ))}
      </div>

      <StatusStrip text={status} />
    </div>
  );
}

// 2. Linked List: 3D Pemutar Piringan Playlist Lagu Berantai + Cari Lagu berurutan
function LinkedListRealLife() {
  const INITIAL = ["Lagu Pagi", "Fokus Kerja", "Musik Hujan", "Santai Sore"];
  const [songs, setSongs] = useState(INITIAL);
  const [cursor, setCursor] = useState(0);
  const [searching, setSearching] = useState(false);
  const [status, setStatus] = useState(
    'Pemutar HEAD ("Lagu Pagi") aktif. Ikuti panah 3D NEXT, cari lagu dari HEAD, atau sisip dalam 1 tahap.'
  );

  useEffect(() => {
    if (!searching) return undefined;
    if (songs[cursor] === "Musik Hujan") {
      setSearching(false);
      setStatus(
        `Ketemu di node ke-${cursor + 1} ("Musik Hujan")! Linked List harus melangkah satu per satu dari HEAD (O(n)).`
      );
      return undefined;
    }
    if (cursor >= songs.length - 1) {
      setSearching(false);
      setStatus('"Musik Hujan" tidak ditemukan sampai ke NULL.');
      return undefined;
    }
    const timer = window.setTimeout(() => {
      const next = cursor + 1;
      setCursor(next);
      setStatus(`Telusur NEXT ke node ke-${next + 1}: "${songs[next]}"...`);
    }, 750);
    return () => window.clearTimeout(timer);
  }, [searching, cursor, songs]);

  const playNext = () => {
    setSearching(false);
    if (songs.length === 0) {
      setStatus("Playlist kosong (HEAD menunjuk NULL). Klik Reset untuk mengisi kembali.");
      return;
    }
    if (cursor >= songs.length - 1) {
      setStatus("Sampai di blok NULL (akhir playlist)! Untuk kembali ke awal, ulang dari HEAD.");
      return;
    }
    const nextIdx = cursor + 1;
    setCursor(nextIdx);
    setStatus(`Ikuti pointer NEXT (tahap ${nextIdx + 1}): memutar "${songs[nextIdx]}".`);
  };

  const insertUpNext = () => {
    setSearching(false);
    if (songs.includes("Lagu Favorit")) {
      setStatus('"Lagu Favorit" sudah disisipkan di antrean berikutnya.');
      return;
    }
    if (songs.length === 0) {
      setSongs(["Lagu Favorit"]);
      setCursor(0);
      setStatus('"Lagu Favorit" dipasang sebagai HEAD baru (1 tahap).');
      return;
    }
    const nextList = [
      ...songs.slice(0, cursor + 1),
      "Lagu Favorit",
      ...songs.slice(cursor + 1),
    ];
    setSongs(nextList);
    setStatus(
      `1 tahap ubah sambungan! "Lagu Favorit" disisipkan tepat setelah "${songs[cursor]}" tanpa menggeser urutan lagu lain.`
    );
  };

  const searchHujan = () => {
    if (songs.length === 0) {
      setStatus("Playlist kosong.");
      return;
    }
    setCursor(0);
    setSearching(true);
    setStatus(`Mulai cari "Musik Hujan" dari HEAD ("${songs[0]}")...`);
  };

  const removeCurrent = () => {
    setSearching(false);
    if (songs.length === 0) {
      setStatus("Playlist sudah kosong.");
      return;
    }
    const removed = songs[cursor];
    const nextList = songs.filter((_, idx) => idx !== cursor);
    setSongs(nextList);
    setCursor((prev) => Math.max(0, Math.min(prev, nextList.length - 1)));
    setStatus(
      nextList.length === 0
        ? `Lagu "${removed}" dihapus. Playlist kini menunjuk NULL.`
        : `Lagu "${removed}" dilepas dengan menyambung pointer langsung ke lagu berikutnya.`
    );
  };

  const reset = () => {
    setSearching(false);
    setSongs(INITIAL);
    setCursor(0);
    setStatus("Playlist 3D dikembalikan ke 4 lagu awal.");
  };

  return (
    <div>
      <RealLifeHeader
        title="Pemutar Playlist Lagu 3D dengan Rantai Pointer"
        context="Analogi: Pointer NEXT"
        story="Setiap pod pemutar piringan terhubung oleh panah pointer NEXT menuju lagu selanjutnya."
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={playNext}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90 sm:text-sm"
        >
          <PlayIcon size={13} />
          <span>Putar Berikutnya (NEXT)</span>
        </button>
        <button
          type="button"
          onClick={insertUpNext}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-ink)] hover:opacity-90 sm:text-sm"
        >
          <PlusIcon size={14} />
          <span>Sisip "Lagu Favorit" (1 Tahap)</span>
        </button>
        <button
          type="button"
          onClick={searchHujan}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--cobalt)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] sm:text-sm"
        >
          <SearchIcon size={14} />
          <span>Cari "Musik Hujan"</span>
        </button>
        <button
          type="button"
          onClick={removeCurrent}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--danger-ink)] hover:bg-[var(--danger-bg)] sm:text-sm"
        >
          <TrashIcon size={14} />
          <span>Hapus Lagu Ini</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink-muted)] hover:border-[var(--cobalt)]"
        >
          <ResetIcon size={13} />
          <span>Reset</span>
        </button>
      </div>

      <RealLife3DCanvas
        cameraPos={[0, 4.1, 8.6]}
        cameraTarget={[0, 0.55, 0]}
        stateData={{ songs, cursor }}
        buildScene={buildLinkedList3D}
        onSelectObject={(idx) => {
          setSearching(false);
          if (typeof idx === "number" && songs[idx]) {
            setCursor(idx);
            setStatus(`Untuk memutar "${songs[idx]}", program menelusuri ${idx + 1} node dari HEAD.`);
          }
        }}
        ariaLabel="Simulasi 3D playlist lagu berantai dengan pemutar piringan dan panah NEXT menuju NULL"
      />

      <StatusStrip text={status} />
    </div>
  );
}

// 3. Stack: Tumpukan Piring Keramik 3D + Intip (Peek)
function StackRealLife() {
  const INITIAL = ["Piring Putih", "Piring Biru", "Piring Hijau"];
  const EXTRAS = ["Piring Keramik", "Piring Kuning", "Piring Kecil"];
  const [plates, setPlates] = useState(INITIAL);
  const [extraIdx, setExtraIdx] = useState(0);
  const [status, setStatus] = useState(
    'Piring paling terakhir ditaruh ("Piring Hijau") berada di posisi TOP dan wajib diambil duluan.'
  );

  const pushPlate = () => {
    if (plates.length >= 5) {
      setStatus("Rak piring sudah penuh (maksimal 5 piring). Ambil piring teratas dulu!");
      return;
    }
    const nextName = EXTRAS[extraIdx % EXTRAS.length];
    setExtraIdx((prev) => prev + 1);
    setPlates((prev) => [...prev, nextName]);
    setStatus(`Push (1 tahap O(1)): "${nextName}" diturunkan ke puncak tumpukan dan menjadi TOP.`);
  };

  const popPlate = () => {
    if (plates.length === 0) {
      setStatus("Rak piring kosong (Underflow)! Tidak ada piring untuk diambil.");
      return;
    }
    const topPlate = plates[plates.length - 1];
    const next = plates.slice(0, -1);
    setPlates(next);
    setStatus(
      next.length === 0
        ? `Pop (1 tahap O(1)): "${topPlate}" diambil. Sekarang tumpukan kosong.`
        : `Pop (1 tahap O(1)): "${topPlate}" diambil dari TOP. TOP sekarang adalah "${next[next.length - 1]}".`
    );
  };

  const peekPlate = () => {
    if (plates.length === 0) {
      setStatus("Peek: Tumpukan sedang kosong, tidak ada elemen TOP.");
      return;
    }
    const topPlate = plates[plates.length - 1];
    setStatus(`Peek (1 tahap O(1)): Piring paling atas (TOP) saat ini adalah "${topPlate}".`);
  };

  const reset = () => {
    setPlates(INITIAL);
    setExtraIdx(0);
    setStatus("Tumpukan piring 3D dikembalikan ke 3 piring awal.");
  };

  return (
    <div>
      <RealLifeHeader
        title="Tumpukan Piring Keramik 3D di Meja Dapur"
        context="Analogi: LIFO (Push / Pop / Peek O(1))"
        story="Piring yang terakhir ditaruh selalu berada di posisi TOP. Push, Pop, dan Peek hanya menyentuh puncak tumpukan."
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={pushPlate}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90 sm:text-sm"
        >
          <PlusIcon size={14} />
          <span>Taruh Piring (Push)</span>
        </button>
        <button
          type="button"
          onClick={popPlate}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-ink)] hover:opacity-90 sm:text-sm"
        >
          <TrashIcon size={14} />
          <span>Ambil Teratas (Pop)</span>
        </button>
        <button
          type="button"
          onClick={peekPlate}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--cobalt)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] sm:text-sm"
        >
          <EyeIcon size={14} />
          <span>Intip TOP (Peek)</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink-muted)] hover:border-[var(--cobalt)]"
        >
          <ResetIcon size={13} />
          <span>Reset</span>
        </button>
      </div>

      <RealLife3DCanvas
        cameraPos={[0.4, 3.2, 6.2]}
        cameraTarget={[0.2, 0.9, 0]}
        stateData={{ plates }}
        buildScene={buildStack3D}
        onSelectObject={(idx) => {
          if (idx === plates.length - 1) popPlate();
        }}
        ariaLabel="Simulasi 3D tumpukan piring keramik di rak dapur dengan penanda TOP"
      />

      <StatusStrip text={status} />
    </div>
  );
}

// 4. Queue: Antrean Kasir Minimarket 3D + Peek & klik pembeli
function QueueRealLife() {
  const INITIAL = [
    { id: 1, name: "Budi" },
    { id: 2, name: "Siti" },
    { id: 3, name: "Andi" },
  ];
  const WAITLIST = ["Rina", "Dika", "Tono", "Sari", "Fajar"];
  const [line, setLine] = useState(INITIAL);
  const [nextNum, setNextNum] = useState(4);
  const [status, setStatus] = useState(
    "Kasir hanya melayani pembeli paling depan (FRONT: Budi) sesuai urutan datang."
  );

  const enqueueBuyer = () => {
    if (line.length >= 5) {
      setStatus("Jalur kasir penuh (5 orang). Layani pembeli depan terlebih dahulu.");
      return;
    }
    const name = WAITLIST[(nextNum - 4) % WAITLIST.length];
    const buyer = { id: nextNum, name };
    setNextNum((prev) => prev + 1);
    setLine((prev) => [...prev, buyer]);
    setStatus(`Enqueue (1 tahap O(1)): "${buyer.name} (#${buyer.id})" masuk dari gerbang REAR.`);
  };

  const dequeueBuyer = () => {
    if (line.length === 0) {
      setStatus("Antrean kasir kosong! Belum ada pembeli yang menunggu.");
      return;
    }
    const [served, ...rest] = line;
    setLine(rest);
    setStatus(
      rest.length === 0
        ? `Dequeue (1 tahap O(1)): "${served.name}" selesai dilayani. Kasir kini kosong.`
        : `Dequeue (1 tahap O(1)): "${served.name}" selesai di FRONT. Berikutnya maju: "${rest[0].name}".`
    );
  };

  const peekBuyer = () => {
    if (line.length === 0) {
      setStatus("Peek FRONT: Belum ada pembeli yang mengantre.");
      return;
    }
    setStatus(
      `Peek (1 tahap O(1)): Pembeli terdepan di kasir (FRONT) adalah "#${line[0].id} ${line[0].name}".`
    );
  };

  const reset = () => {
    setLine(INITIAL);
    setNextNum(4);
    setStatus("Antrean kasir 3D dikembalikan ke 3 pembeli awal (Budi, Siti, Andi).");
  };

  return (
    <div>
      <RealLifeHeader
        title="Antrean Pembayaran 3D di Kasir Minimarket"
        context="Analogi: FIFO (Enqueue / Dequeue O(1))"
        story="Pembeli terdepan di meja kasir (FRONT) selalu keluar lebih dulu, lalu antrean di belakang bergeser maju."
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={dequeueBuyer}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-ink)] hover:opacity-90 sm:text-sm"
        >
          <PlayIcon size={13} />
          <span>Layani Depan (Dequeue)</span>
        </button>
        <button
          type="button"
          onClick={enqueueBuyer}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90 sm:text-sm"
        >
          <PlusIcon size={14} />
          <span>Pembeli Baru (Enqueue)</span>
        </button>
        <button
          type="button"
          onClick={peekBuyer}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--cobalt)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] sm:text-sm"
        >
          <EyeIcon size={14} />
          <span>Intip FRONT (Peek)</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink-muted)] hover:border-[var(--cobalt)]"
        >
          <ResetIcon size={13} />
          <span>Reset</span>
        </button>
      </div>

      <RealLife3DCanvas
        cameraPos={[0.2, 4.1, 8.2]}
        cameraTarget={[0.2, 0.7, 0]}
        stateData={{ line }}
        buildScene={buildQueue3D}
        onSelectObject={(idx) => {
          if (typeof idx === "number" && line[idx]) {
            const p = line[idx];
            setStatus(`#${p.id} ${p.name} berada di urutan antrean ke-${idx + 1} dari FRONT.`);
          }
        }}
        ariaLabel="Simulasi 3D antrean kasir minimarket dengan meja kasir FRONT dan gerbang masuk REAR"
      />

      <StatusStrip text={status} />
    </div>
  );
}

// 5. Tree: Susunan Folder & File 3D dengan multi-target trace
const FOLDER_META = [
  { id: "laptop", label: "Laptop/", role: "Root (folder paling atas)", path: ["laptop"] },
  { id: "dokumen", label: "Dokumen/", role: "Parent folder & anak dari Laptop/", path: ["laptop", "dokumen"] },
  { id: "foto", label: "Foto/", role: "Parent folder & sibling Dokumen/", path: ["laptop", "foto"] },
  { id: "tugas", label: "Tugas.pdf", role: "Leaf (file di dalam Dokumen/)", path: ["laptop", "dokumen", "tugas"] },
  { id: "cv", label: "CV.pdf", role: "Leaf (file di dalam Dokumen/)", path: ["laptop", "dokumen", "cv"] },
  { id: "liburan", label: "Liburan.jpg", role: "Leaf (file di dalam Foto/)", path: ["laptop", "foto", "liburan"] },
  { id: "wisuda", label: "Wisuda.jpg", role: "Leaf (file di dalam Foto/)", path: ["laptop", "foto", "wisuda"] },
];

function TreeRealLife() {
  const [selectedId, setSelectedId] = useState("laptop");
  const [tracePath, setTracePath] = useState(["laptop", "foto", "wisuda"]);
  const [tracing, setTracing] = useState(false);
  const [traceStep, setTraceStep] = useState(-1);

  useEffect(() => {
    if (!tracing) return undefined;
    if (traceStep >= tracePath.length - 1) {
      setTracing(false);
      return undefined;
    }
    const timer = window.setTimeout(() => {
      const next = traceStep + 1;
      setTraceStep(next);
      setSelectedId(tracePath[next]);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [tracing, traceStep, tracePath]);

  const startTrace = (fileId) => {
    const meta = FOLDER_META.find((n) => n.id === fileId);
    if (!meta) return;
    setTracePath(meta.path);
    setTraceStep(0);
    setSelectedId(meta.path[0]);
    setTracing(true);
  };

  const reset = () => {
    setTracing(false);
    setTraceStep(-1);
    setSelectedId("laptop");
  };

  const current = FOLDER_META.find((n) => n.id === selectedId) || FOLDER_META[0];
  const activePath = current.path;
  const pathText = activePath
    .map((id) => FOLDER_META.find((n) => n.id === id)?.label)
    .join(" -> ");

  return (
    <div>
      <RealLifeHeader
        title="Susunan Folder dan File 3D di Laptop"
        context="Analogi: Hierarki Root ke Leaf"
        story="Klik objek folder atau file 3D langsung, atau cari file tertentu untuk melihat cabang lain otomatis dilewati."
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => startTrace("wisuda")}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-ink)] hover:opacity-90 sm:text-sm"
        >
          <SearchIcon size={14} />
          <span>Cari "Wisuda.jpg" (3 Tahap)</span>
        </button>
        <button
          type="button"
          onClick={() => startTrace("cv")}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90 sm:text-sm"
        >
          <SearchIcon size={14} />
          <span>Cari "CV.pdf" (3 Tahap)</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink-muted)] hover:border-[var(--cobalt)]"
        >
          <ResetIcon size={13} />
          <span>Reset</span>
        </button>
      </div>

      <RealLife3DCanvas
        cameraPos={[0, 3.6, 8.6]}
        cameraTarget={[0, 1.45, 0.2]}
        stateData={{ selectedId, activePath }}
        buildScene={buildTree3D}
        onSelectObject={(id) => {
          if (typeof id === "string") {
            setTracing(false);
            setSelectedId(id);
          }
        }}
        ariaLabel="Simulasi 3D hierarki folder Laptop ke Dokumen, Foto, serta file Tugas, CV, Liburan, dan Wisuda"
      />

      <div className="mt-3 flex flex-wrap gap-1.5">
        {FOLDER_META.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => {
              setTracing(false);
              setSelectedId(node.id);
            }}
            className={`font-mono-code inline-flex min-h-[38px] items-center rounded-lg border px-2.5 text-xs font-bold ${
              node.id === selectedId
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--cobalt)]"
            }`}
          >
            {node.label}
          </button>
        ))}
      </div>

      <StatusStrip
        text={`Dipilih: "${current.label}" -> Peran: ${current.role}. Jalur: ${pathText} (${activePath.length} tingkat).`}
      />
    </div>
  );
}

// 6. Graph: Miniatur Kota & Kurir 3D dengan pilih gedung tujuan langsung
const CITY_NAMES = {
  A: "Rumah",
  B: "Pasar",
  C: "Stasiun",
  D: "Sekolah",
  E: "Mall",
  F: "Kampus",
};

const CITY_ADJ = {
  A: ["B", "D"],
  B: ["A", "C", "E"],
  C: ["B", "F"],
  D: ["A", "E"],
  E: ["B", "D", "F"],
  F: ["C", "E"],
};

function computeVisitSequence(mode, targetId) {
  const visited = new Set(["A"]);
  const order = ["A"];
  if (targetId === "A") return order;

  if (mode === "bfs") {
    const q = ["A"];
    while (q.length > 0) {
      const cur = q.shift();
      for (const nb of CITY_ADJ[cur] || []) {
        if (!visited.has(nb)) {
          visited.add(nb);
          order.push(nb);
          if (nb === targetId) return order;
          q.push(nb);
        }
      }
    }
    return order;
  }

  const stack = ["A"];
  const dfsSeen = new Set();
  const dfsOrder = [];
  while (stack.length > 0) {
    const cur = stack.pop();
    if (dfsSeen.has(cur)) continue;
    dfsSeen.add(cur);
    dfsOrder.push(cur);
    if (cur === targetId) return dfsOrder;
    const neighbors = [...(CITY_ADJ[cur] || [])].reverse();
    for (const nb of neighbors) {
      if (!dfsSeen.has(nb)) stack.push(nb);
    }
  }
  return dfsOrder;
}

function GraphRealLife() {
  const [targetId, setTargetId] = useState("F");
  const [mode, setMode] = useState("bfs");
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);

  const activeOrder = computeVisitSequence(mode, targetId);
  const visited = activeOrder.slice(0, step + 1);
  const curId = activeOrder[step] || "A";
  const done = step >= activeOrder.length - 1;

  useEffect(() => {
    if (!running) return undefined;
    if (step >= activeOrder.length - 1) {
      setRunning(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setStep((prev) => prev + 1), 800);
    return () => window.clearTimeout(timer);
  }, [running, step, activeOrder.length]);

  const startRoute = (nextMode, overrideTarget = targetId) => {
    setTargetId(overrideTarget);
    setMode(nextMode);
    setStep(0);
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setStep(0);
  };

  const visitedNames = visited.map((id) => CITY_NAMES[id]).join(" -> ");

  return (
    <div>
      <RealLifeHeader
        title="Miniatur Peta Kota 3D untuk Rute Kurir"
        context="Analogi: Vertex & Edge Dua Arah"
        story="Klik gedung 3D mana saja sebagai tujuan dari Rumah, lalu amati pod kurir mencari jalan lewat BFS (per lapis) atau DFS (satu jalur)."
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => startRoute("bfs")}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--cobalt)] px-4 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90 sm:text-sm"
        >
          <PlayIcon size={13} />
          <span>BFS ke {CITY_NAMES[targetId]}</span>
        </button>
        <button
          type="button"
          onClick={() => startRoute("dfs")}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-xs font-bold text-[var(--accent-ink)] hover:opacity-90 sm:text-sm"
        >
          <PlayIcon size={13} />
          <span>DFS ke {CITY_NAMES[targetId]}</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink-muted)] hover:border-[var(--cobalt)]"
        >
          <ResetIcon size={13} />
          <span>Reset</span>
        </button>
      </div>

      <RealLife3DCanvas
        cameraPos={[0, 5.1, 7.6]}
        cameraTarget={[0, 0.35, 0]}
        stateData={{ visited, curId }}
        buildScene={buildGraph3D}
        onSelectObject={(id) => {
          if (typeof id === "string" && CITY_NAMES[id] && id !== "A") {
            startRoute(mode, id);
          }
        }}
        ariaLabel="Miniatur kota 3D dengan gedung Rumah, Pasar, Stasiun, Sekolah, Mall, dan Kampus yang dihubungkan jalan dua arah"
      />

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono-code mr-1 text-xs font-semibold text-[var(--ink-muted)]">
          Tujuan:
        </span>
        {["B", "C", "D", "E", "F"].map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => startRoute(mode, id)}
            className={`font-mono-code inline-flex min-h-[38px] items-center rounded-lg border px-2.5 text-xs font-bold ${
              id === targetId
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--cobalt)]"
            }`}
          >
            {CITY_NAMES[id]}
          </button>
        ))}
      </div>

      <StatusStrip
        text={
          done
            ? `Tiba di ${CITY_NAMES[targetId]} (${mode.toUpperCase()})! Melewati ${visited.length} tempat: ${visitedNames}.`
            : `Kurir di "${CITY_NAMES[curId]}". Sejauh ini: ${visitedNames}.`
        }
      />
    </div>
  );
}

export function RealLifeSimulation({ structureId }) {
  return (
    <section
      aria-label="Simulasi 3D di kehidupan sehari-hari"
      className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7"
    >
      {structureId === "array" ? <ArrayRealLife /> : null}
      {structureId === "linked-list" ? <LinkedListRealLife /> : null}
      {structureId === "stack" ? <StackRealLife /> : null}
      {structureId === "queue" ? <QueueRealLife /> : null}
      {structureId === "tree" ? <TreeRealLife /> : null}
      {structureId === "graph" ? <GraphRealLife /> : null}
    </section>
  );
}
