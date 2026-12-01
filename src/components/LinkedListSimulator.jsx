"use client";

import { useEffect, useId, useState } from "react";
import {
  buildDeleteSteps,
  buildInsertTailSteps,
  buildSearchSteps,
  createInitialNodes,
} from "@/lib/linkedListEngine";

const MODES = [
  {
    id: "insert",
    label: "Tambah di Akhir",
    buttonLabel: "Mulai Tambah di Akhir",
    inputLabel: "Nilai node baru yang disisipkan di akhir",
    placeholder: "Contoh: 55",
    helper:
      "Menelusuri dari HEAD sampai node terakhir (NEXT = NULL), lalu mengarahkan NEXT node terakhir ke node baru.",
  },
  {
    id: "search",
    label: "Cari Nilai",
    buttonLabel: "Mulai Cari Nilai",
    inputLabel: "Nilai yang ingin dicari",
    placeholder: "Contoh: 35",
    helper:
      "Menelusuri node satu per satu dari HEAD dan membandingkan DATA sampai ketemu atau sampai NULL.",
  },
  {
    id: "delete",
    label: "Hapus Nilai",
    buttonLabel: "Mulai Hapus Nilai",
    inputLabel: "Nilai node yang ingin dihapus",
    placeholder: "Contoh: 27",
    helper:
      "Mengarahkan NEXT node sebelumnya ke node setelah target; jika yang dihapus node pertama, HEAD pindah ke node berikutnya.",
  },
];

function ArrowConnector({ highlight = false, label = "" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="flex shrink-0 flex-col items-center justify-center px-1">
      {label ? (
        <span className="font-mono-code mb-1 text-[10px] font-semibold text-[var(--accent)]">
          {label}
        </span>
      ) : null}
      <svg
        width="36"
        height="20"
        viewBox="0 0 36 20"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <marker
            id={`conn-${uid}`}
            markerWidth="7"
            markerHeight="7"
            refX="5.5"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 7 3.5, 0 7"
              fill={highlight ? "var(--accent)" : "var(--cobalt)"}
            />
          </marker>
        </defs>
        <line
          x1="2"
          y1="10"
          x2="28"
          y2="10"
          stroke={highlight ? "var(--accent)" : "var(--cobalt)"}
          strokeWidth="2.2"
          markerEnd={`url(#conn-${uid})`}
        />
      </svg>
    </div>
  );
}

