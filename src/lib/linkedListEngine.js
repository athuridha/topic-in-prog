export const INITIAL_VALUES = [8, 15, 23, 31, 47];

let uidCounter = 100;

export function createInitialNodes() {
  return INITIAL_VALUES.map((value, idx) => ({
    id: `init-${idx + 1}`,
    value,
  }));
}

export function createNodesFromValues(values) {
  return values.slice(0, 10).map((value) => {
    uidCounter += 1;
    return {
      id: `node-${uidCounter}`,
      value,
    };
  });
}

export function createNode(value) {
  uidCounter += 1;
  return {
    id: `node-${uidCounter}`,
    value,
  };
}

export function getLinkedListAlgoSteps(operation, listType) {
  if (operation === "insert-head") {
    return [
      "Buat node baru dengan nilai DATA yang dimasukkan.",
      listType === "doubly"
        ? "Set PREV node baru ke NULL dan NEXT ke node HEAD lama (jika ada)."
        : "Arahkan NEXT node baru ke node HEAD lama (atau ke dirinya sendiri pada Circular).",
      listType === "circular"
        ? "Arahkan HEAD ke node baru dan perbarui NEXT node terakhir agar kembali ke HEAD baru."
        : listType === "doubly"
          ? "Perbarui PREV node lama menjadi node baru, lalu pindahkan HEAD ke node baru."
          : "Pindahkan HEAD menunjuk ke node baru.",
    ];
  }

  if (operation === "insert-tail") {
    if (listType === "doubly") {
      return [
        "Buat node baru dengan DATA target dan NEXT bernilai NULL.",
        "Gunakan pointer TAIL langsung (atau inisialisasi HEAD = TAIL bila kosong).",
        "Arahkan NEXT dari TAIL lama ke node baru dan PREV node baru ke TAIL lama.",
        "Pindahkan penanda TAIL ke node baru.",
      ];
    }
    if (listType === "circular") {
      return [
        "Jika kosong, jadikan node baru sebagai HEAD dengan NEXT menunjuk dirinya sendiri.",
        "Jika tidak kosong, telusuri dari HEAD sampai node yang NEXT-nya kembali ke HEAD.",
        "Arahkan NEXT node terakhir tersebut ke node baru.",
        "Arahkan NEXT node baru melingkar kembali ke HEAD.",
      ];
    }
    return [
      "Jika list kosong, jadikan node baru sebagai HEAD (NEXT = NULL).",
      "Mulai dari HEAD, telusuri satu arah hingga menemukan node terakhir (NEXT = NULL).",
      "Arahkan NEXT pada node terakhir ke node baru.",
      "Pastikan NEXT node baru bernilai NULL.",
    ];
  }

  if (operation === "insert-at") {
    return [
      "Periksa apakah posisi target berada di rentang 0 sampai jumlah node.",
      "Jika posisi 0 jalankan sisip awal; jika di akhir jalankan sisip akhir.",
      "Telusuri dari HEAD sampai posisi sebelum target (prev).",
      listType === "doubly"
        ? "Hubungkan NEXT & PREV node baru di antara prev dan node setelahnya."
        : "Arahkan NEXT node baru ke node posisi target, lalu NEXT prev ke node baru.",
    ];
  }

  if (operation === "search") {
    if (listType === "doubly") {
      return [
        "Tentukan titik awal penelusuran (HEAD untuk maju atau TAIL untuk mundur).",
        "Bandingkan DATA node aktif dengan nilai yang dicari.",
        "Jika belum cocok, ikuti pointer NEXT (maju) atau PREV (mundur) hingga NULL.",
        "Hentikan pencarian saat nilai ketemu atau mencapai NULL.",
      ];
    }
    if (listType === "circular") {
      return [
        "Mulai penelusuran dari HEAD (jika kosong langsung berhenti).",
        "Bandingkan DATA node aktif dengan nilai yang dicari.",
        "Jika belum cocok, ikuti NEXT ke node berikutnya.",
        "Berhenti saat ketemu atau jika NEXT kembali tepat ke HEAD (satu putaran penuh).",
      ];
    }
    return [
      "Mulai penelusuran dari HEAD (jika kosong, langsung berakhir di NULL).",
      "Bandingkan DATA node aktif dengan nilai target.",
      "Jika belum cocok, pindah mengikuti pointer NEXT.",
      "Berhenti saat ketemu atau saat mencapai NULL.",
    ];
  }

  if (operation === "delete-head") {
    return [
      "Periksa apakah list kosong atau hanya memiliki satu node.",
      listType === "circular"
        ? "Jika lebih dari satu node, cari node terakhir agar NEXT-nya diarahkan ke HEAD baru."
        : "Pindahkan HEAD ke node kedua (atau ke NULL bila hanya 1 node).",
      listType === "doubly"
        ? "Set PREV pada HEAD baru menjadi NULL (dan TAIL = NULL jika kosong)."
        : "Lepaskan node pertama yang lama dari rantai memori.",
    ];
  }

  return [
    "Mulai penelusuran dari HEAD mencari node yang DATA-nya cocok.",
    "Jika node pertama atau satu-satunya node cocok, perbarui HEAD (dan TAIL).",
    listType === "doubly"
      ? "Hubungkan NEXT node sebelumnya langsung ke node sesudah target, dan perbarui PREV-nya."
      : "Arahkan NEXT node sebelumnya melompati target langsung ke node berikutnya.",
    "Jika sampai ujung (NULL atau kembali ke HEAD) tidak cocok, laporkan tidak ditemukan.",
  ];
}

