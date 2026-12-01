export const QUEUE_CAPACITY = 6;
export const INITIAL_QUEUE_VALUES = [101, 102, 103];

export const QUEUE_ALGO_STEPS = {
  enqueue: [
    "Periksa apakah antrean masih di bawah kapasitas maksimal.",
    "Siapkan elemen baru di pintu masuk ujung belakang (REAR).",
    "Tambahkan elemen ke REAR dan perbarui penanda REAR.",
  ],
  dequeue: [
    "Periksa apakah antrean sedang kosong.",
    "Ambil elemen terdepan yang ditunjuk oleh penanda FRONT.",
    "Geser antrean ke depan sehingga elemen berikutnya menjadi FRONT baru.",
  ],
  peek: [
    "Periksa apakah antrean memiliki elemen di FRONT.",
    "Baca nilai pada ujung FRONT tanpa mengeluarkannya dari antrean.",
  ],
};

let queueUid = 10;

export function createQueueFromValues(values) {
  return values.slice(0, QUEUE_CAPACITY).map((value) => {
    queueUid += 1;
    return {
      id: `que-${queueUid}`,
      value,
    };
  });
}

export function createInitialQueue() {
  return INITIAL_QUEUE_VALUES.map((value, idx) => ({
    id: `que-init-${idx}`,
    value,
  }));
}

function createQueueItem(value) {
  queueUid += 1;
  return {
    id: `que-${queueUid}`,
    value,
  };
}

function finalizeQueueSteps(rawSteps) {
  const totalSteps = rawSteps.length;
  return rawSteps.map((step, idx) => ({
    stepNumber: idx + 1,
    totalSteps,
    pendingItem: null,
    enqueuedIndex: null,
    dequeuingIndex: null,
    peekIndex: null,
    algoStepIndex: 0,
    ...step,
  }));
}

export function buildQueueEnqueueSteps(items, rawValue) {
  const snapshot = items.map((item) => ({ ...item }));
  const newItem = createQueueItem(rawValue);
  const steps = [];

  if (snapshot.length >= QUEUE_CAPACITY) {
    steps.push({
      items: snapshot,
      algoStepIndex: 0,
      phase: "full",
      statusTitle: "Antrean penuh",
      statusText: `Antrean sudah mencapai kapasitas ${QUEUE_CAPACITY} elemen. Jalankan Dequeue terlebih dahulu sebelum Enqueue ${rawValue}.`,
      outcome: "error",
    });
    return finalizeQueueSteps(steps);
  }

  steps.push({
    items: snapshot,
    pendingItem: newItem,
    algoStepIndex: 1,
    phase: "prepare",
    statusTitle: `Siapkan Enqueue nomor ${rawValue} di ujung REAR`,
    statusText: `Pada Queue FIFO, elemen baru (${rawValue}) masuk melalui ujung belakang (REAR).`,
    outcome: "progress",
  });

  const updated = [...snapshot, newItem];
  steps.push({
    items: updated,
    enqueuedIndex: updated.length - 1,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `Enqueue selesai: ${rawValue} berada di REAR`,
    statusText: `Nomor ${rawValue} masuk ke antrean paling belakang. REAR kini menunjuk ${rawValue}, sementara FRONT tetap di ${updated[0].value}.`,
    outcome: "success",
  });

  return finalizeQueueSteps(steps);
}

export function buildQueueDequeueSteps(items) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      items: [],
      algoStepIndex: 0,
      phase: "empty",
      statusTitle: "Antrean kosong (tidak dapat Dequeue)",
      statusText: "Antrean sedang kosong (FRONT = NULL), tidak ada elemen yang dapat dilayani.",
      outcome: "error",
    });
    return finalizeQueueSteps(steps);
  }

  const frontVal = snapshot[0].value;
  steps.push({
    items: snapshot,
    dequeuingIndex: 0,
    algoStepIndex: 1,
    phase: "mark",
    statusTitle: `Layani elemen terdepan (${frontVal}) pada FRONT`,
    statusText: `Sesuai prinsip FIFO (First In, First Out), elemen yang paling awal masuk (${frontVal}) di posisi FRONT keluar lebih dulu.`,
    outcome: "progress",
  });

  const updated = snapshot.slice(1);
  steps.push({
    items: updated,
    algoStepIndex: 2,
    phase: "done",
    statusTitle: `Dequeue selesai: ${frontVal} keluar dari FRONT`,
    statusText:
      updated.length > 0
        ? `Setelah ${frontVal} keluar, antrean bergeser maju. Penanda FRONT kini menunjuk ${updated[0].value}.`
        : `Elemen ${frontVal} keluar. Antrean kini kosong (FRONT dan REAR kosong).`,
    outcome: "success",
  });

  return finalizeQueueSteps(steps);
}

export function buildQueuePeekSteps(items) {
  const snapshot = items.map((item) => ({ ...item }));
  const steps = [];

  if (snapshot.length === 0) {
    steps.push({
      items: [],
      algoStepIndex: 0,
      phase: "empty",
      statusTitle: "Antrean kosong (tidak ada FRONT untuk Peek)",
      statusText: "Antrean sedang kosong. Tambahkan elemen memakai Enqueue sebelum Peek.",
      outcome: "error",
    });
    return finalizeQueueSteps(steps);
  }

  const frontVal = snapshot[0].value;
  steps.push({
    items: snapshot,
    peekIndex: 0,
    algoStepIndex: 1,
    phase: "peek",
    statusTitle: `Peek membaca FRONT: nilai ${frontVal}`,
    statusText: `Operasi Peek memeriksa elemen terdepan (${frontVal}) pada posisi FRONT tanpa menghapusnya dari antrean.`,
    outcome: "success",
  });

  return finalizeQueueSteps(steps);
}
