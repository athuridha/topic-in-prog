export const INITIAL_VALUES = [12, 27, 35, 42, 18];

export function createInitialNodes() {
  return INITIAL_VALUES.map((value, idx) => ({
    id: `init-${idx + 1}`,
    value,
  }));
}

let uidCounter = 100;
export function createNode(value) {
  uidCounter += 1;
  return {
    id: `node-${uidCounter}`,
    value,
  };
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
    connectedNewIndex: null,
    headMovingToIndex: null,
    headRedirected: false,
    ...step,
  }));
}

export function buildInsertTailSteps(nodes, rawValue) {
  const newNode = createNode(rawValue);
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      pendingNode: newNode,
      headRedirected: true,
      phase: "prepare",
      statusTitle: "Linked List masih kosong",
      statusText: `HEAD saat ini menunjuk NULL. Node baru bernilai ${rawValue} (NEXT = NULL) disiapkan untuk menjadi node pertama.`,
      outcome: "progress",
    });

    const nextList = [newNode];
    steps.push({
      nodes: nextList,
      connectedNewIndex: 0,
      phase: "done",
      statusTitle: "Node baru menjadi HEAD",
      statusText: `HEAD kini menunjuk node baru ${rawValue}, dan NEXT pada node ${rawValue} bernilai NULL.`,
      outcome: "success",
    });

    return finalizeSteps(steps);
  }

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    phase: "start",
    statusTitle: "Mulai penyisipan di akhir",
    statusText: `Mulai penelusuran satu arah dari HEAD ke node pertama (${snapshot[0].value}) untuk mencari node terakhir yang NEXT-nya bernilai NULL.`,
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
        phase: "traverse",
        statusTitle: `Periksa node ${node.value}`,
        statusText: `NEXT pada node ${node.value} menunjuk node ${nextNode.value} (bukan NULL). Lanjut mengikuti pointer NEXT ke node berikutnya.`,
        outcome: "progress",
      });
    } else {
      steps.push({
        nodes: snapshot,
        currentIndex: i,
        pendingNode: newNode,
        phase: "found-tail",
        statusTitle: `Node terakhir ditemukan (${node.value})`,
        statusText: `NEXT pada node ${node.value} bernilai NULL. Siapkan node baru bernilai ${rawValue} dengan NEXT = NULL di sebelah kanan.`,
        outcome: "progress",
      });

      const updatedList = [...snapshot, newNode];
      steps.push({
        nodes: updatedList,
        currentIndex: i,
        connectedNewIndex: updatedList.length - 1,
        phase: "connect",
        statusTitle: "Sambungkan pointer NEXT",
        statusText: `NEXT pada node terakhir (${node.value}) kini menunjuk node baru (${rawValue}). NEXT pada node ${rawValue} tetap bernilai NULL.`,
        outcome: "success",
      });
    }
  }

  return finalizeSteps(steps);
}

export function buildSearchSteps(nodes, target) {
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      phase: "empty",
      statusTitle: "Pencarian pada list kosong",
      statusText: `HEAD langsung menunjuk NULL. Tidak ada node untuk dibandingkan dengan nilai ${target}.`,
      outcome: "not-found",
    });
    return finalizeSteps(steps);
  }

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    phase: "start",
    statusTitle: `Cari nilai ${target} dari HEAD`,
    statusText: `Penelusuran satu arah dimulai dari HEAD menuju node pertama (${snapshot[0].value}).`,
    outcome: "progress",
  });

  for (let i = 0; i < snapshot.length; i += 1) {
    const node = snapshot[i];
    if (node.value === target) {
      steps.push({
        nodes: snapshot,
        currentIndex: i,
        foundIndex: i,
        phase: "found",
        statusTitle: `Nilai ${target} ditemukan`,
        statusText: `Bandingkan DATA node pada indeks ke-${i} (${node.value}) dengan ${target}: cocok! Pencarian berhenti.`,
        outcome: "success",
      });
      return finalizeSteps(steps);
    }

    const nextText =
      i < snapshot.length - 1
        ? `Lanjut mengikuti NEXT ke node ${snapshot[i + 1].value}.`
        : "NEXT pada node ini bernilai NULL, penelusuran mencapai ujung.";

    steps.push({
      nodes: snapshot,
      currentIndex: i,
      phase: "compare",
      statusTitle: `Bandingkan dengan node ${node.value}`,
      statusText: `DATA = ${node.value} tidak sama dengan ${target}. ${nextText}`,
      outcome: "progress",
    });
  }

  steps.push({
    nodes: snapshot,
    phase: "not-found",
    statusTitle: `Nilai ${target} tidak ditemukan`,
    statusText: `Penelusuran mencapai NULL setelah memeriksa seluruh node. Nilai ${target} tidak ada di dalam Linked List.`,
    outcome: "not-found",
  });

  return finalizeSteps(steps);
}

