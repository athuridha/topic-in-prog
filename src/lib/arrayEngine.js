export const ARRAY_CAPACITY = 7;
export const INITIAL_ARRAY_VALUES = [14, 29, 8, 41, 63];

export const ARRAY_ALGO_STEPS = {
  insert: [
    "Periksa kapasitas Array (maksimal 7) dan pastikan indeks berada di rentang 0 sampai panjang aktif.",
    "Jika menyisipkan di awal atau tengah, geser elemen mulai dari indeks target satu langkah ke kanan.",
    "Simpan nilai elemen baru pada slot indeks target.",
    "Perbarui jumlah elemen aktif dan indeks yang terakhir diakses.",
  ],
  read: [
    "Periksa apakah indeks target berada di rentang indeks elemen yang terisi.",
    "Hitung alamat slot indeks secara langsung (random access) tanpa menelusuri dari awal.",
    "Kembalikan nilai elemen pada indeks target dan catat indeks terakhir diakses.",
  ],
  remove: [
    "Periksa apakah indeks target berada di rentang indeks terisi.",
    "Tandai dan kosongkan elemen pada indeks target.",
    "Geser seluruh elemen di sebelah kanan indeks target satu posisi ke kiri menutup celah.",
  ],
};

let arrUid = 10;

export function createArrayFromValues(values) {
  return values.slice(0, ARRAY_CAPACITY).map((value) => {
    arrUid += 1;
    return {
      id: `arr-${arrUid}`,
      value,
    };
  });
}

export function createInitialArray() {
  return INITIAL_ARRAY_VALUES.map((value, idx) => ({
    id: `arr-init-${idx}`,
    value,
  }));
}

function createArrayItem(value) {
  arrUid += 1;
  return {
    id: `arr-${arrUid}`,
    value,
  };
}

function finalizeArraySteps(rawSteps) {
  const totalSteps = rawSteps.length;
  return rawSteps.map((step, idx) => ({
    stepNumber: idx + 1,
    totalSteps,
    activeIndex: null,
    highlightedIndices: [],
    foundIndex: null,
    insertedIndex: null,
    removingIndex: null,
    lastAccessedIndex: null,
    algoStepIndex: 0,
    ...step,
  }));
}

export function buildArrayInsertSteps(items, rawValue, targetIndex) {
  const snapshot = items.map((item) => ({ ...item }));
  const newItem = createArrayItem(rawValue);
  const steps = [];

  if (snapshot.length >= ARRAY_CAPACITY) {
    steps.push({
      items: snapshot,
      algoStepIndex: 0,
      phase: "full",
      statusTitle: "Array sudah penuh (kapasitas tetap tercapai)",
      statusText: `Ukuran Array tetap (${ARRAY_CAPACITY} slot). Hapus salah satu elemen terlebih dahulu sebelum menyisipkan nilai ${rawValue}.`,
      outcome: "error",
    });
    return finalizeArraySteps(steps);
  }

  if (targetIndex < 0 || targetIndex > snapshot.length) {
    steps.push({
      items: snapshot,
      algoStepIndex: 0,
      phase: "out-of-bounds",
      statusTitle: `Indeks [${targetIndex}] di luar jangkauan`,
      statusText: `Indeks sisip yang valid saat ini adalah 0 sampai ${snapshot.length}. Tidak boleh melompati slot kosong pada Array.`,
      outcome: "error",
    });
    return finalizeArraySteps(steps);
  }

  const posLabel =
    targetIndex === 0
      ? "awal (indeks 0)"
      : targetIndex === snapshot.length
        ? `akhir (indeks ${targetIndex})`
        : `tengah (indeks ${targetIndex})`;

  steps.push({
    items: snapshot,
    activeIndex: targetIndex < snapshot.length ? targetIndex : null,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 0,
    phase: "prepare",
    statusTitle: `Validasi sisip nilai ${rawValue} di ${posLabel}`,
    statusText:
      targetIndex < snapshot.length
        ? `Indeks [${targetIndex}] valid. Elemen dari indeks ${targetIndex} hingga ${snapshot.length - 1} perlu digeser ke kanan.`
        : `Indeks [${targetIndex}] valid di ujung akhir, tidak ada elemen yang perlu digeser.`,
    outcome: "progress",
  });

  if (targetIndex < snapshot.length) {
    const shiftedIndices = [];
    for (let i = targetIndex; i < snapshot.length; i += 1) {
      shiftedIndices.push(i);
    }
    steps.push({
      items: snapshot,
      highlightedIndices: shiftedIndices,
      lastAccessedIndex: targetIndex,
      algoStepIndex: 1,
      phase: "shift",
      statusTitle: `Geser ${shiftedIndices.length} elemen ke kanan`,
      statusText: `Elemen pada indeks [${shiftedIndices.join(", ")}] bergeser satu slot ke kanan membuka ruang di indeks [${targetIndex}].`,
      outcome: "progress",
    });
  }

  const updated = [
    ...snapshot.slice(0, targetIndex),
    newItem,
    ...snapshot.slice(targetIndex),
  ];

  steps.push({
    items: updated,
    activeIndex: targetIndex,
    insertedIndex: targetIndex,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 3,
    phase: "done",
    statusTitle: `Nilai ${rawValue} berhasil disisipkan di indeks [${targetIndex}]`,
    statusText: `Elemen ${rawValue} menempati indeks [${targetIndex}]. Total elemen kini ${updated.length} dari kapasitas ${ARRAY_CAPACITY}.`,
    outcome: "success",
  });

  return finalizeArraySteps(steps);
}

