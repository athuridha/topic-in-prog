export const SIM_SCENARIOS = [
  {
    id: "akses-array-ll",
    label: "Array vs Linked List (Get / Set Posisi)",
    shortTitle: "Akses / Ubah Indeks Tertentu",
    targets: [
      { id: "2", label: "Indeks [2] (8)", value: 2 },
      { id: "4", label: "Indeks [4] (63)", value: 4 },
      { id: "5", label: "Indeks [5] (19)", value: 5 },
    ],
    defaultTarget: "4",
  },
  {
    id: "sisip-awal",
    label: "Linked List vs Array (Sisip di Awal)",
    shortTitle: "Sisip Data Baru di Depan",
    targets: [
      { id: "99", label: "Sisip 99", value: 99 },
      { id: "5", label: "Sisip 5", value: 5 },
      { id: "77", label: "Sisip 77", value: 77 },
    ],
    defaultTarget: "99",
  },
  {
    id: "stack-vs-queue",
    label: "Stack vs Queue (Urutan Keluar)",
    shortTitle: "LIFO vs FIFO",
    targets: [
      { id: "all", label: "Keluarkan Semua (4 Data)", value: 4 },
    ],
    defaultTarget: "all",
  },
  {
    id: "tree-vs-linear",
    label: "Tree (BST) vs List (Cari Nilai)",
    shortTitle: "Pencarian Data Terurut",
    targets: [
      { id: "80", label: "Cari 80 (Paling Kanan)", value: 80 },
      { id: "60", label: "Cari 60", value: 60 },
      { id: "40", label: "Cari 40", value: 40 },
    ],
    defaultTarget: "80",
  },
  {
    id: "graph-bfs-dfs",
    label: "Graph: BFS vs DFS (Cari Simpul)",
    shortTitle: "Queue vs Stack pada Jaringan",
    targets: [
      { id: "F", label: "Cari Simpul F", value: "F" },
      { id: "E", label: "Cari Simpul E", value: "E" },
    ],
    defaultTarget: "F",
  },
];

const ARRAY_LL_DATA = [14, 29, 8, 41, 63, 19];
const BST_DATA = [20, 30, 40, 50, 60, 70, 80];

