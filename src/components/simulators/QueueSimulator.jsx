"use client";

import { useCallback, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EyeIcon, PlusIcon, TrashIcon } from "@/components/Icons";
import { SimulatorShell } from "@/components/SimulatorShell";
import { parseCustomNumberList } from "@/lib/parseCustomNumbers";
import {
  QUEUE_ALGO_STEPS,
  QUEUE_CAPACITY,
  buildQueueDequeueSteps,
  buildQueueEnqueueSteps,
  buildQueuePeekSteps,
  createInitialQueue,
  createQueueFromValues,
} from "@/lib/queueEngine";
import { useStepPlayback } from "@/lib/useStepPlayback";

const TABS = [
  { id: "enqueue", label: "Enqueue", icon: <PlusIcon size={15} /> },
  { id: "dequeue", label: "Dequeue", icon: <TrashIcon size={15} /> },
  { id: "peek", label: "Peek", icon: <EyeIcon size={15} /> },
];

export function QueueSimulator() {
  const inputId = useId();
  const customInputId = useId();

  const [items, setItems] = useState(() => createInitialQueue());
  const [activeTab, setActiveTab] = useState("enqueue");
  const [valueInput, setValueInput] = useState("104");
  const [customDataInput, setCustomDataInput] = useState("101, 102, 103");
  const [validationError, setValidationError] = useState("");

  const handleCommitStep = useCallback((step) => {
    if (step?.items) setItems(step.items);
  }, []);

  const playback = useStepPlayback({ onCommitStep: handleCommitStep });
  const currentStep = playback.currentStep;
  const displayedItems = currentStep ? currentStep.items : items;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setValidationError("");
    playback.clearRun();
  };

  const handleReset = () => {
    playback.clearRun();
    setValidationError("");
    setItems(createInitialQueue());
    setCustomDataInput("101, 102, 103");
  };

  const handleApplyCustom = (event) => {
    event.preventDefault();
    playback.clearRun();
    const res = parseCustomNumberList(customDataInput, {
      minItems: 0,
      maxItems: QUEUE_CAPACITY,
    });
    if (!res.ok) {
      setValidationError(res.error);
      return;
    }
    setValidationError("");
    setItems(createQueueFromValues(res.values));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (activeTab === "enqueue") {
      const trimmed = valueInput.trim();
      const parsed = Number(trimmed);
      if (!trimmed || !Number.isInteger(parsed) || parsed < -999 || parsed > 9999) {
        setValidationError("Nomor antrean harus bilangan bulat antara -999 hingga 9999.");
        return;
      }
      setValidationError("");
      playback.startRun(buildQueueEnqueueSteps(items, parsed));
      return;
    }

    setValidationError("");
    if (activeTab === "dequeue") {
      playback.startRun(buildQueueDequeueSteps(items));
    } else {
      playback.startRun(buildQueuePeekSteps(items));
    }
  };

  const frontValue = displayedItems.length > 0 ? String(displayedItems[0].value) : "Kosong";
  const rearValue =
    displayedItems.length > 0 ? String(displayedItems[displayedItems.length - 1].value) : "Kosong";

  const customDataPanel = (
    <form onSubmit={handleApplyCustom} className="flex flex-col gap-2 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor={customInputId} className="block text-xs font-semibold text-[var(--ink)]">
          Isi Antrean Kustom (dari FRONT ke REAR, maksimal {QUEUE_CAPACITY} angka)
        </label>
        <input
          id={customInputId}
          type="text"
          value={customDataInput}
          onChange={(e) => {
            setCustomDataInput(e.target.value);
            if (validationError) setValidationError("");
          }}
          placeholder="Contoh: 101, 102, 103"
          className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90"
        >
          Terapkan Antrean
        </button>
        <button
          type="button"
          onClick={() => {
            playback.clearRun();
            setItems([]);
            setCustomDataInput("");
            setValidationError("");
          }}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--danger-ink)]"
        >
          Kosongkan Antrean
        </button>
      </div>
    </form>
  );

  const infoItems = [
    { label: "Jumlah Elemen", value: `${displayedItems.length}/${QUEUE_CAPACITY}` },
    { label: "Elemen Terdepan (FRONT)", value: frontValue },
    { label: "Elemen Terakhir (REAR)", value: rearValue },
  ];

  const controls = (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end justify-between gap-3">
      {activeTab === "enqueue" ? (
        <div className="w-44 sm:w-56">
          <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--ink)]">
            Nilai Enqueue ke REAR
          </label>
          <input
            id={inputId}
            type="number"
            inputMode="numeric"
            value={valueInput}
            onChange={(e) => {
              setValueInput(e.target.value);
              if (validationError) setValidationError("");
            }}
            placeholder="104"
            className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
          />
        </div>
      ) : (
        <p className="text-sm font-medium text-[var(--ink-muted)]">
          {activeTab === "dequeue"
            ? "Layani dan keluarkan elemen terdepan di FRONT."
            : "Intip elemen terdepan di FRONT tanpa menghapusnya."}
        </p>
      )}

      <button
        type="submit"
        className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
      >
        {activeTab === "enqueue"
          ? "Enqueue ke REAR"
          : activeTab === "dequeue"
            ? "Dequeue FRONT"
            : "Peek FRONT"}
      </button>
    </form>
  );

  const stage = (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono-code font-semibold text-[var(--cobalt)]">
          &lt;- Keluar (FRONT)
        </span>
        <span className="font-mono-code font-semibold text-[var(--accent)]">
          Masuk (REAR) &lt;-
        </span>
      </div>

      <div className="overflow-x-auto pb-1 pt-1">
        <div className="flex min-h-[124px] min-w-[460px] items-center gap-3 rounded-xl border-y-2 border-[var(--border-strong)] bg-[var(--surface-muted)]/40 px-4 py-3">
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, idx) => {
              const isFront = idx === 0;
              const isRear = idx === displayedItems.length - 1;
              const isDequeuing = currentStep?.dequeuingIndex === idx;
              const isEnqueued = currentStep?.enqueuedIndex === idx;
              const isPeek = currentStep?.peekIndex === idx;

              let boxStyle = "border-[var(--border-strong)] bg-[var(--surface)]";
              if (isDequeuing) {
                boxStyle = "border-[var(--danger-ink)] bg-[var(--danger-bg)]";
              } else if (isEnqueued || isPeek) {
                boxStyle = "border-[var(--success-ink)] bg-[var(--success-bg)]";
              } else if (isFront) {
                boxStyle = "border-[var(--cobalt)] bg-[var(--cobalt-soft)]";
              } else if (isRear) {
                boxStyle = "border-[var(--accent)] bg-[var(--accent-soft)]";
              }

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 30, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -32, scale: 0.85 }}
                  className="flex flex-col items-center"
                >
                  <div className="mb-1.5 flex gap-1">
                    {isFront ? (
                      <motion.span
                        layoutId="queue-front-badge"
                        className="font-mono-code rounded bg-[var(--cobalt)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--cobalt-ink)]"
                      >
                        FRONT
                      </motion.span>
                    ) : null}
                    {isRear ? (
                      <motion.span
                        layoutId="queue-rear-badge"
                        className="font-mono-code rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--accent-ink)]"
                      >
                        REAR
                      </motion.span>
                    ) : null}
                    {!isFront && !isRear ? (
                      <span className="font-mono-code px-1.5 py-0.5 text-[10px] text-[var(--ink-muted)]">
                        #{idx + 1}
                      </span>
                    ) : null}
                  </div>

                  <div
                    className={`flex h-16 min-w-[82px] flex-col items-center justify-center rounded-lg border-2 px-3 ${boxStyle}`}
                  >
                    <span className="font-mono-code text-lg font-bold text-[var(--ink)]">
                      {item.value}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          <AnimatePresence>
            {currentStep?.pendingItem ? (
              <motion.div
                key={`q-pending-${currentStep.pendingItem.id}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="ml-auto flex flex-col items-center"
              >
                <span className="font-mono-code mb-1.5 rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--accent-ink)]">
                  Masuk REAR
                </span>
                <div className="flex h-16 min-w-[82px] items-center justify-center rounded-lg border-2 border-dashed border-[var(--accent)] bg-[var(--surface)] px-3">
                  <span className="font-mono-code text-lg font-bold text-[var(--ink)]">
                    {currentStep.pendingItem.value}
                  </span>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {displayedItems.length === 0 && !currentStep?.pendingItem ? (
            <div className="w-full text-center font-mono-code text-xs text-[var(--ink-muted)]">
              Antrean kosong (FRONT = NULL, REAR = NULL)
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );

  const bankNote = (
    <div>
      <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
        Contoh Penerapan Materi: Sistem Antrean Bank
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
        Pada sistem antrean bank, nasabah baru yang mengambil nomor antrean masuk ke
        bagian belakang (Enqueue di REAR). Ketika teller siap melayani, sistem memanggil
        nomor paling depan yang datang lebih awal (Dequeue di FRONT) agar pelayanan adil
        sesuai konsep FIFO.
      </p>
    </div>
  );

  return (
    <SimulatorShell
      title="Queue"
      customDataPanel={customDataPanel}
      infoItems={infoItems}
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      tabPanelId="panel-operasi-queue"
      controls={controls}
      validationError={validationError}
      stage={stage}
      algorithmSteps={QUEUE_ALGO_STEPS[activeTab]}
      playback={playback}
      onReset={handleReset}
      idleTitle="Siap Menguji Queue (FIFO)"
      idleText="Pilih Enqueue, Dequeue, atau Peek lalu tekan tombol aksi untuk melihat animasi antrean."
      footerNote={bankNote}
    />
  );
}
