"use client";

import { useCallback, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PlusIcon, SearchIcon, TrashIcon } from "@/components/Icons";
import { SimulatorShell } from "@/components/SimulatorShell";
import {
  buildDeleteHeadSteps,
  buildDeleteSteps,
  buildInsertAtSteps,
  buildInsertHeadSteps,
  buildInsertTailSteps,
  buildSearchSteps,
  createInitialNodes,
  createNodesFromValues,
  getLinkedListAlgoSteps,
} from "@/lib/linkedListEngine";
import { parseCustomNumberList } from "@/lib/parseCustomNumbers";
import { useStepPlayback } from "@/lib/useStepPlayback";

const LIST_TYPES = [
  { id: "singly", label: "Singly", badge: "DATA | NEXT -> NULL" },
  { id: "doubly", label: "Doubly", badge: "PREV | DATA | NEXT" },
  { id: "circular", label: "Circular", badge: "NEXT akhir -> HEAD" },
];

const TABS = [
  { id: "insert-head", label: "Tambah Awal", icon: <PlusIcon size={15} /> },
  { id: "insert-tail", label: "Tambah Akhir", icon: <PlusIcon size={15} /> },
  { id: "insert-at", label: "Tambah Posisi", icon: <PlusIcon size={15} /> },
  { id: "search", label: "Cari Nilai", icon: <SearchIcon size={15} /> },
  { id: "delete-value", label: "Hapus Nilai", icon: <TrashIcon size={15} /> },
  { id: "delete-head", label: "Hapus Awal", icon: <TrashIcon size={15} /> },
];

function ArrowConnector({ highlight = false, bidirectional = false, label = "" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="flex shrink-0 flex-col items-center justify-center px-0.5">
      {label ? (
        <span className="font-mono-code mb-1 text-[10px] font-semibold text-[var(--accent)]">
          {label}
        </span>
      ) : null}
      <svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true" className="shrink-0">
        <defs>
          <marker id={`llf-${uid}`} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
            <polygon
              points="0 0, 7 3.5, 0 7"
              fill={highlight ? "var(--accent)" : "var(--cobalt)"}
            />
          </marker>
          {bidirectional ? (
            <marker id={`llb-${uid}`} markerWidth="7" markerHeight="7" refX="1.5" refY="3.5" orient="auto">
              <polygon
                points="7 0, 0 3.5, 7 7"
                fill={highlight ? "var(--accent)" : "var(--cobalt)"}
              />
            </marker>
          ) : null}
        </defs>
        <line
          x1={bidirectional ? 8 : 2}
          y1={bidirectional ? 8 : 11}
          x2="26"
          y2={bidirectional ? 8 : 11}
          stroke={highlight ? "var(--accent)" : "var(--cobalt)"}
          strokeWidth="2"
          markerEnd={`url(#llf-${uid})`}
        />
        {bidirectional ? (
          <line
            x1="26"
            y1="15"
            x2="8"
            y2="15"
            stroke={highlight ? "var(--accent)" : "var(--cobalt)"}
            strokeWidth="2"
            markerEnd={`url(#llb-${uid})`}
          />
        ) : null}
      </svg>
    </div>
  );
}