export function buildArrayReadSteps(items, targetIndex) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (targetIndex < 0 || targetIndex >= snapshot.length) {
    steps.push({
      items: snapshot,
      algoStepIndex: 0,
      phase: "out-of-bounds",
      statusTitle: `Indeks [${targetIndex}] di luar jangkauan`,
      statusText:
        snapshot.length === 0
          ? `Array sedang kosong, sehingga indeks [${targetIndex}] tidak dapat diakses.`
          : `Indeks terisi saat ini hanya 0 sampai ${snapshot.length - 1}. Indeks [${targetIndex}] berada di luar jangkauan elemen aktif.`,
      outcome: "error",
    });
    return finalizeArraySteps(steps);
  }

  steps.push({
    items: snapshot,
    activeIndex: targetIndex,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 1,
    phase: "locate",
    statusTitle: `Akses langsung (random access) ke indeks [${targetIndex}]`,
    statusText: `Array melompat langsung ke slot indeks [${targetIndex}] tanpa menelusuri indeks 0 sampai ${Math.max(0, targetIndex - 1)}.`,
    outcome: "progress",
  });

  steps.push({
    items: snapshot,
    activeIndex: targetIndex,
    foundIndex: targetIndex,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `Elemen pada indeks [${targetIndex}] adalah ${snapshot[targetIndex].value}`,
    statusText: `Pembacaan selesai. Nilai di indeks [${targetIndex}] = ${snapshot[targetIndex].value}.`,
    outcome: "success",
  });

  return finalizeArraySteps(steps);
}

export function buildArrayRemoveSteps(items, targetIndex) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (targetIndex < 0 || targetIndex >= snapshot.length) {
    steps.push({
      items: snapshot,
      algoStepIndex: 0,
      phase: "out-of-bounds",
      statusTitle: `Indeks [${targetIndex}] di luar jangkauan`,
      statusText:
        snapshot.length === 0
          ? "Array sedang kosong, tidak ada elemen yang bisa dihapus."
          : `Indeks terisi hanya 0 sampai ${snapshot.length - 1}. Indeks [${targetIndex}] tidak valid untuk dihapus.`,
      outcome: "error",
    });
    return finalizeArraySteps(steps);
  }

  const targetVal = snapshot[targetIndex].value;
  steps.push({
    items: snapshot,
    activeIndex: targetIndex,
    removingIndex: targetIndex,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 1,
    phase: "mark",
    statusTitle: `Tandai elemen ${targetVal} pada indeks [${targetIndex}]`,
    statusText:
      targetIndex < snapshot.length - 1
        ? `Elemen ${targetVal} pada indeks [${targetIndex}] akan dihapus, lalu elemen di sebelah kanan bergeser ke kiri.`
        : `Elemen ${targetVal} berada di posisi akhir terisi ([${targetIndex}]), langsung dikosongkan.`,
    outcome: "progress",
  });

  const updated = snapshot.filter((_, idx) => idx !== targetIndex);
  const shiftedRight = [];
  for (let i = targetIndex; i < updated.length; i += 1) {
    shiftedRight.push(i);
  }

  steps.push({
    items: updated,
    highlightedIndices: shiftedRight,
    lastAccessedIndex: updated.length > 0 ? Math.min(targetIndex, updated.length - 1) : null,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `Elemen ${targetVal} di indeks [${targetIndex}] dihapus`,
    statusText:
      shiftedRight.length > 0
        ? `Elemen sebelah kanan bergeser ke kiri mengisi indeks [${shiftedRight.join(", ")}] menutup celah.`
        : `Slot [${targetIndex}] kini kosong. Jumlah elemen tersisa: ${updated.length}.`,
    outcome: "success",
  });

  return finalizeArraySteps(steps);
}