export function buildDeleteSteps(nodes, target) {
  const snapshot = nodes.map((n) => ({ ...n }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      nodes: [],
      phase: "empty",
      statusTitle: "Tidak dapat menghapus dari list kosong",
      statusText: `HEAD sudah menunjuk NULL, sehingga tidak ada node bernilai ${target} yang bisa dihapus.`,
      outcome: "not-found",
    });
    return finalizeSteps(steps);
  }

  steps.push({
    nodes: snapshot,
    currentIndex: 0,
    phase: "start",
    statusTitle: `Cari node ${target} untuk dihapus`,
    statusText: `Mulai dari HEAD (${snapshot[0].value}). Selama menelusuri satu arah, sistem mencatat node sebelumnya agar NEXT dapat diarahkan ulang.`,
    outcome: "progress",
  });

  for (let i = 0; i < snapshot.length; i += 1) {
    const node = snapshot[i];
    const prevIdx = i > 0 ? i - 1 : null;

    if (node.value === target) {
      if (i === 0) {
        const nextIdx = snapshot.length > 1 ? 1 : null;
        const nextLabel = snapshot.length > 1 ? `node ${snapshot[1].value}` : "NULL";

        steps.push({
          nodes: snapshot,
          currentIndex: 0,
          deletingIndex: 0,
          headMovingToIndex: nextIdx,
          headRedirected: true,
          phase: "relink-head",
          statusTitle: `Node pertama (${node.value}) cocok`,
          statusText: `Karena yang dihapus adalah node pertama, HEAD pindah menunjuk ${nextLabel} sebelum node ${node.value} dilepas.`,
          outcome: "progress",
        });

        const afterDelete = snapshot.slice(1);
        steps.push({
          nodes: afterDelete,
          phase: "done",
          statusTitle: `Node ${node.value} berhasil dihapus`,
          statusText:
            afterDelete.length > 0
              ? `HEAD sekarang menunjuk node ${afterDelete[0].value}.`
              : "HEAD sekarang bernilai NULL karena seluruh node sudah terhapus.",
          outcome: "success",
        });

        return finalizeSteps(steps);
      }

      const prevNode = snapshot[i - 1];
      const afterIdx = i + 1 < snapshot.length ? i + 1 : null;
      const afterLabel =
        afterIdx !== null ? `node ${snapshot[afterIdx].value}` : "NULL";

      steps.push({
        nodes: snapshot,
        currentIndex: i,
        prevIndex: prevIdx,
        deletingIndex: i,
        bypassFromIndex: prevIdx,
        bypassToIndex: afterIdx,
        phase: "relink-prev",
        statusTitle: `Node ${node.value} ditemukan`,
        statusText: `Arahkan NEXT pada node sebelumnya (${prevNode.value}) langsung melewati node ${node.value} menuju ${afterLabel}.`,
        outcome: "progress",
      });

      const afterDelete = snapshot.filter((_, idx) => idx !== i);
      steps.push({
        nodes: afterDelete,
        currentIndex: i - 1,
        phase: "done",
        statusTitle: `Node ${node.value} berhasil dihapus`,
        statusText: `NEXT pada node ${prevNode.value} kini terhubung langsung ke ${afterLabel}, sehingga node ${node.value} keluar dari rantai.`,
        outcome: "success",
      });

      return finalizeSteps(steps);
    }

    const nextHint =
      i + 1 < snapshot.length
        ? `Lanjut ke node ${snapshot[i + 1].value} sambil menyimpan node ${node.value} sebagai node sebelumnya.`
        : "NEXT pada node ini bernilai NULL.";

    steps.push({
      nodes: snapshot,
      currentIndex: i,
      prevIndex: prevIdx,
      phase: "traverse",
      statusTitle: `Lewati node ${node.value}`,
      statusText: `DATA = ${node.value} bukan ${target}. ${nextHint}`,
      outcome: "progress",
    });
  }

  steps.push({
    nodes: snapshot,
    phase: "not-found",
    statusTitle: `Node ${target} tidak ditemukan`,
    statusText: `Penelusuran mencapai NULL tanpa menemukan nilai ${target}. Rantai Linked List tidak berubah.`,
    outcome: "not-found",
  });

  return finalizeSteps(steps);
}