function finalizeSteps(rawSteps) {
  const totalSteps = rawSteps.length;
  return rawSteps.map((step, index) => ({
    stepNumber: index + 1,
    totalSteps,
    currentIndex: null,
    prevIndex: null,
    foundIndex: null,
    deletingIndex: null,
    bypassFromIndex: null,
    bypassToIndex: null,
    pendingNode: null,
    pendingHeadNode: null,
    connectedNewIndex: null,
    headMovingToIndex: null,
    headRedirected: false,
    tailRedirected: false,
    algoStepIndex: 0,
    ...step,
  }));
}

export function buildInsertHeadSteps(nodes, rawValue, listType = "singly") {
  const newNode = createNode(rawValue);
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      pendingHeadNode: newNode,
      headRedirected: true,
      tailRedirected: listType === "doubly",
      algoStepIndex: 0,
      phase: "prepare-head",
      statusTitle: "List kosong: siapkan node pertama",
      statusText: `List masih kosong. Node baru (${rawValue}) disiapkan menjadi node pertama dan satu-satunya.`,
      outcome: "progress",
    });

    steps.push({
      nodes: [newNode],
      connectedNewIndex: 0,
      headRedirected: true,
      tailRedirected: listType === "doubly",
      algoStepIndex: 2,
      phase: "done",
      statusTitle: `Node ${rawValue} menjadi HEAD`,
      statusText:
        listType === "circular"
          ? `HEAD menunjuk ${rawValue}, dan NEXT node ${rawValue} melingkar menunjuk dirinya sendiri.`
          : listType === "doubly"
            ? `HEAD dan TAIL kini sama-sama menunjuk node ${rawValue} (PREV = NULL, NEXT = NULL).`
            : `HEAD kini menunjuk node ${rawValue} dengan NEXT = NULL.`,
      outcome: "success",
    });
    return finalizeSteps(steps);
  }

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    pendingHeadNode: newNode,
    algoStepIndex: 1,
    phase: "prepare-head",
    statusTitle: `Siapkan node ${rawValue} sebelum HEAD (${snapshot[0].value})`,
    statusText:
      listType === "doubly"
        ? `Node baru ${rawValue} menyetel PREV = NULL dan NEXT ke node ${snapshot[0].value}.`
        : `Node baru ${rawValue} mengarahkan NEXT ke node pertama lama (${snapshot[0].value}).`,
    outcome: "progress",
  });

  const updated = [newNode, ...snapshot];
  steps.push({
    nodes: updated,
    connectedNewIndex: 0,
    headRedirected: true,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `HEAD berpindah ke node baru (${rawValue})`,
    statusText:
      listType === "circular"
        ? `HEAD pindah ke ${rawValue}, dan NEXT node terakhir (${snapshot[snapshot.length - 1].value}) ikut diperbarui menunjuk ${rawValue}.`
        : listType === "doubly"
          ? `PREV pada ${snapshot[0].value} kini menunjuk ${rawValue}, dan HEAD berpindah ke ${rawValue}.`
          : `HEAD kini menunjuk node baru (${rawValue}) yang terhubung ke ${snapshot[0].value}.`,
    outcome: "success",
  });

  return finalizeSteps(steps);
}

