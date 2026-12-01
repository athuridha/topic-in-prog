"use client";

import { useCallback, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PlusIcon, SearchIcon, TrashIcon } from "@/components/Icons";
import { SimulatorShell } from "@/components/SimulatorShell";
import {
  ARRAY_ALGO_STEPS,
  ARRAY_CAPACITY,
  buildArrayInsertSteps,
  buildArrayReadSteps,
  buildArrayRemoveSteps,
  createArrayFromValues,
  createInitialArray,
} from "@/lib/arrayEngine";
import { parseCustomNumberList } from "@/lib/parseCustomNumbers";
import { useStepPlayback } from "@/lib/useStepPlayback";

const TABS = [
  { id: "insert", label: "Sisip", icon: <PlusIcon size={15} /> },
  { id: "read", label: "Baca Indeks", icon: <SearchIcon size={15} /> },
  { id: "remove", label: "Hapus Indeks", icon: <TrashIcon size={15} /> },
];

export function ArraySimulator() {
  const valInputId = useId();
  const idxInputId = useId();
  const customInputId = useId();

  const [items, setItems] = useState(() => createInitialArray());
  const [activeTab, setActiveTab] = useState("insert");
  const [valueInput, setValueInput] = useState("99");
  const [indexInput, setIndexInput] = useState("0");
  const [customDataInput, setCustomDataInput] = useState("14, 29, 8, 41, 63");
  const [lastAccessed, setLastAccessed] = useState(null);
  const [validationError, setValidationError] = useState("");

  const handleCommitStep = useCallback((step) => {
    if (step?.items) setItems(step.items);
    if (step?.lastAccessedIndex !== null && step?.lastAccessedIndex !== undefined) {
      setLastAccessed(step.lastAccessedIndex);
    }
  }, []);

  const playback = useStepPlayback({ onCommitStep: handleCommitStep });
  const displayedItems = playback.currentStep ? playback.currentStep.items : items;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setValidationError("");
    playback.clearRun();
    if (tabId === "insert") {
      setIndexInput(String(Math.min(items.length, ARRAY_CAPACITY - 1)));
    } else {
      setIndexInput(items.length > 0 ? "2" : "0");
    }
  };

  const handleReset = () => {
    playback.clearRun();
    setValidationError("");
    setItems(createInitialArray());
    setCustomDataInput("14, 29, 8, 41, 63");
    setLastAccessed(null);
    setIndexInput("0");
  };

  const handleApplyCustomData = (event) => {
    event.preventDefault();
    playback.clearRun();
    const res = parseCustomNumberList(customDataInput, {
      minItems: 0,
      maxItems: ARRAY_CAPACITY,
    });
    if (!res.ok) {
      setValidationError(res.error);
      return;
    }
    setValidationError("");
    setItems(createArrayFromValues(res.values));
    setLastAccessed(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const parsedIdx = Number(indexInput.trim());
    if (!indexInput.trim() || !Number.isInteger(parsedIdx)) {
      setValidationError("Masukkan nomor indeks berupa bilangan bulat (misal 0, 2, atau 9).");
      return;
    }

    if (activeTab === "insert") {
      const trimmedVal = valueInput.trim();
      const parsedVal = Number(trimmedVal);
      if (!trimmedVal || !Number.isInteger(parsedVal) || parsedVal < -999 || parsedVal > 9999) {
        setValidationError("Nilai elemen harus bilangan bulat antara -999 hingga 9999.");
        return;
      }
      setValidationError("");
      playback.startRun(buildArrayInsertSteps(items, parsedVal, parsedIdx));
      return;
    }

    setValidationError("");
    if (activeTab === "read") {
      playback.startRun(buildArrayReadSteps(items, parsedIdx));
    } else {
      playback.startRun(buildArrayRemoveSteps(items, parsedIdx));
    }
  };

  const slots = Array.from({ length: ARRAY_CAPACITY }, (_, idx) => ({
    index: idx,
    item: displayedItems[idx] || null,
  }));

  const currentLastAccessed =
    playback.currentStep?.lastAccessedIndex !== null &&
    playback.currentStep?.lastAccessedIndex !== undefined
      ? playback.currentStep.lastAccessedIndex
      : lastAccessed;

  const customDataPanel = (
    <form onSubmit={handleApplyCustomData} className="flex flex-col gap-2 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor={customInputId} className="block text-xs font-semibold text-[var(--ink)]">
          Isi Array Kustom (pisahkan koma, maksimal {ARRAY_CAPACITY} angka, kosongkan untuk kosong)
        </label>
        <input
          id={customInputId}
          type="text"
          value={customDataInput}
          onChange={(e) => {
            setCustomDataInput(e.target.value);
            if (validationError) setValidationError("");
          }}
          placeholder="Contoh: 10, 20, 30, 40"
          className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
        />
      </div>
      <button
        type="submit"
        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90"
      >
        Terapkan Array
      </button>
    </form>
  );

  const infoItems = [
    { label: "Elemen", value: `${displayedItems.length}/${ARRAY_CAPACITY}` },
    {
      label: "Indeks Terakhir Diakses",
      value: currentLastAccessed !== null ? `[${currentLastAccessed}]` : "-",
    },
    {
      label: "Rentang Valid",
      value: displayedItems.length > 0 ? `0..${displayedItems.length - 1}` : "Kosong",
    },
  ];

  const controls = (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      {activeTab === "insert" ? (
        <div className="w-32 sm:w-36">
          <label htmlFor={valInputId} className="block text-xs font-semibold text-[var(--ink)]">
            Nilai Baru
          </label>
          <input
            id={valInputId}
            type="number"
            inputMode="numeric"
            value={valueInput}
            onChange={(e) => {
              setValueInput(e.target.value);
              if (validationError) setValidationError("");
            }}
            placeholder="99"
            className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
          />
        </div>
      ) : null}

      <div className="w-36 sm:w-44">
        <label htmlFor={idxInputId} className="block text-xs font-semibold text-[var(--ink)]">
          Indeks (atau klik kotak)
        </label>
        <input
          id={idxInputId}
          type="number"
          inputMode="numeric"
          value={indexInput}
          onChange={(e) => {
            setIndexInput(e.target.value);
            if (validationError) setValidationError("");
          }}
          className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
        />
      </div>

      {activeTab === "insert" ? (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIndexInput("0")}
            className="font-mono-code min-h-[44px] rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)]"
          >
            Awal [0]
          </button>
          <button
            type="button"
            onClick={() => setIndexInput(String(Math.floor(items.length / 2)))}
            className="font-mono-code min-h-[44px] rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)]"
          >
            Tengah [{Math.floor(items.length / 2)}]
          </button>
          <button
            type="button"
            onClick={() => setIndexInput(String(Math.min(items.length, ARRAY_CAPACITY - 1)))}
            className="font-mono-code min-h-[44px] rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)]"
          >
            Akhir [{Math.min(items.length, ARRAY_CAPACITY - 1)}]
          </button>
        </div>
      ) : null}

      <button
        type="submit"
        className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
      >
        {activeTab === "insert"
          ? "Sisip Elemen"
          : activeTab === "read"
            ? "Baca Indeks"
            : "Hapus Indeks"}
      </button>
    </form>
  );

  const stage = (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <span className="font-mono-code font-semibold text-[var(--ink)]">
          Klik slot untuk memilih indeks langsung
        </span>
        <span className="font-mono-code">Kapasitas Tetap: {ARRAY_CAPACITY}</span>
      </div>

      <div className="overflow-x-auto pb-1 pt-1">
        <div className="grid min-w-[520px] grid-cols-7 gap-2.5">
          {slots.map(({ index, item }) => {
            const step = playback.currentStep;
            const isFound = step?.foundIndex === index;
            const isInserted = step?.insertedIndex === index;
            const isRemoving = step?.removingIndex === index;
            const isActive = step?.activeIndex === index;
            const isShifted = step?.highlightedIndices?.includes(index);
            const isSelected = Number(indexInput) === index;

            let badge = item ? "Terisi" : "Kosong";
            let slotClass = item
              ? "border-[var(--border-strong)] bg-[var(--surface)]"
              : "border-dashed border-[var(--line)] bg-[var(--surface-muted)]/60";

            if (isFound || isInserted) {
              badge = isInserted ? "Baru" : "Terbaca";
              slotClass = "border-[var(--success-ink)] bg-[var(--success-bg)]";
            } else if (isRemoving) {
              badge = "Dihapus";
              slotClass = "border-[var(--danger-ink)] bg-[var(--danger-bg)]";
            } else if (isActive) {
              badge = "Diakses";
              slotClass = "border-[var(--accent)] bg-[var(--accent-soft)]";
            } else if (isShifted) {
              badge = "Digeser";
              slotClass = "border-[var(--cobalt)] bg-[var(--cobalt-soft)]";
            } else if (isSelected) {
              slotClass = "border-[var(--cobalt)] bg-[var(--cobalt-soft)]/40";
            }

            return (
              <div key={index} className="flex flex-col items-center">
                <span
                  className={`font-mono-code mb-1.5 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                    isFound || isInserted
                      ? "bg-[var(--success-bg)] text-[var(--success-ink)]"
                      : isRemoving
                        ? "bg-[var(--danger-bg)] text-[var(--danger-ink)]"
                        : isActive
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : isShifted
                            ? "bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                            : "text-[var(--ink-muted)]"
                  }`}
                >
                  {badge}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setIndexInput(String(index));
                    setValidationError("");
                  }}
                  aria-label={`Pilih slot indeks ${index}${item ? `, berisi ${item.value}` : ", kosong"}`}
                  className={`flex h-20 w-full items-center justify-center rounded-xl border-2 transition-colors hover:border-[var(--cobalt)] ${slotClass}`}
                >
                  <AnimatePresence mode="popLayout">
                    {item ? (
                      <motion.span
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.75, y: 10 }}
                        className="font-mono-code text-xl font-bold text-[var(--ink)]"
                      >
                        {item.value}
                      </motion.span>
                    ) : (
                      <span className="font-mono-code text-xs text-[var(--ink-muted)]">-</span>
                    )}
                  </AnimatePresence>
                </button>

                <span className="font-mono-code mt-1.5 text-xs font-semibold text-[var(--cobalt)]">
                  [{index}]
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <SimulatorShell
      title="Array"
      customDataPanel={customDataPanel}
      infoItems={infoItems}
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      tabPanelId="panel-operasi-array"
      controls={controls}
      validationError={validationError}
      stage={stage}
      algorithmSteps={ARRAY_ALGO_STEPS[activeTab]}
      playback={playback}
      onReset={handleReset}
      idleTitle="Siap Menguji Array"
      idleText="Klik salah satu kotak indeks atau isi angka di atas, lalu tekan tombol aksi untuk melihat animasinya."
    />
  );
}