export function LinkedListSimulator() {
  const inputId = useId();
  const bypassMarkerId = useId().replace(/:/g, "");

  const [nodes, setNodes] = useState(() => createInitialNodes());
  const [activeMode, setActiveMode] = useState("insert");
  const [inputValue, setInputValue] = useState("55");
  const [validationError, setValidationError] = useState("");
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const hasActiveRun = steps.length > 0;
  const currentStep = hasActiveRun ? steps[stepIndex] : null;
  const displayedNodes = currentStep ? currentStep.nodes : nodes;

  useEffect(() => {
    if (!isAutoPlaying || !hasActiveRun) return undefined;

    if (stepIndex >= steps.length - 1) {
      setIsAutoPlaying(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => {
        const next = Math.min(prev + 1, steps.length - 1);
        if (steps[next]?.nodes) {
          setNodes(steps[next].nodes);
        }
        return next;
      });
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [isAutoPlaying, hasActiveRun, stepIndex, steps]);

  const currentModeMeta = MODES.find((m) => m.id === activeMode) || MODES[0];

  const handleModeChange = (modeId) => {
    setActiveMode(modeId);
    setValidationError("");
    setIsAutoPlaying(false);
    setSteps([]);
    setStepIndex(0);

    if (modeId === "insert") {
      setInputValue("55");
    } else if (modeId === "search") {
      setInputValue(nodes[2] ? String(nodes[2].value) : "35");
    } else {
      setInputValue(nodes[1] ? String(nodes[1].value) : "27");
    }
  };

  const handleTabKeyDown = (event, idx) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIdx =
      event.key === "ArrowRight"
        ? (idx + 1) % MODES.length
        : (idx - 1 + MODES.length) % MODES.length;
    handleModeChange(MODES[nextIdx].id);
  };

  const startOperation = (event) => {
    event.preventDefault();
    setIsAutoPlaying(false);

    const trimmed = inputValue.trim();
    if (!trimmed) {
      setValidationError("Masukkan angka terlebih dahulu sebelum menjalankan simulasi.");
      return;
    }

    const parsed = Number(trimmed);
    if (!Number.isInteger(parsed) || parsed < -999 || parsed > 9999) {
      setValidationError("Nilai harus berupa bilangan bulat antara -999 hingga 9999.");
      return;
    }

    setValidationError("");

    let generatedSteps = [];
    if (activeMode === "insert") {
      generatedSteps = buildInsertTailSteps(nodes, parsed);
    } else if (activeMode === "search") {
      generatedSteps = buildSearchSteps(nodes, parsed);
    } else {
      generatedSteps = buildDeleteSteps(nodes, parsed);
    }

    setSteps(generatedSteps);
    setStepIndex(0);
    if (generatedSteps[0]?.nodes) {
      setNodes(generatedSteps[0].nodes);
    }
  };

  const goToStep = (nextIndex) => {
    if (!hasActiveRun) return;
    const bounded = Math.max(0, Math.min(nextIndex, steps.length - 1));
    setStepIndex(bounded);
    if (steps[bounded]?.nodes) {
      setNodes(steps[bounded].nodes);
    }
  };

  const handleNextStep = () => {
    setIsAutoPlaying(false);
    if (stepIndex < steps.length - 1) {
      goToStep(stepIndex + 1);
    }
  };

  const handlePrevStep = () => {
    setIsAutoPlaying(false);
    if (stepIndex > 0) {
      goToStep(stepIndex - 1);
    }
  };

  const handleToggleAutoPlay = () => {
    if (!hasActiveRun) return;
    if (stepIndex >= steps.length - 1) {
      goToStep(0);
      setIsAutoPlaying(true);
      return;
    }
    setIsAutoPlaying((prev) => !prev);
  };

  const handleReset = () => {
    setIsAutoPlaying(false);
    setSteps([]);
    setStepIndex(0);
    setValidationError("");
    setNodes(createInitialNodes());
  };

  const statusTone = (() => {
    if (!currentStep) return "neutral";
    if (currentStep.outcome === "success") return "success";
    if (currentStep.outcome === "not-found") return "danger";
    return "progress";
  })();

  const statusBannerStyle =
    statusTone === "success"
      ? "border-[var(--success-ink)] bg-[var(--success-bg)] text-[var(--success-ink)]"
      : statusTone === "danger"
        ? "border-[var(--danger-ink)] bg-[var(--danger-bg)] text-[var(--danger-ink)]"
        : statusTone === "progress"
          ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--ink)]"
          : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)]";

  return (
    <section
      id="simulasi"
      aria-labelledby="judul-simulasi"
      className="border-t border-[var(--line)] bg-[var(--surface-muted)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Praktik Pertemuan 10 / Komponen Interaktif
            </p>
            <h2
              id="judul-simulasi"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
            >
              Simulasi Singly Linked List
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-muted)]">
              Setiap node digambar sebagai kotak dengan bagian DATA (nilai) dan NEXT (penunjuk
              ke node berikutnya). Jalankan tambah di akhir, cari nilai, atau hapus nilai,
              lalu amati perubahan pointer langkah demi langkah.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
          >
            Reset ke Awal (12, 27, 35, 42, 18)
          </button>
        </div>

        {/* Operation Controls Panel */}
        <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7">
          <div
            role="tablist"
            aria-label="Pilih operasi Linked List"
            className="flex flex-wrap gap-2 border-b border-[var(--line)] pb-4"
          >
            {MODES.map((mode, idx) => {
              const selected = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  id={`tab-${mode.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="panel-operasi-simulasi"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleModeChange(mode.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                      : "border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <form
            id="panel-operasi-simulasi"
            role="tabpanel"
            aria-labelledby={`tab-${activeMode}`}
            onSubmit={startOperation}
            className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-5">
              <label
                htmlFor={inputId}
                className="block text-sm font-semibold text-[var(--ink)]"
              >
                {currentModeMeta.inputLabel}
              </label>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {currentModeMeta.helper}
              </p>
              <input
                id={inputId}
                type="number"
                inputMode="numeric"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (validationError) setValidationError("");
                }}
                placeholder={currentModeMeta.placeholder}
                aria-invalid={Boolean(validationError)}
                className="font-mono-code mt-2.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-base font-medium text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>

            <div className="lg:col-span-4">
              {activeMode !== "insert" && nodes.length > 0 ? (
                <div>
                  <span className="block text-xs font-medium text-[var(--ink-muted)]">
                    Pilih cepat nilai yang ada di node:
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {nodes.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setInputValue(String(n.value));
                          setValidationError("");
                        }}
                        className="font-mono-code inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--line)] bg-[var(--bg)] px-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
                      >
                        {n.value}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-xs text-[var(--ink-muted)]">
                  Jumlah node aktif saat ini:{" "}
                  <strong className="font-mono-code text-[var(--ink)]">
                    {displayedNodes.length}
                  </strong>
                </div>
              )}
            </div>

            <div className="lg:col-span-3">
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:opacity-90"
              >
                {currentModeMeta.buttonLabel}
              </button>
            </div>
          </form>

          {validationError ? (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2.5 rounded-lg border border-[var(--danger-ink)] bg-[var(--danger-bg)] px-4 py-3 text-sm font-medium text-[var(--danger-ink)]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="shrink-0"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{validationError}</span>
            </div>
          ) : null}

          {/* Node Visualization Stage */}
          <div className="mt-7 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-3">
              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--ink-muted)]">
                <span className="font-mono-code font-semibold text-[var(--ink)]">
                  Rantai Memori Satu Arah
                </span>
                <span>Kotak kiri: DATA</span>
                <span>Kotak kanan: NEXT</span>
              </div>

              {hasActiveRun ? (
                <span className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
                  Langkah {currentStep.stepNumber} dari {currentStep.totalSteps}
                  {isAutoPlaying ? " (Putar otomatis aktif)" : ""}
                </span>
              ) : (
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  Siap dijalankan
                </span>
              )}
            </div>

            {currentStep?.bypassFromIndex !== null &&
            currentStep?.bypassFromIndex !== undefined ? (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)]">
                <svg width="24" height="14" viewBox="0 0 24 14" aria-hidden="true">
                  <defs>
                    <marker
                      id={`bp-${bypassMarkerId}`}
                      markerWidth="6"
                      markerHeight="6"
                      refX="5"
                      refY="3"
                      orient="auto"
                    >
                      <polygon points="0 0, 6 3, 0 6" fill="currentColor" />
                    </marker>
                  </defs>
                  <path
                    d="M2 11 Q12 1 20 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    markerEnd={`url(#bp-${bypassMarkerId})`}
                  />
                </svg>
                <span>
                  Pointer NEXT pada node sebelumnya ({displayedNodes[currentStep.bypassFromIndex]?.value})
                  sedang diarahkan langsung melewati node yang dihapus menuju{" "}
                  {currentStep.bypassToIndex !== null
                    ? `node ${displayedNodes[currentStep.bypassToIndex]?.value}`
                    : "NULL"}
                  .
                </span>
              </div>
            ) : null}

            <div className="overflow-x-auto pb-2 pt-3">
              <div className="flex min-w-max items-center gap-1.5 px-1">
                {/* HEAD Pointer */}
                <div className="flex flex-col items-center">
                  <span className="font-mono-code mb-1.5 text-[10px] font-semibold text-[var(--ink-muted)]">
                    {currentStep?.headRedirected ? "PINDAH" : "AWAL"}
                  </span>
                  <div
                    className={`flex h-16 min-w-[74px] flex-col items-center justify-center rounded-lg border-2 px-3 ${
                      currentStep?.headRedirected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                    }`}
                  >
                    <span className="font-mono-code text-xs font-bold tracking-wider">
                      HEAD
                    </span>
                    <span className="font-mono-code mt-0.5 text-[10px] opacity-90">
                      {displayedNodes.length === 0
                        ? "-> NULL"
                        : currentStep?.headMovingToIndex !== null &&
                            currentStep?.headMovingToIndex !== undefined
                          ? `-> ${displayedNodes[currentStep.headMovingToIndex]?.value}`
                          : `-> ${displayedNodes[0].value}`}
                    </span>
                  </div>
                </div>

                <ArrowConnector highlight={Boolean(currentStep?.headRedirected)} />

                {displayedNodes.map((node, idx) => {
                  const isCurrent = currentStep?.currentIndex === idx;
                  const isPrev = currentStep?.prevIndex === idx;
                  const isFound = currentStep?.foundIndex === idx;
                  const isDeleting = currentStep?.deletingIndex === idx;
                  const isConnectedNew = currentStep?.connectedNewIndex === idx;
                  const isLast = idx === displayedNodes.length - 1;

                  let roleLabel = `Node ${idx + 1}`;
                  let boxBorder = "border-[var(--border-strong)] bg-[var(--surface)]";

                  if (isFound) {
                    roleLabel = "Ketemu";
                    boxBorder = "border-[var(--success-ink)] bg-[var(--success-bg)]";
                  } else if (isDeleting) {
                    roleLabel = "Akan dihapus";
                    boxBorder = "border-[var(--danger-ink)] bg-[var(--danger-bg)]";
                  } else if (isConnectedNew) {
                    roleLabel = "Node baru";
                    boxBorder = "border-[var(--success-ink)] bg-[var(--success-bg)]";
                  } else if (isCurrent) {
                    roleLabel = "Diperiksa";
                    boxBorder = "border-[var(--accent)] bg-[var(--accent-soft)]";
                  } else if (isPrev) {
                    roleLabel = "Prev";
                    boxBorder = "border-[var(--cobalt)] bg-[var(--cobalt-soft)]";
                  }

                  const nextValueLabel = !isLast
                    ? `-> ${displayedNodes[idx + 1].value}`
                    : currentStep?.pendingNode && currentStep?.phase === "connect"
                      ? `-> ${currentStep.pendingNode.value}`
                      : "NULL";

                  return (
                    <div key={node.id} className="flex items-center gap-1.5">
                      <div className="flex flex-col items-center">
                        <span
                          className={`font-mono-code mb-1.5 rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            isFound || isConnectedNew
                              ? "bg-[var(--success-bg)] text-[var(--success-ink)]"
                              : isDeleting
                                ? "bg-[var(--danger-bg)] text-[var(--danger-ink)]"
                                : isCurrent
                                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                                  : isPrev
                                    ? "bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                                    : "text-[var(--ink-muted)]"
                          }`}
                        >
                          {roleLabel}
                        </span>

                        <div
                          className={`flex h-16 overflow-hidden rounded-lg border-2 transition-colors ${boxBorder}`}
                        >
                          <div className="flex min-w-[58px] flex-col items-center justify-center border-r border-[var(--line)] px-2.5">
                            <span className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                              DATA
                            </span>
                            <span className="font-mono-code text-lg font-bold text-[var(--ink)]">
                              {node.value}
                            </span>
                          </div>

                          <div className="flex min-w-[58px] flex-col items-center justify-center px-2">
                            <span className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                              NEXT
                            </span>
                            <span className="font-mono-code mt-0.5 text-[11px] font-semibold text-[var(--cobalt)]">
                              {nextValueLabel}
                            </span>
                          </div>
                        </div>
                      </div>

                      {!isLast ? (
                        <ArrowConnector
                          highlight={
                            isCurrent ||
                            (currentStep?.bypassFromIndex === idx)
                          }
                        />
                      ) : null}

                      {isLast && !currentStep?.pendingNode ? (
                        <ArrowConnector highlight={isConnectedNew} />
                      ) : null}

                      {isLast && currentStep?.pendingNode ? (
                        <ArrowConnector
                          highlight
                          label={currentStep.phase === "found-tail" ? "Siap sambung" : "Tersambung"}
                        />
                      ) : null}
                    </div>
                  );
                })}

                {/* Pending New Node before NEXT connects */}
                {currentStep?.pendingNode ? (
                  <>
                    <div className="flex flex-col items-center">
                      <span className="font-mono-code mb-1.5 rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-ink)]">
                        Node Baru
                      </span>
                      <div className="flex h-16 overflow-hidden rounded-lg border-2 border-dashed border-[var(--accent)] bg-[var(--surface)]">
                        <div className="flex min-w-[58px] flex-col items-center justify-center border-r border-[var(--line)] px-2.5">
                          <span className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                            DATA
                          </span>
                          <span className="font-mono-code text-lg font-bold text-[var(--ink)]">
                            {currentStep.pendingNode.value}
                          </span>
                        </div>
                        <div className="flex min-w-[58px] flex-col items-center justify-center px-2">
                          <span className="font-mono-code text-[9px] uppercase tracking-wider text-[var(--ink-muted)]">
                            NEXT
                          </span>
                          <span className="font-mono-code mt-0.5 text-[11px] font-semibold text-[var(--cobalt)]">
                            NULL
                          </span>
                        </div>
                      </div>
                    </div>
                    <ArrowConnector />
                  </>
                ) : null}

                {/* NULL Terminal */}
                <div className="flex flex-col items-center">
                  <span className="font-mono-code mb-1.5 text-[10px] font-semibold text-[var(--ink-muted)]">
                    UJUNG
                  </span>
                  <div className="flex h-16 min-w-[66px] items-center justify-center rounded-lg border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)] px-3">
                    <span className="font-mono-code text-xs font-bold tracking-wider text-[var(--ink-muted)]">
                      NULL
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {displayedNodes.length === 0 ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm">
                <span className="text-[var(--ink-muted)]">
                  Linked List kosong: HEAD langsung menunjuk NULL. Anda dapat menyisipkan node
                  baru di akhir atau mengembalikan data awal.
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-[var(--cobalt-ink)]"
                >
                  Kembalikan Data Awal
                </button>
              </div>
            ) : null}
          </div>

          {/* Step-by-step Playback Controls */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrevStep}
              disabled={!hasActiveRun || stepIndex === 0}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] disabled:opacity-45"
            >
              Langkah sebelumnya
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              disabled={!hasActiveRun || stepIndex >= steps.length - 1}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-5 py-2 text-sm font-semibold text-[var(--cobalt-ink)] transition-colors hover:opacity-90 disabled:opacity-45"
            >
              Langkah berikutnya
            </button>

            <button
              type="button"
              onClick={handleToggleAutoPlay}
              disabled={!hasActiveRun}
              aria-pressed={isAutoPlaying}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-5 py-2 text-sm font-semibold text-[var(--cobalt)] transition-colors hover:opacity-90 disabled:opacity-45"
            >
              {isAutoPlaying
                ? "Jeda otomatis"
                : stepIndex >= steps.length - 1 && hasActiveRun
                  ? "Putar ulang otomatis"
                  : "Putar otomatis"}
            </button>
          </div>

          {/* Indonesian Live Status Narration */}
          <div
            role="status"
            aria-live="polite"
            className={`mt-5 rounded-xl border-2 p-4 sm:p-5 ${statusBannerStyle}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-lg font-bold">
                {currentStep
                  ? currentStep.statusTitle
                  : "Status Simulasi: Menunggu Operasi"}
              </p>
              {currentStep ? (
                <span className="font-mono-code text-xs font-semibold">
                  Tahap {currentStep.stepNumber}/{currentStep.totalSteps}
                </span>
              ) : null}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed sm:text-base">
              {currentStep
                ? currentStep.statusText
                : "Pilih tab operasi di atas, masukkan angka, lalu klik tombol Mulai untuk menelusuri Singly Linked List dari HEAD."}
            </p>
          </div>

          {/* Step History Trail */}
          {hasActiveRun ? (
            <div className="mt-5 border-t border-[var(--line)] pt-4">
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Jejak Langkah Penelusuran
              </h3>
              <ol className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {steps.map((s, idx) => {
                  const isCurrentStep = idx === stepIndex;
                  const isVisited = idx <= stepIndex;
                  return (
                    <li key={s.stepNumber}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAutoPlaying(false);
                          goToStep(idx);
                        }}
                        className={`flex min-h-[44px] w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          isCurrentStep
                            ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--ink)]"
                            : isVisited
                              ? "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
                              : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
                        }`}
                      >
                        <span className="font-mono-code shrink-0 font-bold text-[var(--cobalt)]">
                          {s.stepNumber}.
                        </span>
                        <span className="leading-snug">{s.statusTitle}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