export function buildInsertTailSteps(nodes, rawValue, listType = "singly") {
  const newNode = createNode(rawValue);
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      pendingNode: newNode,
      headRedirected: true,
      tailRedirected: listType === "doubly",
      algoStepIndex: 0,
      phase: "prepare",
      statusTitle: "List masih kosong",
      statusText: `List kosong, sehingga node baru ${rawValue} akan langsung menjadi node pertama.`,
      outcome: "progress",
    });

    steps.push({
      nodes: [newNode],
      connectedNewIndex: 0,
      headRedirected: true,
      tailRedirected: listType === "doubly",
      algoStepIndex: 3,
      phase: "done",
      statusTitle: `Node ${rawValue} menjadi node pertama`,
      statusText:
        listType === "circular"
          ? `HEAD menunjuk ${rawValue} dan NEXT-nya menunjuk dirinya sendiri.`
          : `HEAD menunjuk node ${rawValue}.`,
      outcome: "success",
    });
    return finalizeSteps(steps);
  }

  if (listType === "doubly") {
    const tailIdx = snapshot.length - 1;
    steps.push({
      nodes: snapshot,
      currentIndex: tailIdx,
      pendingNode: newNode,
      algoStepIndex: 1,
      phase: "found-tail",
      statusTitle: `Akses langsung node TAIL (${snapshot[tailIdx].value})`,
      statusText: `Pada Doubly Linked List tersedia penanda TAIL, jadi penyisipan di akhir langsung mengakses node ${snapshot[tailIdx].value} tanpa menelusuri dari HEAD.`,
      outcome: "progress",
    });

    const updatedList = [...snapshot, newNode];
    steps.push({
      nodes: updatedList,
      currentIndex: tailIdx,
      connectedNewIndex: updatedList.length - 1,
      tailRedirected: true,
      algoStepIndex: 3,
      phase: "connect",
      statusTitle: `Node ${rawValue} menjadi TAIL baru`,
      statusText: `NEXT node ${snapshot[tailIdx].value} menunjuk ${rawValue}, PREV node ${rawValue} menunjuk ${snapshot[tailIdx].value}, dan TAIL pindah ke ${rawValue}.`,
      outcome: "success",
    });
    return finalizeSteps(steps);
  }

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    algoStepIndex: 1,
    phase: "start",
    statusTitle: "Mulai penelusuran dari HEAD menuju node terakhir",
    statusText:
      listType === "circular"
        ? `Mulai dari HEAD (${snapshot[0].value}) mencari node terakhir yang NEXT-nya menunjuk kembali ke HEAD.`
        : `Mulai dari HEAD (${snapshot[0].value}) mencari node terakhir yang NEXT-nya bernilai NULL.`,
    outcome: "progress",
  });

  for (let i = 0; i < snapshot.length; i += 1) {
    const node = snapshot[i];
    const isLast = i === snapshot.length - 1;

    if (!isLast) {
      const nextNode = snapshot[i + 1];
      steps.push({
        nodes: snapshot,
        currentIndex: i,
        algoStepIndex: 1,
        phase: "traverse",
        statusTitle: `Periksa node ${node.value}`,
        statusText: `NEXT node ${node.value} menunjuk ${nextNode.value} (bukan ujung). Lanjut ke node berikutnya.`,
        outcome: "progress",
      });
    } else {
      steps.push({
        nodes: snapshot,
        currentIndex: i,
        pendingNode: newNode,
        algoStepIndex: 2,
        phase: "found-tail",
        statusTitle: `Node terakhir ditemukan (${node.value})`,
        statusText:
          listType === "circular"
            ? `NEXT pada ${node.value} saat ini kembali ke HEAD (${snapshot[0].value}). Siapkan node baru ${rawValue} di akhir.`
            : `NEXT pada ${node.value} bernilai NULL. Siapkan node baru ${rawValue} di akhir.`,
        outcome: "progress",
      });

      const updatedList = [...snapshot, newNode];
      steps.push({
        nodes: updatedList,
        currentIndex: i,
        connectedNewIndex: updatedList.length - 1,
        algoStepIndex: 3,
        phase: "connect",
        statusTitle: `Sambungkan NEXT node ${node.value} ke ${rawValue}`,
        statusText:
          listType === "circular"
            ? `NEXT pada ${node.value} kini menunjuk ${rawValue}, dan NEXT pada ${rawValue} melingkar kembali ke HEAD (${snapshot[0].value}).`
            : `NEXT pada node terakhir (${node.value}) kini menunjuk node baru (${rawValue}), dan NEXT node ${rawValue} bernilai NULL.`,
        outcome: "success",
      });
    }
  }

  return finalizeSteps(steps);
}

