export const STACK_CAPACITY = 6;
export const INITIAL_STACK_VALUES = [10, 25, 40];

export const STACK_ALGO_STEPS = {
  push: [
    "Periksa apakah jumlah elemen Stack masih di bawah kapasitas maksimal.",
    "Siapkan elemen baru di atas posisi TOP saat ini.",
    "Letakkan elemen di puncak tumpukan dan naikkan penanda TOP.",
  ],
  pop: [
    "Periksa apakah Stack kosong (jika kosong, terjadi Stack Underflow).",
    "Ambil elemen yang ditunjuk oleh penanda TOP.",
    "Turunkan penanda TOP ke elemen di bawahnya (atau NULL jika kosong).",
  ],
  peek: [
    "Periksa apakah Stack kosong (tidak ada TOP untuk dibaca).",
    "Baca nilai pada penanda TOP tanpa mengubah susunan Stack.",
  ],
};

let stackUid = 10;

export function createStackFromValues(values) {
  return values.slice(0, STACK_CAPACITY).map((value) => {
    stackUid += 1;
    return {
      id: `stk-${stackUid}`,
      value,
    };
  });
}

export function createInitialStack() {
  return INITIAL_STACK_VALUES.map((value, idx) => ({
    id: `stk-init-${idx}`,
    value,
  }));
}

function createStackItem(value) {
  stackUid += 1;
  return {
    id: `stk-${stackUid}`,
    value,
  };
}

function finalizeStackSteps(rawSteps) {
  const totalSteps = rawSteps.length;
  return rawSteps.map((step, idx) => ({
    stepNumber: idx + 1,
    totalSteps,
    pendingItem: null,
    pushedIndex: null,
    poppingIndex: null,
    peekIndex: null,
    algoStepIndex: 0,
    ...step,
  }));
}

export function buildStackPushSteps(items, rawValue) {
  const snapshot = items.map((item) => ({ ...item }));
  const newItem = createStackItem(rawValue);
  const steps = [];

  if (snapshot.length >= STACK_CAPACITY) {
    steps.push({
      items: snapshot,
      algoStepIndex: 0,
      phase: "overflow",
      statusTitle: "Stack penuh (Stack Overflow)",
      statusText: `Tumpukan sudah mencapai kapasitas ${STACK_CAPACITY} elemen. Jalankan Pop terlebih dahulu sebelum Push ${rawValue}.`,
      outcome: "error",
    });
    return finalizeStackSteps(steps);
  }

  steps.push({
    items: snapshot,
    pendingItem: newItem,
    algoStepIndex: 1,
    phase: "prepare",
    statusTitle: `Siapkan Push nilai ${rawValue} ke atas TOP`,
    statusText: `Sesuai konsep LIFO (Last In, First Out), elemen baru ${rawValue} masuk melalui bagian paling atas tumpukan.`,
    outcome: "progress",
  });

  const updated = [...snapshot, newItem];
  steps.push({
    items: updated,
    pushedIndex: updated.length - 1,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `Push selesai: ${rawValue} menjadi TOP baru`,
    statusText: `Elemen ${rawValue} diletakkan di puncak tumpukan. Penanda TOP kini menunjuk ${rawValue}.`,
    outcome: "success",
  });

  return finalizeStackSteps(steps);
}

export function buildStackPopSteps(items) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      items: [],
      algoStepIndex: 0,
      phase: "underflow",
      statusTitle: "Stack kosong (Stack Underflow)",
      statusText:
        "Operasi Pop tidak dapat dilakukan karena Stack kosong (tidak ada elemen di posisi TOP).",
      outcome: "error",
    });
    return finalizeStackSteps(steps);
  }

  const topIdx = snapshot.length - 1;
  const topVal = snapshot[topIdx].value;

  steps.push({
    items: snapshot,
    poppingIndex: topIdx,
    algoStepIndex: 1,
    phase: "mark",
    statusTitle: `Ambil elemen teratas (${topVal}) di posisi TOP`,
    statusText: `Mengikuti aturan LIFO, elemen terakhir yang masuk (${topVal}) berada di TOP dan diambil lebih dulu.`,
    outcome: "progress",
  });

  const updated = snapshot.slice(0, -1);
  steps.push({
    items: updated,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `Pop selesai: elemen ${topVal} dikeluarkan`,
    statusText:
      updated.length > 0
        ? `Elemen ${topVal} keluar dari atas tumpukan. TOP bergeser ke ${updated[updated.length - 1].value}.`
        : `Elemen ${topVal} keluar dari tumpukan. Stack sekarang kosong (TOP = NULL).`,
    outcome: "success",
  });

  return finalizeStackSteps(steps);
}

export function buildStackPeekSteps(items) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      items: [],
      algoStepIndex: 0,
      phase: "empty",
      statusTitle: "Stack kosong (Underflow saat Peek)",
      statusText: "Stack sedang kosong, tidak ada elemen TOP untuk diintip. Jalankan Push terlebih dahulu.",
      outcome: "error",
    });
    return finalizeStackSteps(steps);
  }

  const topIdx = snapshot.length - 1;
  const topVal = snapshot[topIdx].value;

  steps.push({
    items: snapshot,
    peekIndex: topIdx,
    algoStepIndex: 1,
    phase: "peek",
    statusTitle: `Peek membaca TOP: nilai ${topVal}`,
    statusText: `Operasi Peek mengintip elemen paling atas (${topVal}) tanpa mengubah atau menghapus isi Stack.`,
    outcome: "success",
  });

  return finalizeStackSteps(steps);
}