export function LinkedListSimulator() {
  const inputId = useId();
  const posInputId = useId();
  const customInputId = useId();
  const typeGroupUid = useId().replace(/:/g, "");
  const bypassMarkerId = useId().replace(/:/g, "");
  const circularMarkerId = useId().replace(/:/g, "");

  const [listType, setListType] = useState("singly");
  const [nodes, setNodes] = useState(() => createInitialNodes());
  const [activeTab, setActiveTab] = useState("insert-tail");
  const [inputValue, setInputValue] = useState("55");
  const [positionInput, setPositionInput] = useState("2");
  const [searchDirection, setSearchDirection] = useState("forward");
  const [customDataInput, setCustomDataInput] = useState("8, 15, 23, 31, 47");
  const [validationError, setValidationError] = useState("");

  const handleCommitStep = useCallback((step) => {
    if (step?.nodes) setNodes(step.nodes);
  }, []);

  const playback = useStepPlayback({ onCommitStep: handleCommitStep });
  const currentStep = playback.currentStep;
  const displayedNodes = currentStep ? currentStep.nodes : nodes;

  const handleListTypeChange = (nextType) => {
    setListType(nextType);
    setValidationError("");
    playback.clearRun();
    if (nextType !== "doubly") {
      setSearchDirection("forward");
    }
  };

  const handleTabChange = (modeId) => {
    setActiveTab(modeId);
    setValidationError("");
    playback.clearRun();

    if (modeId === "insert-head") setInputValue("5");
    else if (modeId === "insert-tail") setInputValue("55");
    else if (modeId === "insert-at") {
      setInputValue("20");
      setPositionInput(String(Math.min(2, nodes.length)));
    } else if (modeId === "search") {
      setInputValue(nodes[2] ? String(nodes[2].value) : "23");
    } else if (modeId === "delete-value") {
      setInputValue(nodes[1] ? String(nodes[1].value) : "15");
    }
  };

  const handleReset = () => {
    playback.clearRun();
    setValidationError("");
    setNodes(createInitialNodes());
    setCustomDataInput("8, 15, 23, 31, 47");
  };

  const handleApplyCustomList = (event) => {
    event.preventDefault();
    playback.clearRun();
    const res = parseCustomNumberList(customDataInput, { minItems: 0, maxItems: 10 });
    if (!res.ok) {
      setValidationError(res.error);
      return;
    }
    setValidationError("");
    setNodes(createNodesFromValues(res.values));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (activeTab === "delete-head") {
      setValidationError("");
      playback.startRun(buildDeleteHeadSteps(nodes, listType));
      return;
    }

    const trimmed = inputValue.trim();
    if (!trimmed) {
      setValidationError("Masukkan angka terlebih dahulu.");
      return;
    }

    const parsed = Number(trimmed);
    if (!Number.isInteger(parsed) || parsed < -999 || parsed > 9999) {
      setValidationError("Nilai harus bilangan bulat antara -999 hingga 9999.");
      return;
    }

    if (activeTab === "insert-at") {
      const parsedPos = Number(positionInput.trim());
      if (!positionInput.trim() || !Number.isInteger(parsedPos)) {
        setValidationError("Masukkan posisi indeks berupa bilangan bulat.");
        return;
      }
      setValidationError("");
      playback.startRun(buildInsertAtSteps(nodes, parsed, parsedPos, listType));
      return;
    }

    setValidationError("");
    if (activeTab === "insert-head") {
      playback.startRun(buildInsertHeadSteps(nodes, parsed, listType));
    } else if (activeTab === "insert-tail") {
      playback.startRun(buildInsertTailSteps(nodes, parsed, listType));
    } else if (activeTab === "search") {
      playback.startRun(buildSearchSteps(nodes, parsed, listType, searchDirection));
    } else {
      playback.startRun(buildDeleteSteps(nodes, parsed, listType));
    }
  };

  const activeTypeMeta = LIST_TYPES.find((t) => t.id === listType) || LIST_TYPES[0];
  const isDoubly = listType === "doubly";
  const isCircular = listType === "circular";

  const headerExtra = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="font-mono-code text-xs font-semibold text-[var(--ink-muted)]">
        Jenis Linked List:
      </span>
      <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
        {LIST_TYPES.map((type) => {
          const selected = listType === type.id;
          return (
            <button
              key={type.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleListTypeChange(type.id)}
              className={`relative flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left transition-colors ${
                selected
                  ? "border-[var(--cobalt)] text-[var(--cobalt-ink)]"
                  : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--border-strong)]"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId={`llType-${typeGroupUid}`}
                  className="absolute inset-0 rounded-xl bg-[var(--cobalt)]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              ) : null}
              <span className="relative z-10 text-xs font-bold sm:text-sm">
                {type.label}
              </span>
              <span
                className={`font-mono-code relative z-10 text-[10px] ${
                  selected ? "text-[var(--cobalt-ink)]/90" : "text-[var(--ink-muted)]"
                }`}
              >
                {type.badge}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const customDataPanel = (
    <form onSubmit={handleApplyCustomList} className="flex flex-col gap-2 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor={customInputId} className="block text-xs font-semibold text-[var(--ink)]">
          Isi Node Kustom (pisahkan koma, kosongkan untuk menguji list kosong)
        </label>
        <input
          id={customInputId}
          type="text"
          value={customDataInput}
          onChange={(e) => {
            setCustomDataInput(e.target.value);
            if (validationError) setValidationError("");
          }}
          placeholder="Contoh: 8, 15, 23, 31, 47"
          className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90"
        >
          Terapkan List
        </button>
        <button
          type="button"
          onClick={() => {
            playback.clearRun();
            setNodes([]);
            setCustomDataInput("");
            setValidationError("");
          }}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--danger-ink)]"
        >
          Kosongkan List
        </button>
      </div>
    </form>
  );

  const infoItems = [
    { label: "Jenis", value: activeTypeMeta.label },
    { label: "Jumlah Node", value: String(displayedNodes.length) },
    {
      label: "HEAD",
      value: displayedNodes.length > 0 ? String(displayedNodes[0].value) : "NULL",
    },
    {
      label: "TAIL",
      value:
        displayedNodes.length > 0
          ? String(displayedNodes[displayedNodes.length - 1].value)
          : "NULL",
    },
  ];

  const actionButtonLabel =
    activeTab === "insert-head"
      ? "Tambah di Awal"
      : activeTab === "insert-tail"
        ? "Tambah di Akhir"
        : activeTab === "insert-at"
          ? "Sisip di Posisi"
          : activeTab === "search"
            ? "Cari Nilai"
            : activeTab === "delete-value"
              ? "Hapus Nilai"
              : "Hapus Node Pertama";

  const controls = (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      {activeTab !== "delete-head" ? (
        <div className="w-36 sm:w-44">
          <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--ink)]">
            {activeTab === "search" || activeTab === "delete-value"
              ? "Nilai (atau klik node)"
              : "Nilai Node Baru"}
          </label>
          <input
            id={inputId}
            type="number"
            inputMode="numeric"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (validationError) setValidationError("");
            }}
            className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
          />
        </div>
      ) : (
        <p className="text-sm font-medium text-[var(--ink-muted)]">
          Menghapus node paling depan lalu memindahkan HEAD ke node berikutnya.
        </p>
      )}

      {activeTab === "insert-at" ? (
        <div className="w-32 sm:w-36">
          <label htmlFor={posInputId} className="block text-xs font-semibold text-[var(--ink)]">
            Posisi (0..{nodes.length})
          </label>
          <input
            id={posInputId}
            type="number"
            inputMode="numeric"
            value={positionInput}
            onChange={(e) => {
              setPositionInput(e.target.value);
              if (validationError) setValidationError("");
            }}
            className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
          />
        </div>
      ) : null}

      {activeTab === "search" && isDoubly ? (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchDirection("forward")}
            aria-pressed={searchDirection === "forward"}
            className={`min-h-[44px] rounded-lg border px-3 text-xs font-semibold ${
              searchDirection === "forward"
                ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
            }`}
          >
            Maju (HEAD)
          </button>
          <button
            type="button"
            onClick={() => setSearchDirection("backward")}
            aria-pressed={searchDirection === "backward"}
            className={`min-h-[44px] rounded-lg border px-3 text-xs font-semibold ${
              searchDirection === "backward"
                ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
            }`}
          >
            Mundur (TAIL)
          </button>
        </div>
      ) : null}

      <button
        type="submit"
        className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
      >
        {actionButtonLabel}
      </button>
    </form>
  );

  const stage = (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <span className="font-mono-code font-semibold text-[var(--ink)]">
          Klik node untuk mengisi nilai ke input
        </span>
        <span className="font-mono-code">{activeTypeMeta.badge}</span>
      </div>

      <AnimatePresence>
        {currentStep?.bypassFromIndex !== null &&
        currentStep?.bypassFromIndex !== undefined ? (
          <motion.div
            key="bypass-notice"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-3 flex items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)]"
          >
            <svg width="24" height="14" viewBox="0 0 24 14" aria-hidden="true">
              <defs>
                <marker id={`bp-${bypassMarkerId}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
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
              NEXT node {displayedNodes[currentStep.bypassFromIndex]?.value} dialihkan langsung menuju{" "}
              {currentStep.bypassToIndex !== null
                ? `node ${displayedNodes[currentStep.bypassToIndex]?.value}`
                : isCircular
                  ? `HEAD (${displayedNodes[0]?.value})`
                  : "NULL"}
              .
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="overflow-x-auto pb-2 pt-2">
        <div className="inline-flex min-w-full flex-col">
          <div className="flex min-w-max items-center gap-1.5 px-1">
            {isDoubly ? (
              <>
                <div className="flex flex-col items-center">
                  <span className="font-mono-code mb-1.5 text-[10px] font-semibold text-[var(--ink-muted)]">
                    PREV
                  </span>
                  <div className="flex h-16 min-w-[52px] items-center justify-center rounded-lg border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)] px-2">
                    <span className="font-mono-code text-[11px] font-bold text-[var(--ink-muted)]">
                      NULL
                    </span>
                  </div>
                </div>
                <ArrowConnector />
              </>
            ) : null}

            <motion.div layout className="flex flex-col items-center">
              <span className="font-mono-code mb-1.5 text-[10px] font-semibold text-[var(--ink-muted)]">
                {currentStep?.headRedirected ? "PINDAH" : "HEAD"}
              </span>
              <div
                className={`flex h-16 min-w-[68px] flex-col items-center justify-center rounded-lg border-2 px-2.5 transition-colors ${
                  currentStep?.headRedirected
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                }`}
              >
                <span className="font-mono-code text-xs font-bold tracking-wider">HEAD</span>
                <span className="font-mono-code mt-0.5 text-[10px] opacity-90">
                  {displayedNodes.length === 0
                    ? currentStep?.pendingHeadNode
                      ? `-> ${currentStep.pendingHeadNode.value}`
                      : "-> NULL"
                    : currentStep?.headMovingToIndex !== null &&
                        currentStep?.headMovingToIndex !== undefined
                      ? `-> ${displayedNodes[currentStep.headMovingToIndex]?.value}`
                      : `-> ${displayedNodes[0].value}`}
                </span>
              </div>
            </motion.div>

            <ArrowConnector highlight={Boolean(currentStep?.headRedirected)} />

            <AnimatePresence>
              {currentStep?.pendingHeadNode ? (
                <motion.div
                  key={`head-${currentStep.pendingHeadNode.id}`}
                  initial={{ opacity: 0, y: -16, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  className="flex items-center gap-1.5"
                >
                  <div className="flex flex-col items-center">
                    <span className="font-mono-code mb-1.5 rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-ink)]">
                      Node Baru
                    </span>
                    <div className="flex h-16 overflow-hidden rounded-lg border-2 border-dashed border-[var(--accent)] bg-[var(--surface)]">
                      {isDoubly ? (
                        <div className="flex min-w-[44px] flex-col items-center justify-center border-r border-[var(--line)] px-1.5">
                          <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                            PREV
                          </span>
                          <span className="font-mono-code text-[10px] font-semibold text-[var(--cobalt)]">
                            NULL
                          </span>
                        </div>
                      ) : null}
                      <div className="flex min-w-[50px] flex-col items-center justify-center border-r border-[var(--line)] px-2">
                        <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                          DATA
                        </span>
                        <span className="font-mono-code text-base font-bold text-[var(--ink)]">
                          {currentStep.pendingHeadNode.value}
                        </span>
                      </div>
                      <div className="flex min-w-[52px] flex-col items-center justify-center px-2">
                        <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                          NEXT
                        </span>
                        <span className="font-mono-code text-[10px] font-semibold text-[var(--cobalt)]">
                          {displayedNodes.length > 0 ? `-> ${displayedNodes[0].value}` : "NULL"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ArrowConnector highlight bidirectional={isDoubly} />
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence mode="popLayout">
              {displayedNodes.map((node, idx) => {
                const isCurrent = currentStep?.currentIndex === idx;
                const isPrev = currentStep?.prevIndex === idx;
                const isFound = currentStep?.foundIndex === idx;
                const isDeleting = currentStep?.deletingIndex === idx;
                const isConnectedNew = currentStep?.connectedNewIndex === idx;
                const isFirst = idx === 0;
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

                const prevValueLabel = isFirst
                  ? "NULL"
                  : `<- ${displayedNodes[idx - 1].value}`;

                const nextValueLabel = !isLast
                  ? `-> ${displayedNodes[idx + 1].value}`
                  : currentStep?.pendingNode && currentStep?.phase === "connect"
                    ? `-> ${currentStep.pendingNode.value}`
                    : isCircular
                      ? `-> ${displayedNodes[0].value}`
                      : "NULL";

                return (
                  <motion.div
                    key={node.id}
                    layout
                    initial={{ opacity: 0, scale: 0.85, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.75, y: 12 }}
                    className="flex items-center gap-1.5"
                  >
                    <div className="flex flex-col items-center">
                      <div className="mb-1.5 flex items-center gap-1">
                        <span
                          className={`font-mono-code rounded px-1.5 py-0.5 text-[10px] font-semibold ${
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
                        {isDoubly && isLast ? (
                          <span className="font-mono-code rounded bg-[var(--accent)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--accent-ink)]">
                            TAIL
                          </span>
                        ) : null}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setInputValue(String(node.value));
                          setValidationError("");
                        }}
                        aria-label={`Node berisi nilai ${node.value}, klik untuk mengisi input`}
                        className={`flex h-16 overflow-hidden rounded-lg border-2 transition-colors hover:border-[var(--cobalt)] ${boxBorder}`}
                      >
                        {isDoubly ? (
                          <div className="flex min-w-[46px] flex-col items-center justify-center border-r border-[var(--line)] px-1.5">
                            <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                              PREV
                            </span>
                            <span className="font-mono-code mt-0.5 text-[10px] font-semibold text-[var(--cobalt)]">
                              {prevValueLabel}
                            </span>
                          </div>
                        ) : null}

                        <div className="flex min-w-[52px] flex-col items-center justify-center border-r border-[var(--line)] px-2">
                          <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                            DATA
                          </span>
                          <span className="font-mono-code text-base font-bold text-[var(--ink)]">
                            {node.value}
                          </span>
                        </div>

                        <div className="flex min-w-[54px] flex-col items-center justify-center px-2">
                          <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                            NEXT
                          </span>
                          <span className="font-mono-code mt-0.5 text-[10px] font-semibold text-[var(--cobalt)]">
                            {nextValueLabel}
                          </span>
                        </div>
                      </button>
                    </div>

                    {!isLast ? (
                      <ArrowConnector
                        bidirectional={isDoubly}
                        highlight={isCurrent || currentStep?.bypassFromIndex === idx}
                      />
                    ) : null}

                    {isLast && currentStep?.pendingNode ? (
                      <ArrowConnector
                        bidirectional={isDoubly}
                        highlight
                        label={currentStep.phase === "found-tail" ? "Siap" : "Sambung"}
                      />
                    ) : null}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <AnimatePresence>
              {currentStep?.pendingNode ? (
                <motion.div
                  key={`tail-${currentStep.pendingNode.id}`}
                  initial={{ opacity: 0, x: 16, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  className="flex items-center gap-1.5"
                >
                  <div className="flex flex-col items-center">
                    <span className="font-mono-code mb-1.5 rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-ink)]">
                      Node Baru
                    </span>
                    <div className="flex h-16 overflow-hidden rounded-lg border-2 border-dashed border-[var(--accent)] bg-[var(--surface)]">
                      {isDoubly ? (
                        <div className="flex min-w-[44px] flex-col items-center justify-center border-r border-[var(--line)] px-1.5">
                          <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                            PREV
                          </span>
                          <span className="font-mono-code text-[10px] font-semibold text-[var(--cobalt)]">
                            {displayedNodes.length > 0
                              ? `<- ${displayedNodes[displayedNodes.length - 1].value}`
                              : "NULL"}
                          </span>
                        </div>
                      ) : null}
                      <div className="flex min-w-[50px] flex-col items-center justify-center border-r border-[var(--line)] px-2">
                        <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                          DATA
                        </span>
                        <span className="font-mono-code text-base font-bold text-[var(--ink)]">
                          {currentStep.pendingNode.value}
                        </span>
                      </div>
                      <div className="flex min-w-[50px] flex-col items-center justify-center px-2">
                        <span className="font-mono-code text-[8px] uppercase text-[var(--ink-muted)]">
                          NEXT
                        </span>
                        <span className="font-mono-code text-[10px] font-semibold text-[var(--cobalt)]">
                          {isCircular
                            ? displayedNodes.length > 0
                              ? `-> ${displayedNodes[0].value}`
                              : "-> Diri"
                            : "NULL"}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {!isCircular || displayedNodes.length === 0 ? (
              <>
                {displayedNodes.length > 0 ? <ArrowConnector /> : null}
                <motion.div layout className="flex flex-col items-center">
                  <span className="font-mono-code mb-1.5 text-[10px] font-semibold text-[var(--ink-muted)]">
                    UJUNG
                  </span>
                  <div className="flex h-16 min-w-[58px] items-center justify-center rounded-lg border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)] px-3">
                    <span className="font-mono-code text-xs font-bold tracking-wider text-[var(--ink-muted)]">
                      NULL
                    </span>
                  </div>
                </motion.div>
              </>
            ) : null}
          </div>

          {isCircular && displayedNodes.length > 0 ? (
            <div className="mt-2 px-1">
              <svg
                viewBox="0 0 600 42"
                className="h-10 w-full max-w-2xl"
                preserveAspectRatio="none"
                role="img"
                aria-label="Panah melengkung menunjukkan NEXT node terakhir kembali ke node pertama HEAD"
              >
                <defs>
                  <marker id={`circ-${circularMarkerId}`} markerWidth="8" markerHeight="8" refX="6" refY="3.5" orient="auto">
                    <polygon points="0 0, 7 3.5, 0 7" fill="var(--accent)" />
                  </marker>
                </defs>
                <path
                  d="M 550 4 C 550 36, 120 36, 112 6"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  markerEnd={`url(#circ-${circularMarkerId})`}
                />
              </svg>
              <p className="font-mono-code text-[11px] font-semibold text-[var(--accent)]">
                Loop Melingkar: NEXT node terakhir ({displayedNodes[displayedNodes.length - 1].value}) menunjuk kembali ke HEAD ({displayedNodes[0].value}), tanpa NULL.
              </p>
            </div>
          ) : null}
        </div>
      </div>

      {displayedNodes.length === 0 ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm">
          <span className="text-[var(--ink-muted)]">
            Linked List kosong (HEAD = NULL). Sisipkan node baru atau reset data awal.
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
  );

  return (
    <SimulatorShell
      title="Linked List"
      headerExtra={headerExtra}
      customDataPanel={customDataPanel}
      infoItems={infoItems}
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      tabPanelId="panel-operasi-linked-list"
      controls={controls}
      validationError={validationError}
      stage={stage}
      algorithmSteps={getLinkedListAlgoSteps(activeTab, listType)}
      playback={playback}
      onReset={handleReset}
      resetLabel="Reset (8..47)"
      idleTitle="Siap Menelusuri Linked List"
      idleText="Pilih jenis Linked List (Singly, Doubly, atau Circular) dan operasi di atas, lalu tekan tombol aksi."
    />
  );
}