export function buildInsertAtSteps(nodes, rawValue, position, listType = "singly") {
  const snapshot = nodes.map((n) => ({ ...n }));

  if (position < 0 || position > snapshot.length) {
    return finalizeSteps([
      {
        nodes: snapshot,
        algoStepIndex: 0,
        phase: "out-of-bounds",
        statusTitle: `Posisi ${position} di luar jangkauan`,
        statusText: `Posisi sisip yang valid adalah 0 hingga ${snapshot.length}.`,
        outcome: "error",
      },
    ]);
  }

  if (position === 0) {
    return buildInsertHeadSteps(snapshot, rawValue, listType);
  }
  if (position === snapshot.length) {
    return buildInsertTailSteps(snapshot, rawValue, listType);
  }

  const newNode = createNode(rawValue);
  const steps = [];

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    algoStepIndex: 2,
    phase: "start",
    statusTitle: `Cari posisi indeks ke-${position} dari HEAD`,
    statusText: `Menelusuri dari HEAD (${snapshot[0].value}) menuju node ke-${position - 1} sebagai node sebelumnya (prev).`,
    outcome: "progress",
  });

  for (let i = 0; i < position; i += 1) {
    steps.push({
      nodes: snapshot,
      currentIndex: i,
      prevIndex: i > 0 ? i - 1 : null,
      algoStepIndex: 2,
      phase: "traverse",
      statusTitle:
        i === position - 1
          ? `Node sebelum target ditemukan (${snapshot[i].value})`
          : `Lewati node ${snapshot[i].value}`,
      statusText:
        i === position - 1
          ? `Node ${snapshot[i].value} berada di posisi sebelum indeks ${position}. Node baru ${rawValue} akan disisipkan setelahnya (sebelum ${snapshot[position].value}).`
          : `Lanjut mengikuti NEXT ke node ${snapshot[i + 1].value}.`,
      outcome: "progress",
    });
  }

  const updated = [
    ...snapshot.slice(0, position),
    newNode,
    ...snapshot.slice(position),
  ];

  steps.push({
    nodes: updated,
    prevIndex: position - 1,
    connectedNewIndex: position,
    algoStepIndex: 3,
    phase: "done",
    statusTitle: `Node ${rawValue} disisipkan pada posisi ke-${position}`,
    statusText:
      listType === "doubly"
        ? `PREV dan NEXT antara ${snapshot[position - 1].value}, ${rawValue}, dan ${snapshot[position].value} telah tersambung dua arah.`
        : `NEXT pada ${snapshot[position - 1].value} kini menunjuk ${rawValue}, dan NEXT pada ${rawValue} menunjuk ${snapshot[position].value}.`,
    outcome: "success",
  });

  return finalizeSteps(steps);
}

