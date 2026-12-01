"use client";

import { useCallback, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EyeIcon, PlusIcon, TrashIcon } from "@/components/Icons";
import { SimulatorShell } from "@/components/SimulatorShell";
import { parseCustomNumberList } from "@/lib/parseCustomNumbers";
import {
  STACK_ALGO_STEPS,
  STACK_CAPACITY,
  buildStackPeekSteps,
  buildStackPopSteps,
  buildStackPushSteps,
  createInitialStack,
  createStackFromValues,
} from "@/lib/stackEngine";
import { useStepPlayback } from "@/lib/useStepPlayback";

const TABS = [
  { id: "push", label: "Push", icon: <PlusIcon size={15} /> },
  { id: "pop", label: "Pop", icon: <TrashIcon size={15} /> },
  { id: "peek", label: "Peek", icon: <EyeIcon size={15} /> },
];

export function StackSimulator() {
  const inputId = useId();
  const customInputId = useId();

  const [items, setItems] = useState(() => createInitialStack());
  const [activeTab, setActiveTab] = useState("push");
  const [valueInput, setValueInput] = useState("65");
  const [customDataInput, setCustomDataInput] = useState("10, 25, 40");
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
    setItems(createInitialStack());
    setCustomDataInput("10, 25, 40");
  };

  const handleApplyCustom = (event) => {
    event.preventDefault();
    playback.clearRun();
    const res = parseCustomNumberList(customDataInput, {
      minItems: 0,
      maxItems: STACK_CAPACITY,
    });
    if (!res.ok) {
      setValidationError(res.error);
      return;
    }
    setValidationError("");
    setItems(createStackFromValues(res.values));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (activeTab === "push") {
      const trimmed = valueInput.trim();
      const parsed = Number(trimmed);
      if (!trimmed || !Number.isInteger(parsed) || parsed < -999 || parsed > 9999) {
        setValidationError("Nilai elemen harus bilangan bulat antara -999 hingga 9999.");
        return;
      }
      setValidationError("");
      playback.startRun(buildStackPushSteps(items, parsed));
      return;
    }

    setValidationError("");
    if (activeTab === "pop") {
      playback.startRun(buildStackPopSteps(items));
    } else {
      playback.startRun(buildStackPeekSteps(items));
    }
  };

  const topValue =
    displayedItems.length > 0 ? String(displayedItems[displayedItems.length - 1].value) : "Kosong";

  const customDataPanel = (
    <form onSubmit={handleApplyCustom} className="flex flex-col gap-2 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor={customInputId} className="block text-xs font-semibold text-[var(--ink)]">
          Isi Stack Kustom (dari bawah ke TOP, maksimal {STACK_CAPACITY} angka)
        </label>
        <input
          id={customInputId}
          type="text"
          value={customDataInput}
          onChange={(e) => {
            setCustomDataInput(e.target.value);
            if (validationError) setValidationError("");
          }}
          placeholder="Contoh: 10, 25, 40"
          className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90"
        >
          Terapkan Stack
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
          Kosongkan Stack
        </button>
      </div>
    </form>
  );

  const infoItems = [
    { label: "Jumlah Elemen", value: `${displayedItems.length}/${STACK_CAPACITY}` },
    { label: "Elemen Teratas (TOP)", value: topValue },
    { label: "Konsep", value: "LIFO" },
  ];

  const controls = (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end justify-between gap-3">
      {activeTab === "push" ? (
        <div className="w-44 sm:w-56">
          <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--ink)]">
            Nilai Push ke TOP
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
            placeholder="65"
            className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
          />
        </div>
      ) : (
        <p className="text-sm font-medium text-[var(--ink-muted)]">
          {activeTab === "pop"
            ? "Ambil dan keluarkan elemen paling atas (TOP)."
            : "Intip elemen paling atas (TOP) tanpa menghapusnya."}
        </p>
      )}

      <button
        type="submit"
        className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
      >
        {activeTab === "push" ? "Push ke Atas" : activeTab === "pop" ? "Pop dari TOP" : "Peek TOP"}
      </button>
    </form>
  );

  const stage = (
    <div className="flex flex-col items-center">
      <AnimatePresence>
        {currentStep?.pendingItem ? (
          <motion.div
            key={`pending-${currentStep.pendingItem.id}`}
            initial={{ opacity: 0, y: -22, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            className="mb-3 flex w-56 items-center justify-between rounded-lg border-2 border-dashed border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2"
          >
            <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
              Masuk TOP
            </span>
            <span className="font-mono-code text-base font-bold text-[var(--ink)]">
              {currentStep.pendingItem.value}
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex min-h-[240px] w-64 flex-col-reverse justify-start gap-2 rounded-b-2xl border-x-2 border-b-2 border-[var(--border-strong)] bg-[var(--surface-muted)]/40 p-3">
        <AnimatePresence initial={false}>
          {displayedItems.map((item, idx) => {
            const isTop = idx === displayedItems.length - 1;
            const isPushed = currentStep?.pushedIndex === idx;
            const isPopping = currentStep?.poppingIndex === idx;
            const isPeek = currentStep?.peekIndex === idx;

            let itemStyle = "border-[var(--border-strong)] bg-[var(--surface)]";
            let tag = "";

            if (isPopping) {
              itemStyle = "border-[var(--danger-ink)] bg-[var(--danger-bg)]";
              tag = "Pop";
            } else if (isPushed || isPeek) {
              itemStyle = "border-[var(--success-ink)] bg-[var(--success-bg)]";
              tag = isPushed ? "Push" : "Peek";
            } else if (isTop) {
              itemStyle = "border-[var(--cobalt)] bg-[var(--cobalt-soft)]";
              tag = "TOP";
            }

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -32, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -36, scale: 0.9 }}
                className={`flex min-h-[44px] items-center justify-between rounded-lg border-2 px-3.5 py-2 ${itemStyle}`}
              >
                <span className="font-mono-code text-base font-bold text-[var(--ink)]">
                  {item.value}
                </span>
                {tag ? (
                  <motion.span
                    layoutId="stack-top-badge"
                    className={`font-mono-code rounded px-2 py-0.5 text-[10px] font-bold ${
                      isPopping
                        ? "bg-[var(--danger-ink)] text-[var(--surface)]"
                        : isPushed || isPeek
                          ? "bg-[var(--success-ink)] text-[var(--surface)]"
                          : "bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                    }`}
                  >
                    {tag}
                  </motion.span>
                ) : (
                  <span className="font-mono-code text-[10px] text-[var(--ink-muted)]">
                    Lapis {idx + 1}
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {displayedItems.length === 0 ? (
          <div className="my-auto py-8 text-center font-mono-code text-xs text-[var(--ink-muted)]">
            Stack kosong (TOP = NULL)
          </div>
        ) : null}
      </div>
      <span className="font-mono-code mt-2 text-[11px] text-[var(--ink-muted)]">
        Dasar Tumpukan
      </span>
    </div>
  );

  const undoNote = (
    <div>
      <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
        Contoh Penerapan Materi: Fitur Undo
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
        Pada editor teks atau aplikasi desain, setiap aksi pengguna di-Push ke Stack
        riwayat. Saat tombol Undo ditekan, sistem melakukan Pop untuk membatalkan aksi
        terakhir yang masuk ke posisi TOP lebih dulu (LIFO), seperti mengambil piring
        paling atas dari tumpukan.
      </p>
    </div>
  );

  return (
    <SimulatorShell
      title="Stack"
      customDataPanel={customDataPanel}
      infoItems={infoItems}
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      tabPanelId="panel-operasi-stack"
      controls={controls}
      validationError={validationError}
      stage={stage}
      algorithmSteps={STACK_ALGO_STEPS[activeTab]}
      playback={playback}
      onReset={handleReset}
      idleTitle="Siap Menguji Stack (LIFO)"
      idleText="Pilih Push, Pop, atau Peek lalu tekan tombol aksi untuk melihat animasi tumpukan."
      footerNote={undoNote}
    />
  );
}
