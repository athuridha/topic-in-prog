export const ARRAY_CAPACITY = 8;
export const INITIAL_ARRAY_VALUES = [14, 29, 8, 41, 63, 19, 52, 7];

export const ARRAY_ALGO_STEPS = {
  classic: [
    "Set / Get a[i]: Periksa indeks [i] berada pada rentang 0 sampai panjang aktif - 1.",
    "Hitung alamat slot indeks secara langsung (alamat awal + i x ukuran) tanpa menelusuri dari awal -> O(1).",
    "Search nilai: Jika indeks belum diketahui, periksa elemen satu per satu dari [0] hingga ditemukan -> O(n).",
  ],
  insert: [
    "Periksa kapasitas Array (maksimal 8) dan pastikan indeks berada di rentang 0 sampai panjang aktif.",
    "Jika menyisipkan di awal atau tengah, geser elemen mulai dari indeks target satu langkah ke kanan.",
    "Simpan nilai elemen baru pada slot indeks target.",
    "Perbarui jumlah elemen aktif dan indeks yang terakhir diakses.",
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

export function buildArraySetSteps(items, newValue, targetIndex) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (targetIndex < 0 || targetIndex >= snapshot.length) {
    steps.push({
      items: snapshot,
      algoStepIndex: 0,
      phase: "out-of-bounds",
      statusTitle: `Indeks [${targetIndex}] di luar jangkauan (Index Out of Bounds)`,
      statusText:
        snapshot.length === 0
          ? "Array sedang kosong. Terapkan isi terlebih dahulu sebelum menjalankan Set a[i]."
          : `Indeks harus bilangan bulat 0 sampai ${snapshot.length - 1}. Di luar rentang ini terjadi index out of bounds.`,
      outcome: "error",
    });
    return finalizeArraySteps(steps);
  }

  const oldValue = snapshot[targetIndex].value;
  steps.push({
    items: snapshot,
    activeIndex: targetIndex,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 1,
    phase: "locate",
    statusTitle: `Lompat langsung ke indeks [${targetIndex}]`,
    statusText: `Menuju indeks [${targetIndex}] tanpa membuka elemen lain (sebelumnya bernilai ${oldValue}).`,
    outcome: "progress",
  });

  const updated = snapshot.map((item, idx) =>
    idx === targetIndex ? { id: item.id, value: newValue } : item
  );

  steps.push({
    items: updated,
    activeIndex: targetIndex,
    insertedIndex: targetIndex,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 1,
    phase: "done",
    statusTitle: `a[${targetIndex}] = ${newValue} (O(1))`,
    statusText: `Nilai indeks [${targetIndex}] diubah dari ${oldValue} menjadi ${newValue}. Cukup 1 langkah langsung.`,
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
          : `Indeks terisi saat ini hanya 0 sampai ${snapshot.length - 1}. Indeks [${targetIndex}] berada di luar jangkauan.`,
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
    statusTitle: `Akses langsung (Get a[${targetIndex}])`,
    statusText: `Alamat slot [${targetIndex}] dihitung langsung dari indeks tanpa menelusuri [0..${Math.max(0, targetIndex - 1)}].`,
    outcome: "progress",
  });

  steps.push({
    items: snapshot,
    activeIndex: targetIndex,
    foundIndex: targetIndex,
    lastAccessedIndex: targetIndex,
    algoStepIndex: 1,
    phase: "done",
    statusTitle: `a[${targetIndex}] = ${snapshot[targetIndex].value} (O(1))`,
    statusText: `Pembacaan selesai. Nilai pada indeks [${targetIndex}] adalah ${snapshot[targetIndex].value}.`,
    outcome: "success",
  });

  return finalizeArraySteps(steps);
}

export function buildArraySearchSteps(items, targetValue) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      items: snapshot,
      algoStepIndex: 2,
      phase: "empty",
      statusTitle: "Array kosong",
      statusText: `Tidak ada elemen untuk mencari nilai ${targetValue}.`,
      outcome: "not-found",
    });
    return finalizeArraySteps(steps);
  }

  for (let i = 0; i < snapshot.length; i += 1) {
    const val = snapshot[i].value;
    const isMatch = val === targetValue;
    steps.push({
      items: snapshot,
      activeIndex: i,
      foundIndex: isMatch ? i : null,
      lastAccessedIndex: i,
      algoStepIndex: 2,
      phase: isMatch ? "done" : "scan",
      statusTitle: isMatch
        ? `Ditemukan ${targetValue} di indeks [${i}] (O(n))`
        : `Cek indeks [${i}]: ${val} != ${targetValue}`,
      statusText: isMatch
        ? `Nilai ${targetValue} ketemu di indeks [${i}] setelah ${i + 1} perbandingan.`
        : `Apakah a[${i}] (${val}) = ${targetValue}? Bukan, lanjut memeriksa indeks berikutnya.`,
      outcome: isMatch ? "success" : "progress",
    });

    if (isMatch) {
      return finalizeArraySteps(steps);
    }
  }

  steps.push({
    items: snapshot,
    algoStepIndex: 2,
    phase: "not-found",
    statusTitle: `Nilai ${targetValue} tidak ditemukan (O(n))`,
    statusText: `${targetValue} tidak ada setelah memeriksa seluruh ${snapshot.length} elemen dari indeks [0] sampai [${snapshot.length - 1}].`,
    outcome: "not-found",
  });

  return finalizeArraySteps(steps);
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
      statusTitle: "Array sudah penuh (8/8 slot terisi)",
      statusText: `Ukuran Array tetap (${ARRAY_CAPACITY} slot). Untuk menimpa gunakan "Set a[i]", atau hapus salah satu slot di tab "Hapus (Geser)" sebelum menyisipkan ${rawValue}.`,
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
      statusTitle: `Geser ${shiftedIndices.length} elemen ke kanan (O(n))`,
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
    statusTitle: `Nilai ${rawValue} disisipkan di indeks [${targetIndex}]`,
    statusText: `Elemen ${rawValue} menempati indeks [${targetIndex}]. Total elemen kini ${updated.length} dari kapasitas ${ARRAY_CAPACITY}.`,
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
        ? `Elemen ${targetVal} pada indeks [${targetIndex}] dihapus, lalu elemen di sebelah kanan bergeser ke kiri.`
        : `Elemen ${targetVal} berada di posisi akhir ([${targetIndex}]), langsung dikosongkan.`,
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