export function buildSearchSteps(
  nodes,
  target,
  listType = "singly",
  direction = "forward"
) {
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      algoStepIndex: 0,
      phase: "empty",
      statusTitle: "List kosong, pencarian berhenti",
      statusText: `HEAD bernilai NULL. Tidak ada node untuk dibandingkan dengan nilai ${target}.`,
      outcome: "not-found",
    });
    return finalizeSteps(steps);
  }

  const isBackward = listType === "doubly" && direction === "backward";
  const startIdx = isBackward ? snapshot.length - 1 : 0;

  steps.push({
    nodes: snapshot,
    currentIndex: startIdx,
    algoStepIndex: 0,
    phase: "start",
    statusTitle: isBackward
      ? `Cari ${target} mundur dari TAIL (${snapshot[startIdx].value})`
      : `Cari nilai ${target} dari HEAD (${snapshot[startIdx].value})`,
    statusText: isBackward
      ? `Doubly Linked List mendukung penelusuran mundur memakai pointer PREV mulai dari TAIL.`
      : `Penelusuran dimulai dari HEAD menuju node pertama (${snapshot[0].value}).`,
    outcome: "progress",
  });

  if (isBackward) {
    for (let i = snapshot.length - 1; i >= 0; i -= 1) {
      const node = snapshot[i];
      if (node.value === target) {
        steps.push({
          nodes: snapshot,
          currentIndex: i,
          foundIndex: i,
          algoStepIndex: 3,
          phase: "found",
          statusTitle: `Nilai ${target} ditemukan`,
          statusText: `DATA node (${node.value}) cocok dengan ${target} saat penelusuran mundur dari TAIL!`,
          outcome: "success",
        });
        return finalizeSteps(steps);
      }

      steps.push({
        nodes: snapshot,
        currentIndex: i,
        algoStepIndex: 2,
        phase: "compare",
        statusTitle: `Bandingkan node ${node.value}`,
        statusText:
          i > 0
            ? `DATA = ${node.value} bukan ${target}. Ikuti pointer PREV mundur ke node ${snapshot[i - 1].value}.`
            : `DATA = ${node.value} bukan ${target}. PREV pada HEAD bernilai NULL.`,
        outcome: "progress",
      });
    }
  } else {
    for (let i = 0; i < snapshot.length; i += 1) {
      const node = snapshot[i];
      if (node.value === target) {
        steps.push({
          nodes: snapshot,
          currentIndex: i,
          foundIndex: i,
          algoStepIndex: 3,
          phase: "found",
          statusTitle: `Nilai ${target} ditemukan`,
          statusText: `Bandingkan DATA node ke-${i + 1} (${node.value}) dengan ${target}: cocok! Pencarian berhenti.`,
          outcome: "success",
        });
        return finalizeSteps(steps);
      }

      const nextText =
        i < snapshot.length - 1
          ? `Lanjut mengikuti NEXT ke node ${snapshot[i + 1].value}.`
          : listType === "circular"
            ? `NEXT pada node ${node.value} kembali ke HEAD (${snapshot[0].value}), satu putaran penuh selesai.`
            : "NEXT pada node ini bernilai NULL, penelusuran mencapai ujung.";

      steps.push({
        nodes: snapshot,
        currentIndex: i,
        algoStepIndex: 2,
        phase: "compare",
        statusTitle: `Bandingkan dengan node ${node.value}`,
        statusText: `DATA = ${node.value} tidak sama dengan ${target}. ${nextText}`,
        outcome: "progress",
      });
    }
  }

  steps.push({
    nodes: snapshot,
    algoStepIndex: 3,
    phase: "not-found",
    statusTitle: `Nilai ${target} tidak ditemukan`,
    statusText:
      listType === "circular"
        ? `Seluruh node sudah diperiksa hingga kembali ke HEAD. Nilai ${target} tidak ada di dalam list.`
        : `Penelusuran mencapai NULL tanpa kecocokan. Nilai ${target} tidak ada di dalam Linked List.`,
    outcome: "not-found",
  });

  return finalizeSteps(steps);
}

