"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GraphIcon, PlusIcon, TrashIcon } from "@/components/Icons";
import { SimulatorShell } from "@/components/SimulatorShell";
import {
  DEFAULT_GRAPH_EDGES,
  DEFAULT_GRAPH_VERTICES,
  EXTRA_VERTEX_SLOTS,
  GRAPH_ALGO_STEPS,
  buildGraphTraversalSteps,
} from "@/lib/graphEngine";
import { useStepPlayback } from "@/lib/useStepPlayback";

const TABS = [
  { id: "dfs", label: "DFS (Stack)", icon: <GraphIcon size={15} /> },
  { id: "bfs", label: "BFS (Queue)", icon: <GraphIcon size={15} /> },
];

export function GraphSimulator() {
  const startSelectId = useId();
  const vertexInputId = useId();
  const edgeFromId = useId();
  const edgeToId = useId();

  const [vertices, setVertices] = useState(DEFAULT_GRAPH_VERTICES);
  const [edges, setEdges] = useState(DEFAULT_GRAPH_EDGES);
  const [activeTab, setActiveTab] = useState("dfs");
  const [startVertex, setStartVertex] = useState("A");
  const [newVertexName, setNewVertexName] = useState("G");
  const [edgeFrom, setEdgeFrom] = useState("A");
  const [edgeTo, setEdgeTo] = useState("F");
  const [validationError, setValidationError] = useState("");

  const playback = useStepPlayback();
  const currentStep = playback.currentStep;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setValidationError("");
    playback.clearRun();
  };

  const handleReset = () => {
    playback.clearRun();
    setValidationError("");
    setVertices(DEFAULT_GRAPH_VERTICES);
    setEdges(DEFAULT_GRAPH_EDGES);
    setStartVertex("A");
    setNewVertexName("G");
  };

  const handleAddVertex = (event) => {
    event.preventDefault();
    playback.clearRun();
    const cleaned = newVertexName.trim().toUpperCase();
    if (!cleaned || !/^[A-Z0-9]{1,3}$/.test(cleaned)) {
      setValidationError("Nama vertex harus 1 sampai 3 huruf/angka (contoh: G atau H).");
      return;
    }
    if (vertices.some((v) => v.id === cleaned)) {
      setValidationError(`Vertex ${cleaned} sudah ada di dalam Graph.`);
      return;
    }
    const extraUsed = vertices.length - DEFAULT_GRAPH_VERTICES.length;
    if (extraUsed >= EXTRA_VERTEX_SLOTS.length) {
      setValidationError("Kapasitas maksimal vertex kustom (8 vertex) sudah penuh.");
      return;
    }
    const slot = EXTRA_VERTEX_SLOTS[extraUsed];
    setValidationError("");
    setVertices([...vertices, { id: cleaned, x: slot.x, y: slot.y }]);
    setEdgeTo(cleaned);
    setNewVertexName(cleaned === "G" ? "H" : "");
  };

  const handleToggleEdge = (event) => {
    event.preventDefault();
    playback.clearRun();
    if (edgeFrom === edgeTo) {
      setValidationError("Pilih dua vertex berbeda untuk menyambung atau melepas edge.");
      return;
    }
    const existingIndex = edges.findIndex(
      (e) =>
        (e.from === edgeFrom && e.to === edgeTo) ||
        (e.from === edgeTo && e.to === edgeFrom)
    );
    setValidationError("");
    if (existingIndex >= 0) {
      setEdges(edges.filter((_, idx) => idx !== existingIndex));
    } else {
      setEdges([
        ...edges,
        { id: `${edgeFrom}-${edgeTo}`, from: edgeFrom, to: edgeTo },
      ]);
    }
  };

  const handleStart = (event) => {
    event.preventDefault();
    setValidationError("");
    playback.startRun(buildGraphTraversalSteps(vertices, edges, activeTab, startVertex));
  };

  const hasSelectedEdge = edges.some(
    (e) =>
      (e.from === edgeFrom && e.to === edgeTo) ||
      (e.from === edgeTo && e.to === edgeFrom)
  );

  const customDataPanel = (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
      <form
        onSubmit={handleAddVertex}
        className="flex flex-col gap-2 sm:flex-row sm:items-end lg:col-span-5"
      >
        <div className="flex-1">
          <label htmlFor={vertexInputId} className="block text-xs font-semibold text-[var(--ink)]">
            Tambah Vertex Kustom (maks. 8)
          </label>
          <input
            id={vertexInputId}
            type="text"
            maxLength={3}
            value={newVertexName}
            onChange={(e) => {
              setNewVertexName(e.target.value);
              if (validationError) setValidationError("");
            }}
            placeholder="G"
            className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm uppercase text-[var(--ink)]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[var(--cobalt)] px-3.5 py-2 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90"
        >
          <PlusIcon size={14} />
          <span>Tambah Vertex</span>
        </button>
      </form>

      <form
        onSubmit={handleToggleEdge}
        className="flex flex-col gap-2 sm:flex-row sm:items-end lg:col-span-7"
      >
        <div className="grid flex-1 grid-cols-2 gap-2">
          <div>
            <label htmlFor={edgeFromId} className="block text-xs font-semibold text-[var(--ink)]">
              Dari Vertex
            </label>
            <select
              id={edgeFromId}
              value={edgeFrom}
              onChange={(e) => setEdgeFrom(e.target.value)}
              className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-2 text-sm font-semibold text-[var(--ink)]"
            >
              {vertices.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={edgeToId} className="block text-xs font-semibold text-[var(--ink)]">
              Ke Vertex
            </label>
            <select
              id={edgeToId}
              value={edgeTo}
              onChange={(e) => setEdgeTo(e.target.value)}
              className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-2 text-sm font-semibold text-[var(--ink)]"
            >
              {vertices.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.id}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)]"
        >
          {hasSelectedEdge ? <TrashIcon size={14} /> : <PlusIcon size={14} />}
          <span>{hasSelectedEdge ? "Hapus Edge" : "Tambah Edge"}</span>
        </button>
      </form>
    </div>
  );

  const infoItems = [
    { label: "Jumlah Vertex", value: String(vertices.length) },
    { label: "Jumlah Edge", value: String(edges.length) },
    { label: "Jenis", value: "Undirected, Unweighted" },
  ];

  const controls = (
    <form onSubmit={handleStart} className="flex flex-wrap items-end justify-between gap-3">
      <div className="w-48 sm:w-60">
        <label htmlFor={startSelectId} className="block text-xs font-semibold text-[var(--ink)]">
          Vertex awal (atau klik simpul di grafik)
        </label>
        <select
          id={startSelectId}
          value={startVertex}
          onChange={(e) => {
            setStartVertex(e.target.value);
            playback.clearRun();
          }}
          className="font-mono-code mt-1 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-base font-semibold text-[var(--ink)]"
        >
          {vertices.map((v) => (
            <option key={v.id} value={v.id}>
              Vertex {v.id}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
      >
        Jalankan {activeTab.toUpperCase()} dari {startVertex}
      </button>
    </form>
  );

  const visitedVertices = currentStep?.visitedVertices || [];
  const activeVertex = currentStep?.activeVertex || null;
  const visitedEdgeIds = currentStep?.visitedEdgeIds || [];
  const activeEdgeId = currentStep?.activeEdgeId || null;
  const frontier = currentStep?.frontier || [];
  const visitOrder = currentStep?.visitOrder || [];

  const stage = (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
        <span className="font-mono-code font-semibold text-[var(--ink)]">
          Klik vertex mana saja untuk menjadikannya titik awal
        </span>
        <span className="font-mono-code text-[var(--cobalt)]">
          Dikunjungi: {visitedVertices.length}/{vertices.length}
        </span>
      </div>

      <div className="mx-auto max-w-lg">
        <svg
          viewBox="0 0 465 210"
          className="h-auto w-full"
          role="img"
          aria-label="Visualisasi Graph undirected unweighted"
        >
          {edges.map((edge) => {
            const v1 = vertices.find((v) => v.id === edge.from);
            const v2 = vertices.find((v) => v.id === edge.to);
            if (!v1 || !v2) return null;
            const isActive = activeEdgeId === edge.id;
            const isVisited = visitedEdgeIds.includes(edge.id);

            return (
              <motion.line
                key={edge.id}
                x1={v1.x}
                y1={v1.y}
                x2={v2.x}
                y2={v2.y}
                animate={{
                  stroke: isActive
                    ? "var(--accent)"
                    : isVisited
                      ? "var(--cobalt)"
                      : "var(--border-strong)",
                  strokeWidth: isActive ? 3.5 : isVisited ? 2.6 : 1.8,
                }}
              />
            );
          })}

          {vertices.map((v) => {
            const isActive = activeVertex === v.id;
            const isVisited = visitedVertices.includes(v.id);
            const isQueued = !isVisited && frontier.includes(v.id);
            const isStart = startVertex === v.id;

            const fill = isActive
              ? "var(--accent)"
              : isVisited
                ? "var(--cobalt)"
                : isQueued
                  ? "var(--cobalt-soft)"
                  : "var(--surface)";
            const textColor = isActive
              ? "var(--accent-ink)"
              : isVisited
                ? "var(--cobalt-ink)"
                : "var(--ink)";

            return (
              <g
                key={v.id}
                role="button"
                tabIndex={0}
                aria-label={`Pilih vertex ${v.id} sebagai titik awal`}
                onClick={() => {
                  setStartVertex(v.id);
                  playback.clearRun();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setStartVertex(v.id);
                    playback.clearRun();
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                {isActive || isStart ? (
                  <motion.circle
                    cx={v.x}
                    cy={v.y}
                    r="25"
                    fill="none"
                    stroke={isActive ? "var(--accent)" : "var(--cobalt)"}
                    strokeWidth="2"
                    strokeDasharray={isStart && !isActive ? "4 3" : undefined}
                  />
                ) : null}
                <motion.circle
                  cx={v.x}
                  cy={v.y}
                  r="19"
                  animate={{ scale: isActive ? 1.08 : 1, fill }}
                  stroke={
                    isActive
                      ? "var(--accent)"
                      : isStart
                        ? "var(--cobalt)"
                        : "var(--border-strong)"
                  }
                  strokeWidth="2"
                />
                <text
                  x={v.x}
                  y={v.y + 4.5}
                  textAnchor="middle"
                  className="font-mono-code"
                  fontSize="12.5"
                  fontWeight="700"
                  fill={textColor}
                >
                  {v.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Struktur Bantu:{" "}
            {currentStep?.frontierLabel ||
              (activeTab === "dfs" ? "Stack (Tumpukan)" : "Queue (Antrean)")}
          </p>
          <div className="mt-2.5 flex min-h-[40px] flex-wrap items-center gap-2">
            <AnimatePresence>
              {frontier.map((vId, idx) => {
                const isTop = activeTab === "dfs" && idx === frontier.length - 1;
                const isFront = activeTab === "bfs" && idx === 0;
                return (
                  <motion.span
                    key={`${vId}-${idx}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.75 }}
                    className={`font-mono-code inline-flex h-9 items-center gap-1 rounded-md border px-2.5 text-sm font-bold ${
                      isTop || isFront
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink)]"
                    }`}
                  >
                    <span>{vId}</span>
                    {isTop ? <span className="text-[9px]">TOP</span> : null}
                    {isFront ? <span className="text-[9px]">FRONT</span> : null}
                  </motion.span>
                );
              })}
            </AnimatePresence>
            {frontier.length === 0 ? (
              <span className="font-mono-code text-xs text-[var(--ink-muted)]">Kosong</span>
            ) : null}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
            Urutan Kunjungan ({activeTab.toUpperCase()})
          </p>
          <div className="mt-2.5 flex min-h-[40px] flex-wrap items-center gap-2">
            <AnimatePresence>
              {visitOrder.map((vId, idx) => (
                <motion.span
                  key={`${vId}-${idx}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`font-mono-code inline-flex h-9 items-center rounded-md border px-2.5 text-sm font-bold ${
                    vId === activeVertex
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                  }`}
                >
                  {idx + 1}. {vId}
                </motion.span>
              ))}
            </AnimatePresence>
            {visitOrder.length === 0 ? (
              <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                Belum dimulai
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <SimulatorShell
      title="Graph"
      customDataPanel={customDataPanel}
      infoItems={infoItems}
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      tabPanelId="panel-operasi-graph"
      controls={controls}
      validationError={validationError}
      stage={stage}
      algorithmSteps={GRAPH_ALGO_STEPS[activeTab]}
      playback={playback}
      onReset={handleReset}
      idleTitle="Siap Menelusuri Graph"
      idleText="Klik salah satu vertex sebagai titik awal, pilih DFS atau BFS, lalu tekan tombol Jalankan."
    />
  );
}
