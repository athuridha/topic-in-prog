"use client";

import { useCallback, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PlusIcon, ResetIcon, SearchIcon, TrashIcon } from "@/components/Icons";
import { SimulatorShell } from "@/components/SimulatorShell";
import {
  ARRAY_ALGO_STEPS,
  ARRAY_CAPACITY,
  buildArrayInsertSteps,
  buildArrayReadSteps,
  buildArrayRemoveSteps,
  buildArraySearchSteps,
  buildArraySetSteps,
  createArrayFromValues,
  createInitialArray,
} from "@/lib/arrayEngine";
import { parseCustomNumberList } from "@/lib/parseCustomNumbers";
import { useStepPlayback } from "@/lib/useStepPlayback";

const TABS = [
  { id: "classic", label: "Set / Get / Search", icon: <SearchIcon size={15} /> },
  { id: "insert", label: "Sisip (Geser)", icon: <PlusIcon size={15} /> },
  { id: "remove", label: "Hapus Indeks", icon: <TrashIcon size={15} /> },
];

export function ArraySimulator() {
  const valInputId = useId();
  const idxInputId = useId();
  const customInputId = useId();

  const [items, setItems] = useState(() => createInitialArray());
  const [activeTab, setActiveTab] = useState("classic");
  const [valueInput, setValueInput] = useState("55");
  const [indexInput, setIndexInput] = useState("2");
  const [customDataInput, setCustomDataInput] = useState("14, 29, 8, 41, 63, 19, 52, 7");
  const [lastAccessed, setLastAccessed] = useState(null);
  const [validationError, setValidationError] = useState("");
  const [historyLog, setHistoryLog] = useState([]);

  const pushLog = (entry) => {
    setHistoryLog((prev) => [entry, ...prev].slice(0, 5));
  };

  const handleCommitStep = useCallback((step) => {
    if (step?.items) setItems(step.items);
    if (step?.lastAccessedIndex !== null && step?.lastAccessedIndex !== undefined) {
      setLastAccessed(step.lastAccessedIndex);
    }
  }, []);

  const playback = useStepPlayback({ onCommitStep: handleCommitStep });
  const displayedItems = playback.currentStep ? playback.currentStep.items : items;

  const parseIndex = () => {
    const trimmed = indexInput.trim();
    const parsedIdx = Number(trimmed);
    if (!trimmed || !Number.isInteger(parsedIdx)) {
      setValidationError("Masukkan nomor indeks berupa bilangan bulat (0 sampai 7).");
      return null;
    }
    return parsedIdx;
  };

  const parseValue = () => {
    const trimmedVal = valueInput.trim();
    const parsedVal = Number(trimmedVal);
    if (!trimmedVal || !Number.isInteger(parsedVal) || parsedVal < -999 || parsedVal > 9999) {
      setValidationError("Nilai elemen harus bilangan bulat antara -999 hingga 9999.");
      return null;
    }
    return parsedVal;
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setValidationError("");
    playback.clearRun();
    if (tabId === "insert") {
      setIndexInput(String(Math.min(items.length, ARRAY_CAPACITY - 1)));
    } else {
      setIndexInput(items.length > 2 ? "2" : "0");
    }
  };

  const handleReset = () => {
    playback.clearRun();
    setValidationError("");
    setItems(createInitialArray());
    setCustomDataInput("14, 29, 8, 41, 63, 19, 52, 7");
    setLastAccessed(null);
    setIndexInput("2");
    setValueInput("55");
    setHistoryLog([]);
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
    pushLog(`Terapkan data kustom (${res.values.length} elemen)`);
  };

  const handleRunSet = () => {
    const idx = parseIndex();
    if (idx === null) return;
    const val = parseValue();
    if (val === null) return;
    setValidationError("");
    const steps = buildArraySetSteps(items, val, idx);
    playback.startRun(steps);
    pushLog(`Set a[${idx}] = ${val}`);
  };

  const handleRunGet = () => {
    const idx = parseIndex();
    if (idx === null) return;
    setValidationError("");
    playback.startRun(buildArrayReadSteps(items, idx));
    pushLog(`Get a[${idx}]`);
  };

  const handleRunSearch = () => {
    const val = parseValue();
    if (val === null) return;
    setValidationError("");
    playback.startRun(buildArraySearchSteps(items, val));
    pushLog(`Search nilai ${val}`);
  };

  const handleRandomize = () => {
    playback.clearRun();
    setValidationError("");
    const nextVals = Array.from(
      { length: Math.max(items.length, ARRAY_CAPACITY) },
      () => Math.floor(Math.random() * 50) + 1
    );
    const created = createArrayFromValues(nextVals);
    setItems(created);
    setCustomDataInput(nextVals.join(", "));
    setLastAccessed(null);
    pushLog("Acak isi seluruh slot Array");
  };

  const handleFreeTailSlot = () => {
    if (items.length === 0) return;
    playback.clearRun();
    const updated = items.slice(0, -1);
    setItems(updated);
    setIndexInput("0");
    pushLog(`Kosongkan slot akhir [${items.length - 1}] untuk sisip`);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (activeTab === "classic") {
      handleRunSet();
      return;
    }
    const parsedIdx = parseIndex();
    if (parsedIdx === null) return;

    if (activeTab === "insert") {
      const parsedVal = parseValue();
      if (parsedVal === null) return;
      setValidationError("");
      playback.startRun(buildArrayInsertSteps(items, parsedVal, parsedIdx));
      pushLog(`Sisip ${parsedVal} di [${parsedIdx}]`);
      return;
    }

    setValidationError("");
    playback.startRun(buildArrayRemoveSteps(items, parsedIdx));
    pushLog(`Hapus indeks [${parsedIdx}]`);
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
          placeholder="Contoh: 14, 29, 8, 41, 63, 19, 52, 7"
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
    <form onSubmit={handleFormSubmit} className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-32 sm:w-36">
          <label htmlFor={idxInputId} className="block text-xs font-semibold text-[var(--ink)]">
            Indeks (0..{ARRAY_CAPACITY - 1})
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

        {activeTab === "classic" || activeTab === "insert" ? (
          <div className="w-32 sm:w-36">
            <label htmlFor={valInputId} className="block text-xs font-semibold text-[var(--ink)]">
              {activeTab === "classic" ? "Nilai (Set / Search)" : "Nilai Baru"}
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
              placeholder="55"
              className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
            />
          </div>
        ) : null}

        {activeTab === "classic" ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRunSet}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90 sm:text-sm"
            >
              Set a[i] = nilai
            </button>
            <button
              type="button"
              onClick={handleRunGet}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--cobalt)] px-4 py-2 text-xs font-bold text-[var(--cobalt-ink)] transition-colors hover:opacity-90 sm:text-sm"
            >
              Get a[i]
            </button>
            <button
              type="button"
              onClick={handleRunSearch}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--cobalt)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] sm:text-sm"
            >
              <SearchIcon size={14} />
              <span>Search nilai</span>
            </button>
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)] sm:text-sm"
            >
              <ResetIcon size={13} />
              <span>Acak isi</span>
            </button>
          </div>
        ) : null}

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
            {items.length >= ARRAY_CAPACITY ? (
              <button
                type="button"
                onClick={handleFreeTailSlot}
                className="font-mono-code min-h-[44px] rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 text-xs font-bold text-[var(--accent)]"
              >
                Kosongkan [7] dulu
              </button>
            ) : null}
          </div>
        ) : null}

        {activeTab !== "classic" ? (
          <button
            type="submit"
            className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
          >
            {activeTab === "insert" ? "Sisip Elemen" : "Hapus Indeks"}
          </button>
        ) : null}
      </div>
    </form>
  );

  const stage = (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <span className="font-mono-code font-semibold text-[var(--ink)]">
          Klik slot untuk memilih indeks langsung
        </span>
        <span className="font-mono-code">n = {ARRAY_CAPACITY} · indeks 0 sampai {ARRAY_CAPACITY - 1}</span>
      </div>

      <div className="overflow-x-auto pb-1 pt-1">
        <div className="grid min-w-[580px] grid-cols-8 gap-2">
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
              badge = isInserted ? "Diubah / Baru" : "Ketemu";
              slotClass = "border-[var(--success-ink)] bg-[var(--success-bg)]";
            } else if (isRemoving) {
              badge = "Dihapus";
              slotClass = "border-[var(--danger-ink)] bg-[var(--danger-bg)]";
            } else if (isActive) {
              badge = step?.phase === "scan" ? "Periksa" : "Diakses";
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
                    if (playback.hasActiveRun && !playback.isAutoPlaying) {
                      playback.clearRun();
                    }
                    setIndexInput(String(index));
                    if (item) {
                      setValueInput(String(item.value));
                    }
                    setValidationError("");
                  }}
                  aria-label={`Pilih slot indeks ${index}${item ? `, berisi ${item.value}` : ", kosong"}`}
                  className={`flex h-20 w-full items-center justify-center rounded-xl border-2 transition-colors hover:border-[var(--cobalt)] ${slotClass}`}
                >
                  <AnimatePresence mode="popLayout">
                    {item ? (
                      <motion.span
                        key={`${item.id}-${item.value}`}
                        layout
                        initial={{ opacity: 0, scale: 0.82, y: -8 }}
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

  const footerNote = (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      <div className="md:col-span-6">
        <h3 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--cobalt)]">
          Riwayat Aksi Terakhir
        </h3>
        {historyLog.length === 0 ? (
          <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
            Belum ada riwayat aksi. Coba Set a[i], Get a[i], Search nilai, atau Sisip / Hapus.
          </p>
        ) : (
          <ol className="mt-2 space-y-1 text-xs font-medium text-[var(--ink)]">
            {historyLog.map((entry, idx) => (
              <li key={idx} className="font-mono-code">
                {idx + 1}. {entry}
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="border-t border-[var(--line)] pt-3 md:col-span-6 md:border-l md:border-t-0 md:pl-5 md:pt-0">
        <h3 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
          Ringkasan O(1) vs O(n)
        </h3>
        <ul className="mt-1.5 space-y-1 text-xs text-[var(--ink-muted)] sm:text-sm">
          <li>
            <strong className="font-mono-code text-[var(--ink)]">O(1):</strong> Set a[i] dan Get a[i]
            langsung menghitung alamat indeks dalam 1 tahap.
          </li>
          <li>
            <strong className="font-mono-code text-[var(--ink)]">O(n):</strong> Search nilai (tanpa
            indeks) serta Sisip / Hapus di tengah harus memeriksa atau menggeser elemen lain.
          </li>
        </ul>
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
      idleTitle="Array berisi 8 elemen (0..7)"
      idleText="Coba Set a[i] = nilai, Get a[i], Search nilai, atau pindah tab untuk menguji Sisip & Hapus dengan pergeseran."
      footerNote={footerNote}
    />
  );
}