export function buildDeleteHeadSteps(nodes, listType = "singly") {
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      algoStepIndex: 0,
      phase: "empty",
      statusTitle: "List kosong, tidak ada node pertama",
      statusText: "HEAD sudah bernilai NULL. Tidak ada node pertama yang dapat dihapus.",
      outcome: "not-found",
    });
    return finalizeSteps(steps);
  }

  const firstVal = snapshot[0].value;
  const isSingleNode = snapshot.length === 1;
  const nextIdx = isSingleNode ? null : 1;
  const nextLabel = isSingleNode ? "NULL" : `node ${snapshot[1].value}`;

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    deletingIndex: 0,
    headMovingToIndex: nextIdx,
    headRedirected: true,
    tailRedirected: isSingleNode && listType === "doubly",
    algoStepIndex: 1,
    phase: "relink-head",
    statusTitle: isSingleNode
      ? `Hapus satu-satunya node (${firstVal})`
      : `Pindahkan HEAD dari node pertama (${firstVal})`,
    statusText: isSingleNode
      ? `Node ${firstVal} adalah satu-satunya node. Setelah dilepas, list menjadi kosong (HEAD = NULL).`
      : listType === "circular"
        ? `HEAD pindah ke ${nextLabel}, dan NEXT node terakhir (${snapshot[snapshot.length - 1].value}) diarahkan ke ${nextLabel}.`
        : `HEAD dipindahkan langsung ke ${nextLabel} sebelum node ${firstVal} dilepas.`,
    outcome: "progress",
  });

  const afterDelete = snapshot.slice(1);
  steps.push({
    nodes: afterDelete,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `Node pertama (${firstVal}) dihapus`,
    statusText:
      afterDelete.length > 0
        ? `HEAD sekarang menunjuk ${afterDelete[0].value}${listType === "doubly" ? " dengan PREV = NULL" : ""}.`
        : "List sekarang kosong (HEAD = NULL).",
    outcome: "success",
  });

  return finalizeSteps(steps);
}