export function buildComparisonRace(scenarioId, targetKey) {
  if (scenarioId === "akses-array-ll") {
    const idx = Number(targetKey) || 4;
    const targetVal = ARRAY_LL_DATA[idx];
    const totalSteps = idx + 1;
    const steps = [];

    steps.push({
      step: 0,
      narrative: `Kondisi awal: Array dan Linked List sama-sama menyimpan 6 data. Kita ingin membaca posisi ke-${idx + 1} (indeks [${idx}], nilai ${targetVal}).`,
      left: {
        title: "Array (Random Access)",
        href: "/array/simulasi",
        type: "boxes",
        items: ARRAY_LL_DATA,
        activeIndex: -1,
        foundIndex: -1,
        doneAt: 1,
        stepsUsed: 0,
        status: "Siap melompat langsung ke indeks.",
      },
      right: {
        title: "Linked List (Telusur Pointer)",
        href: "/linked-list/simulasi",
        type: "chain",
        items: ARRAY_LL_DATA,
        activeIndex: -1,
        foundIndex: -1,
        doneAt: totalSteps,
        stepsUsed: 0,
        status: "Harus mulai menelusuri dari HEAD.",
      },
    });

    for (let s = 1; s <= totalSteps; s++) {
      const llCur = s - 1;
      const llFound = llCur === idx;
      steps.push({
        step: s,
        narrative:
          s === 1
            ? `Tahap 1: Array langsung membaca indeks [${idx}] = ${targetVal} dan langsung selesai! Sementara Linked List baru memeriksa node pertama dari HEAD (${ARRAY_LL_DATA[0]}).`
            : llFound
              ? `Tahap ${s}: Array sudah lama selesai di tahap 1. Linked List baru tiba di node ke-${s} (${targetVal}) lewat pointer NEXT.`
              : `Tahap ${s}: Array sudah selesai (1 tahap). Linked List masih mengikuti pointer NEXT ke node [${llCur}] = ${ARRAY_LL_DATA[llCur]}.`,
        left: {
          title: "Array (Random Access)",
          href: "/array/simulasi",
          type: "boxes",
          items: ARRAY_LL_DATA,
          activeIndex: idx,
          foundIndex: idx,
          doneAt: 1,
          stepsUsed: 1,
          finished: true,
          status: `Selesai di tahap 1! Langsung baca indeks [${idx}] = ${targetVal}.`,
        },
        right: {
          title: "Linked List (Telusur Pointer)",
          href: "/linked-list/simulasi",
          type: "chain",
          items: ARRAY_LL_DATA,
          activeIndex: llCur,
          foundIndex: llFound ? llCur : -1,
          doneAt: totalSteps,
          stepsUsed: s,
          finished: llFound,
          status: llFound
            ? `Ketemu di tahap ${s}! Melewati ${s} node dari HEAD.`
            : `Tahap ${s}: cek node ${ARRAY_LL_DATA[llCur]}, lanjut ikuti NEXT...`,
        },
      });
    }

    return {
      winner: "Array lebih cepat untuk baca indeks",
      summarySteps: `Array: 1 tahap vs Linked List: ${totalSteps} tahap`,
      why: "Array menyimpan elemen bersebelahan di memori sehingga alamat indeks langsung dihitung. Linked List menaruh node terpencar sehingga harus mengikuti pointer NEXT dari HEAD satu per satu.",
      steps,
    };
  }

  if (scenarioId === "sisip-awal") {
    const newVal = Number(targetKey) || 99;
    const base = [8, 15, 23, 31];
    const totalArraySteps = base.length + 1;
    const steps = [];

    steps.push({
      step: 0,
      narrative: `Kondisi awal: Keduanya berisi [8, 15, 23, 31]. Kita akan menyisipkan nilai baru ${newVal} tepat di posisi paling depan.`,
      left: {
        title: "Linked List (Ubah 1 Pointer)",
        href: "/linked-list/simulasi",
        type: "chain",
        items: base,
        activeIndex: -1,
        foundIndex: -1,
        doneAt: 1,
        stepsUsed: 0,
        status: "Siap menyambungkan node baru di depan HEAD.",
      },
      right: {
        title: "Array (Geser Isi ke Kanan)",
        href: "/array/simulasi",
        type: "boxes",
        items: [...base, null],
        activeIndex: -1,
        foundIndex: -1,
        doneAt: totalArraySteps,
        stepsUsed: 0,
        status: "Harus mengosongkan indeks [0] terlebih dahulu.",
      },
    });

    // Step 1: Linked list immediately done; array starts shifting from the back
    for (let s = 1; s <= totalArraySteps; s++) {
      const shiftIndex = base.length - s;
      const isFinalWrite = s === totalArraySteps;
      const arrSnapshot = [...base, null];
      // Apply shifts completed up to step s
      const shiftedCount = Math.min(s, base.length);
      for (let k = base.length - 1; k >= base.length - shiftedCount; k--) {
        arrSnapshot[k + 1] = base[k];
        if (k === base.length - shiftedCount && !isFinalWrite) {
          arrSnapshot[k] = null;
        }
      }
      if (isFinalWrite) {
        arrSnapshot[0] = newVal;
      }

      steps.push({
        step: s,
        narrative:
          s === 1
            ? `Tahap 1: Linked List cukup membuat node ${newVal} dan mengarahkan HEAD ke node itu (selesai 1 tahap!). Array baru menggeser ${base[shiftIndex]} dari [${shiftIndex}] ke [${shiftIndex + 1}].`
            : isFinalWrite
              ? `Tahap ${s}: Array akhirnya selesai setelah menggeser 4 elemen dan menaruh ${newVal} di [0].`
              : `Tahap ${s}: Linked List sudah selesai di tahap 1. Array masih menggeser ${base[shiftIndex]} ke kanan untuk membuka [0].`,
        left: {
          title: "Linked List (Ubah 1 Pointer)",
          href: "/linked-list/simulasi",
          type: "chain",
          items: [newVal, ...base],
          activeIndex: 0,
          foundIndex: 0,
          doneAt: 1,
          stepsUsed: 1,
          finished: true,
          status: `Selesai di tahap 1! HEAD langsung menunjuk ${newVal}.`,
        },
        right: {
          title: "Array (Geser Isi ke Kanan)",
          href: "/array/simulasi",
          type: "boxes",
          items: arrSnapshot,
          activeIndex: isFinalWrite ? 0 : shiftIndex + 1,
          foundIndex: isFinalWrite ? 0 : -1,
          doneAt: totalArraySteps,
          stepsUsed: s,
          finished: isFinalWrite,
          status: isFinalWrite
            ? `Selesai di tahap ${s}! Total 4 geseran + 1 penulisan.`
            : `Tahap ${s}: geser [${shiftIndex}] -> [${shiftIndex + 1}] agar [0] kosong...`,
        },
      });
    }

    return {
      winner: "Linked List lebih cepat untuk sisip di awal",
      summarySteps: `Linked List: 1 tahap vs Array: ${totalArraySteps} tahap`,
      why: "Linked List cukup mengubah pointer NEXT dan HEAD tanpa menyentuh node lain. Array harus menggeser semua elemen ke kanan supaya data lama di indeks [0] tidak tertimpa.",
      steps,
    };
  }

  if (scenarioId === "stack-vs-queue") {
    const initial = [10, 20, 30, 40];
    const steps = [
      {
        step: 0,
        narrative: "Data masuk berurutan 10, lalu 20, 30, dan terakhir 40. Sekarang kita keluarkan seluruh elemen satu per satu.",
        left: {
          title: "Stack (LIFO - Terakhir Masuk Keluar Dulu)",
          href: "/stack/simulasi",
          type: "stackQueue",
          items: initial,
          output: [],
          pointerLabel: "TOP: 40",
          stepsUsed: 0,
          doneAt: 4,
          status: "Siap mengambil dari puncak (TOP).",
        },
        right: {
          title: "Queue (FIFO - Pertama Masuk Keluar Dulu)",
          href: "/queue/simulasi",
          type: "stackQueue",
          items: initial,
          output: [],
          pointerLabel: "FRONT: 10 | REAR: 40",
          stepsUsed: 0,
          doneAt: 4,
          status: "Siap melayani dari depan (FRONT).",
        },
      },
    ];

    let stackRemaining = [...initial];
    let queueRemaining = [...initial];
    const stackOut = [];
    const queueOut = [];

    for (let s = 1; s <= 4; s++) {
      const popped = stackRemaining[stackRemaining.length - 1];
      stackRemaining = stackRemaining.slice(0, -1);
      stackOut.push(popped);

      const dequeued = queueRemaining[0];
      queueRemaining = queueRemaining.slice(1);
      queueOut.push(dequeued);

      const done = s === 4;
      steps.push({
        step: s,
        narrative: `Tahap ${s}: Keduanya mengambil 1 elemen dengan 1 langkah. Stack mengeluarkan ${popped} (terakhir masuk), sedangkan Queue mengeluarkan ${dequeued} (terawal masuk).`,
        left: {
          title: "Stack (LIFO - Terakhir Masuk Keluar Dulu)",
          href: "/stack/simulasi",
          type: "stackQueue",
          items: stackRemaining,
          output: [...stackOut],
          lastRemoved: popped,
          pointerLabel: stackRemaining.length
            ? `TOP: ${stackRemaining[stackRemaining.length - 1]}`
            : "Kosong",
          stepsUsed: s,
          doneAt: 4,
          finished: done,
          status: `Pop ${popped} (1 tahap). Keluar: ${stackOut.join(" -> ")}`,
        },
        right: {
          title: "Queue (FIFO - Pertama Masuk Keluar Dulu)",
          href: "/queue/simulasi",
          type: "stackQueue",
          items: queueRemaining,
          output: [...queueOut],
          lastRemoved: dequeued,
          pointerLabel: queueRemaining.length
            ? `FRONT: ${queueRemaining[0]} | REAR: ${queueRemaining[queueRemaining.length - 1]}`
            : "Kosong",
          stepsUsed: s,
          doneAt: 4,
          finished: done,
          status: `Dequeue ${dequeued} (1 tahap). Keluar: ${queueOut.join(" -> ")}`,
        },
      });
    }

    return {
      winner: "Keduanya sama cepat (1 tahap per ambil)",
      summarySteps: "Stack: 4 tahap (40 -> 30 -> 20 -> 10) vs Queue: 4 tahap (10 -> 20 -> 30 -> 40)",
      why: "Stack dan Queue sama-sama bekerja pada 1 ujung tetap sehingga selalu selesai dalam 1 tahap tiap operasi. Bedanya hanya siapa yang keluar lebih dulu: LIFO (riwayat terbaru/Undo) vs FIFO (antrean adil).",
      steps,
    };
  }

  if (scenarioId === "tree-vs-linear") {
    const target = Number(targetKey) || 80;
    const bstPathMap = {
      80: [50, 70, 80],
      60: [50, 70, 60],
      40: [50, 30, 40],
    };
    const bstPath = bstPathMap[target] || [50, 70, 80];
    const linearTargetIdx = BST_DATA.indexOf(target);
    const linearStepsTotal = linearTargetIdx + 1;
    const maxSteps = Math.max(bstPath.length, linearStepsTotal);
    const steps = [];

    steps.push({
      step: 0,
      narrative: `Kondisi awal: 7 angka terurut {20..80}. Kita mencari nilai ${target}. Perhatikan berapa simpul yang harus diperiksa.`,
      left: {
        title: "Binary Search Tree (Pangkas Cabang)",
        href: "/tree/simulasi",
        type: "tree",
        visited: [],
        activeNode: null,
        foundNode: null,
        doneAt: bstPath.length,
        stepsUsed: 0,
        status: "Mulai dari Root (50), bandingkan lebih kecil atau lebih besar.",
      },
      right: {
        title: "Pencarian Linear (List / Array Acak)",
        href: "/linked-list/simulasi",
        type: "boxes",
        items: BST_DATA,
        activeIndex: -1,
        foundIndex: -1,
        doneAt: linearStepsTotal,
        stepsUsed: 0,
        status: "Mulai memeriksa satu per satu dari elemen paling kiri.",
      },
    });

    for (let s = 1; s <= maxSteps; s++) {
      const bstDone = s >= bstPath.length;
      const bstCur = bstPath[Math.min(s - 1, bstPath.length - 1)];
      const bstVis = bstPath.slice(0, Math.min(s, bstPath.length));

      const linIdx = Math.min(s - 1, linearTargetIdx);
      const linDone = s >= linearStepsTotal;

      steps.push({
        step: s,
        narrative: bstDone && !linDone
          ? `Tahap ${s}: BST sudah menemukan ${target} sejak tahap ${bstPath.length}! Pencarian Linear masih memeriksa nilai ${BST_DATA[linIdx]}.`
          : linDone
            ? `Tahap ${s}: Keduanya sudah menemukan ${target}. BST hanya perlu ${bstPath.length} tahap, Linear butuh ${linearStepsTotal} tahap.`
            : `Tahap ${s}: BST memeriksa simpul ${bstCur}${bstCur === target ? " (Ketemu!)" : target < bstCur ? " (ke kiri)" : " (ke kanan)"}. Linear memeriksa kotak ${BST_DATA[linIdx]}.`,
        left: {
          title: "Binary Search Tree (Pangkas Cabang)",
          href: "/tree/simulasi",
          type: "tree",
          visited: bstVis,
          activeNode: bstCur,
          foundNode: bstDone ? target : null,
          doneAt: bstPath.length,
          stepsUsed: Math.min(s, bstPath.length),
          finished: bstDone,
          status: bstDone
            ? `Ketemu dalam ${bstPath.length} tahap! Jalur: ${bstPath.join(" -> ")}`
            : `Tahap ${s}: cek ${bstCur}, bandingkan dengan ${target}...`,
        },
        right: {
          title: "Pencarian Linear (List / Array Acak)",
          href: "/linked-list/simulasi",
          type: "boxes",
          items: BST_DATA,
          activeIndex: linIdx,
          foundIndex: linDone ? linearTargetIdx : -1,
          doneAt: linearStepsTotal,
          stepsUsed: Math.min(s, linearStepsTotal),
          finished: linDone,
          status: linDone
            ? `Baru ketemu di tahap ${linearStepsTotal}! Memeriksa ${linearStepsTotal} elemen.`
            : `Tahap ${s}: cek [${linIdx}] = ${BST_DATA[linIdx]} (bukan ${target}).`,
        },
      });
    }

    return {
      winner: `Tree BST jauh lebih cepat (${bstPath.length} vs ${linearStepsTotal} tahap)`,
      summarySteps: `Tree BST: ${bstPath.length} tahap vs Pencarian Linear: ${linearStepsTotal} tahap`,
      why: "Setiap langkah pada Binary Search Tree langsung membuang separuh pohon yang tidak mungkin cocok. Pencarian linear tidak bisa melompat sehingga harus mengecek elemen satu demi satu.",
      steps,
    };
  }

  // scenarioId === "graph-bfs-dfs"
  const target = targetKey === "E" ? "E" : "F";
  const bfsOrder = target === "E" ? ["A", "B", "D", "C", "E"] : ["A", "B", "D", "C", "E", "F"];
  const dfsOrder = target === "E" ? ["A", "B", "C", "F", "E"] : ["A", "B", "C", "F"];
  const maxSteps = Math.max(bfsOrder.length, dfsOrder.length);
  const steps = [
    {
      step: 0,
      narrative: `Kondisi awal: Graph tak berarah dari vertex A. Target adalah mencari simpul ${target}. Bandingkan langkah BFS (Queue per lapis) dan DFS (Stack menyelam).`,
      left: {
        title: "BFS dengan Queue (Per Lapis)",
        href: "/graph/simulasi",
        type: "graph",
        visited: [],
        activeNode: null,
        foundNode: null,
        doneAt: bfsOrder.length,
        stepsUsed: 0,
        status: "Siap melebar dari tetangga terdekat A.",
      },
      right: {
        title: "DFS dengan Stack (Menyelam)",
        href: "/graph/simulasi",
        type: "graph",
        visited: [],
        activeNode: null,
        foundNode: null,
        doneAt: dfsOrder.length,
        stepsUsed: 0,
        status: "Siap menelusuri 1 cabang sedalam mungkin.",
      },
    },
  ];

  for (let s = 1; s <= maxSteps; s++) {
    const bfsVis = bfsOrder.slice(0, Math.min(s, bfsOrder.length));
    const bfsDone = s >= bfsOrder.length;
    const bfsCur = bfsVis[bfsVis.length - 1];

    const dfsVis = dfsOrder.slice(0, Math.min(s, dfsOrder.length));
    const dfsDone = s >= dfsOrder.length;
    const dfsCur = dfsVis[dfsVis.length - 1];

    steps.push({
      step: s,
      narrative: `Tahap ${s}: BFS mengunjungi ${bfsCur}${bfsDone ? " (ketemu!)" : ""}. DFS mengunjungi ${dfsCur}${dfsDone ? " (ketemu!)" : ""}.`,
      left: {
        title: "BFS dengan Queue (Per Lapis)",
        href: "/graph/simulasi",
        type: "graph",
        visited: bfsVis,
        activeNode: bfsCur,
        foundNode: bfsDone ? target : null,
        doneAt: bfsOrder.length,
        stepsUsed: Math.min(s, bfsOrder.length),
        finished: bfsDone,
        status: bfsDone
          ? `Ketemu ${target} di tahap ${bfsOrder.length}: ${bfsOrder.join(" -> ")}`
          : `Tahap ${s}: kunjungi ${bfsCur}, antrekan tetangganya di Queue.`,
      },
      right: {
        title: "DFS dengan Stack (Menyelam)",
        href: "/graph/simulasi",
        type: "graph",
        visited: dfsVis,
        activeNode: dfsCur,
        foundNode: dfsDone ? target : null,
        doneAt: dfsOrder.length,
        stepsUsed: Math.min(s, dfsOrder.length),
        finished: dfsDone,
        status: dfsDone
          ? `Ketemu ${target} di tahap ${dfsOrder.length}: ${dfsOrder.join(" -> ")}`
          : `Tahap ${s}: lanjut selam ke ${dfsCur} lewat Stack.`,
      },
    });
  }

  return {
    winner:
      bfsOrder.length === dfsOrder.length
        ? `Sama cepat (${bfsOrder.length} tahap), beda jalur`
        : dfsOrder.length < bfsOrder.length
          ? `Untuk rute ${target} ini DFS lebih dulu (${dfsOrder.length} vs ${bfsOrder.length} tahap)`
          : `Untuk rute ${target} ini BFS lebih cepat`,
    summarySteps: `BFS: ${bfsOrder.length} tahap vs DFS: ${dfsOrder.length} tahap`,
    why: "BFS memakai Queue agar menjamin jarak simpul paling sedikit dari titik awal (per lapis). DFS memakai Stack untuk langsung menyusuri satu cabang sampai dalam sebelum berpindah jalur.",
    steps,
  };
}