export function buildDeleteSteps(nodes, target, listType = "singly") {
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      algoStepIndex: 0,
      phase: "empty",
      statusTitle: "Tidak dapat menghapus dari list kosong",
      statusText: `HEAD bernilai NULL, sehingga tidak ada node bernilai ${target} yang bisa dihapus.`,
      outcome: "not-found",
    });
    return finalizeSteps(steps);
  }

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    algoStepIndex: 0,
    phase: "start",
    statusTitle: `Cari node bernilai ${target} untuk dihapus`,
    statusText: `Mulai dari HEAD (${snapshot[0].value}) memeriksa nilai setiap node.`,
    outcome: "progress",
  });

  for (let i = 0; i < snapshot.length; i += 1) {
    const node = snapshot[i];
    const prevIdx = i > 0 ? i - 1 : null;

    if (node.value === target) {
      if (i === 0) {
        const isSingleNode = snapshot.length === 1;
        const nextIdx = isSingleNode ? null : 1;
        const nextLabel = isSingleNode ? "NULL" : `node ${snapshot[1].value}`;

        steps.push({
          nodes: snapshot,
          currentIndex: 0,
          deletingIndex: 0,
          headMovingToIndex: nextIdx,
          headRedirected: true,
          tailRedirected: isSingleNode && listType === "doubly",
          algoStepIndex: 1,
          phase: "relink-head",
          statusTitle: isSingleNode
            ? `Satu-satunya node (${node.value}) cocok`
            : `Node pertama (${node.value}) cocok`,
          statusText: isSingleNode
            ? `Node ${node.value} adalah satu-satunya node di list. Menghapusnya membuat HEAD (dan TAIL) menjadi NULL.`
            : `Karena yang dihapus adalah node pertama, HEAD pindah ke ${nextLabel}.`,
          outcome: "progress",
        });

        const afterDelete = snapshot.slice(1);
        steps.push({
          nodes: afterDelete,
          algoStepIndex: 2,
          phase: "done",
          statusTitle: `Node ${node.value} berhasil dihapus`,
          statusText:
            afterDelete.length > 0
              ? `HEAD sekarang menunjuk node ${afterDelete[0].value}.`
              : "List kini kosong (HEAD = NULL).",
          outcome: "success",
        });
        return finalizeSteps(steps);
      }

      const prevNode = snapshot[i - 1];
      const afterIdx = i + 1 < snapshot.length ? i + 1 : null;
      const afterLabel =
        afterIdx !== null
          ? `node ${snapshot[afterIdx].value}`
          : listType === "circular"
            ? `HEAD (${snapshot[0].value})`
            : "NULL";

      steps.push({
        nodes: snapshot,
        currentIndex: i,
        prevIndex: prevIdx,
        deletingIndex: i,
        bypassFromIndex: prevIdx,
        bypassToIndex: afterIdx,
        tailRedirected: afterIdx === null && listType === "doubly",
        algoStepIndex: 2,
        phase: "relink-prev",
        statusTitle: `Node ${node.value} ditemukan`,
        statusText:
          listType === "doubly"
            ? `NEXT node ${prevNode.value} diarahkan ke ${afterLabel}, dan jika ada node sesudahnya PREV-nya diarahkan balik ke ${prevNode.value}.`
            : `NEXT pada node sebelumnya (${prevNode.value}) diarahkan langsung melewati ${node.value} menuju ${afterLabel}.`,
        outcome: "progress",
      });

      const afterDelete = snapshot.filter((_, idx) => idx !== i);
      steps.push({
        nodes: afterDelete,
        currentIndex: i - 1,
        algoStepIndex: 2,
        phase: "done",
        statusTitle: `Node ${node.value} berhasil dihapus`,
        statusText: `NEXT node ${prevNode.value} kini menunjuk ${afterLabel}, dan node ${node.value} dilepas dari rantai.`,
        outcome: "success",
      });
      return finalizeSteps(steps);
    }

    const nextHint =
      i + 1 < snapshot.length
        ? `Lanjut ke node ${snapshot[i + 1].value}.`
        : listType === "circular"
          ? `NEXT kembali ke HEAD (${snapshot[0].value}).`
          : "NEXT bernilai NULL.";

    steps.push({
      nodes: snapshot,
      currentIndex: i,
      prevIndex: prevIdx,
      algoStepIndex: 0,
      phase: "traverse",
      statusTitle: `Lewati node ${node.value}`,
      statusText: `DATA = ${node.value} bukan ${target}. ${nextHint}`,
      outcome: "progress",
    });
  }

  steps.push({
    nodes: snapshot,
    algoStepIndex: 3,
    phase: "not-found",
    statusTitle: `Node ${target} tidak ditemukan`,
    statusText: `Seluruh node telah diperiksa tanpa menemukan nilai ${target}. Rantai tidak berubah.`,
    outcome: "not-found",
  });

  return finalizeSteps(steps);
}
