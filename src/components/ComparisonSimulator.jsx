"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  PauseIcon,
  PlayIcon,
  ResetIcon,
  StepNextIcon,
  StepPrevIcon,
} from "@/components/Icons";
import { SIM_SCENARIOS, buildComparisonRace } from "@/lib/comparisonSimEngine";
import { useStepPlayback } from "@/lib/useStepPlayback";

const MINI_TREE_NODES = [
  { id: 50, x: 160, y: 26 },
  { id: 30, x: 96, y: 74 },
  { id: 70, x: 224, y: 74 },
  { id: 20, x: 64, y: 124 },
  { id: 40, x: 128, y: 124 },
  { id: 60, x: 192, y: 124 },
  { id: 80, x: 256, y: 124 },
];
const MINI_TREE_EDGES = [
  [50, 30],
  [50, 70],
  [30, 20],
  [30, 40],
  [70, 60],
  [70, 80],
];

const MINI_GRAPH_NODES = [
  { id: "A", x: 54, y: 42 },
  { id: "B", x: 146, y: 36 },
  { id: "C", x: 244, y: 44 },
  { id: "D", x: 66, y: 112 },
  { id: "E", x: 158, y: 108 },
  { id: "F", x: 248, y: 116 },
];
const MINI_GRAPH_EDGES = [
  ["A", "B"],
  ["A", "D"],
  ["B", "C"],
  ["B", "E"],
  ["D", "E"],
  ["C", "F"],
  ["E", "F"],
];

function BoxesVisual({ lane }) {
  return (
    <div className="flex flex-wrap gap-2">
      {lane.items.map((val, idx) => {
        const isFound = lane.foundIndex === idx;
        const isActive = lane.activeIndex === idx;
        return (
          <motion.div
            key={idx}
            layout
            className={`flex min-w-[46px] flex-col items-center rounded-xl border-2 px-2.5 py-2 transition-colors ${
              isFound
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : isActive
                  ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
            }`}
          >
            <span className="font-mono-code text-sm font-bold">
              {val === null ? "-" : val}
            </span>
            <span className="font-mono-code text-[10px] opacity-80">[{idx}]</span>
          </motion.div>
        );
      })}
    </div>
  );
}

function ChainVisual({ lane }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="font-mono-code rounded bg-[var(--cobalt-soft)] px-2 py-1 text-[10px] font-bold text-[var(--cobalt)]">
        HEAD
      </span>
      <span className="font-mono-code text-xs text-[var(--ink-muted)]" aria-hidden="true">
        -&gt;
      </span>
      {lane.items.map((val, idx) => {
        const isFound = lane.foundIndex === idx;
        const isActive = lane.activeIndex === idx;
        return (
          <div key={`${val}-${idx}`} className="flex items-center gap-1.5">
            <div
              className={`flex items-center overflow-hidden rounded-lg border-2 ${
                isFound
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                  : isActive
                    ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
              }`}
            >
              <span className="font-mono-code px-2.5 py-1.5 text-sm font-bold">{val}</span>
              <span className="font-mono-code border-l border-current/20 px-1.5 py-1.5 text-[10px] opacity-80">
                NEXT
              </span>
            </div>
            <span className="font-mono-code text-xs text-[var(--ink-muted)]" aria-hidden="true">
              -&gt;
            </span>
          </div>
        );
      })}
      <span className="font-mono-code rounded border border-dashed border-[var(--line)] px-2 py-1 text-[10px] text-[var(--ink-muted)]">
        NULL
      </span>
    </div>
  );
}

function StackQueueVisual({ lane }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-mono-code font-bold text-[var(--cobalt)]">{lane.pointerLabel}</span>
        {lane.lastRemoved !== undefined ? (
          <span className="font-mono-code rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-bold text-[var(--accent)]">
            Keluar: {lane.lastRemoved}
          </span>
        ) : null}
      </div>

      <div className="flex min-h-[54px] flex-wrap items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2.5">
        {lane.items.length === 0 ? (
          <span className="text-xs text-[var(--ink-muted)]">Semua elemen sudah keluar.</span>
        ) : (
          lane.items.map((val, idx) => (
            <div
              key={`${val}-${idx}`}
              className="font-mono-code rounded-lg border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-3 py-1.5 text-sm font-bold text-[var(--cobalt)]"
            >
              {val}
            </div>
          ))
        )}
      </div>

      <p className="font-mono-code text-xs text-[var(--ink-muted)]">
        Urutan keluar:{" "}
        <strong className="text-[var(--ink)]">
          {lane.output.length ? lane.output.join(" -> ") : "-"}
        </strong>
      </p>
    </div>
  );
}

function MiniTreeVisual({ lane }) {
  return (
    <svg viewBox="0 0 320 148" className="h-auto w-full max-w-[340px]" aria-hidden="true">
      {MINI_TREE_EDGES.map(([a, b]) => {
        const na = MINI_TREE_NODES.find((n) => n.id === a);
        const nb = MINI_TREE_NODES.find((n) => n.id === b);
        const activeEdge = lane.visited.includes(a) && lane.visited.includes(b);
        return (
          <line
            key={`${a}-${b}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke={activeEdge ? "var(--cobalt)" : "var(--line)"}
            strokeWidth={activeEdge ? "2.6" : "1.8"}
          />
        );
      })}
      {MINI_TREE_NODES.map((n) => {
        const isFound = lane.foundNode === n.id;
        const isActive = lane.activeNode === n.id;
        const isVisited = lane.visited.includes(n.id);
        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r="15"
              fill={
                isFound || isActive
                  ? "var(--accent)"
                  : isVisited
                    ? "var(--cobalt)"
                    : "var(--surface)"
              }
              stroke={
                isFound || isActive
                  ? "var(--accent)"
                  : isVisited
                    ? "var(--cobalt)"
                    : "var(--border-strong)"
              }
              strokeWidth="2"
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              className="font-mono-code"
              fontSize="11"
              fontWeight="700"
              fill={
                isFound || isActive
                  ? "var(--accent-ink)"
                  : isVisited
                    ? "var(--cobalt-ink)"
                    : "var(--ink)"
              }
            >
              {n.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MiniGraphVisual({ lane }) {
  return (
    <svg viewBox="0 0 300 146" className="h-auto w-full max-w-[320px]" aria-hidden="true">
      {MINI_GRAPH_EDGES.map(([a, b]) => {
        const na = MINI_GRAPH_NODES.find((n) => n.id === a);
        const nb = MINI_GRAPH_NODES.find((n) => n.id === b);
        const activeEdge = lane.visited.includes(a) && lane.visited.includes(b);
        return (
          <line
            key={`${a}-${b}`}
            x1={na.x}
            y1={na.y}
            x2={nb.x}
            y2={nb.y}
            stroke={activeEdge ? "var(--cobalt)" : "var(--line)"}
            strokeWidth={activeEdge ? "2.6" : "1.8"}
          />
        );
      })}
      {MINI_GRAPH_NODES.map((n) => {
        const isFound = lane.foundNode === n.id;
        const isActive = lane.activeNode === n.id;
        const isVisited = lane.visited.includes(n.id);
        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r="15"
              fill={
                isFound || isActive
                  ? "var(--accent)"
                  : isVisited
                    ? "var(--cobalt)"
                    : "var(--surface)"
              }
              stroke={
                isFound || isActive
                  ? "var(--accent)"
                  : isVisited
                    ? "var(--cobalt)"
                    : "var(--border-strong)"
              }
              strokeWidth="2"
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              className="font-mono-code"
              fontSize="11"
              fontWeight="700"
              fill={
                isFound || isActive
                  ? "var(--accent-ink)"
                  : isVisited
                    ? "var(--cobalt-ink)"
                    : "var(--ink)"
              }
            >
              {n.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LaneCard({ lane, tone }) {
  const accentText = tone === "a" ? "text-[var(--cobalt)]" : "text-[var(--accent)]";
  const borderTone = lane.finished
    ? "border-[var(--success-ink)]/60"
    : tone === "a"
      ? "border-[var(--cobalt)]/45"
      : "border-[var(--accent)]/45";

  return (
    <article className={`flex flex-col justify-between rounded-2xl border-2 ${borderTone} bg-[var(--surface-muted)]/60 p-4 sm:p-5`}>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={`font-display text-lg font-bold ${accentText}`}>{lane.title}</h3>
          <span
            className={`font-mono-code rounded-full px-2.5 py-1 text-xs font-bold ${
              lane.finished
                ? "bg-[var(--success-bg)] text-[var(--success-ink)]"
                : "bg-[var(--surface)] text-[var(--ink)]"
            }`}
          >
            {lane.finished ? `Selesai: ${lane.stepsUsed} tahap` : `Tahap: ${lane.stepsUsed}`}
          </span>
        </div>

        <div className="mt-4 min-h-[104px]">
          {lane.type === "boxes" ? <BoxesVisual lane={lane} /> : null}
          {lane.type === "chain" ? <ChainVisual lane={lane} /> : null}
          {lane.type === "stackQueue" ? <StackQueueVisual lane={lane} /> : null}
          {lane.type === "tree" ? <MiniTreeVisual lane={lane} /> : null}
          {lane.type === "graph" ? <MiniGraphVisual lane={lane} /> : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
        <p className="text-xs font-medium text-[var(--ink-muted)]">{lane.status}</p>
        <Link
          href={lane.href}
          className="font-mono-code text-xs font-bold text-[var(--cobalt)] hover:underline"
        >
          Simulasi Lengkap -&gt;
        </Link>
      </div>
    </article>
  );
}

export function ComparisonSimulator() {
  const [scenarioId, setScenarioId] = useState(SIM_SCENARIOS[0].id);
  const activeScenario = SIM_SCENARIOS.find((s) => s.id === scenarioId) || SIM_SCENARIOS[0];
  const [targetKey, setTargetKey] = useState(activeScenario.defaultTarget);

  const playback = useStepPlayback();

  const currentRace = buildComparisonRace(scenarioId, targetKey);
  const frame = playback.hasActiveRun ? playback.currentStep : currentRace.steps[0];
  const totalSteps = playback.hasActiveRun ? playback.steps.length - 1 : currentRace.steps.length - 1;
  const isDone = playback.hasActiveRun && playback.stepIndex >= playback.steps.length - 1;

  const handleSelectScenario = (nextId) => {
    const found = SIM_SCENARIOS.find((s) => s.id === nextId) || SIM_SCENARIOS[0];
    setScenarioId(found.id);
    setTargetKey(found.defaultTarget);
    playback.clearRun();
  };

  const handleSelectTarget = (nextTarget) => {
    setTargetKey(nextTarget);
    playback.clearRun();
  };

  const handleRunRace = () => {
    const race = buildComparisonRace(scenarioId, targetKey);
    playback.startRun(race.steps);
  };

  const handleReset = () => {
    playback.clearRun();
  };

  return (
    <section
      aria-labelledby="judul-simulasi-perbandingan"
      className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Simulasi Adu Kecepatan &amp; Tahap
          </p>
          <h2
            id="judul-simulasi-perbandingan"
            className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl"
          >
            Simulasi Perbandingan Langsung
          </h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Pilih skenario, klik jalankan, lalu amati struktur mana yang selesai dengan tahap lebih sedikit.
          </p>
        </div>

        <button
          type="button"
          onClick={playback.toggleAutoRunMode}
          aria-pressed={playback.autoRunMode}
          className="font-mono-code inline-flex min-h-[44px] items-center rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)]"
        >
          Mode: {playback.autoRunMode ? "Otomatis" : "Manual"}
        </button>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Skenario simulasi perbandingan">
        {SIM_SCENARIOS.map((sc) => {
          const active = sc.id === scenarioId;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectScenario(sc.id)}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-xs font-bold transition-colors sm:text-sm ${
                active
                  ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                  : "border-[var(--line)] bg-[var(--surface-muted)]/60 text-[var(--ink)] hover:border-[var(--cobalt)]"
              }`}
            >
              {sc.label}
            </button>
          );
        })}
      </div>

      {/* Target & Action Row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/50 p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-code text-xs font-bold text-[var(--ink-muted)]">Target:</span>
          {activeScenario.targets.map((tgt) => {
            const active = tgt.id === targetKey;
            return (
              <button
                key={tgt.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectTarget(tgt.id)}
                className={`inline-flex min-h-[40px] items-center rounded-lg border px-3 text-xs font-bold transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]"
                }`}
              >
                {tgt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRunRace}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-ink)] hover:opacity-90"
          >
            <PlayIcon size={14} />
            <span>Jalankan Simulasi</span>
          </button>

          {playback.hasActiveRun ? (
            <>
              <button
                type="button"
                onClick={playback.toggleAutoPlay}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--cobalt)] bg-[var(--surface)] px-3.5 text-xs font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
              >
                {playback.isAutoPlaying ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
                <span>{playback.isAutoPlaying ? "Jeda" : "Putar otomatis"}</span>
              </button>
              <button
                type="button"
                onClick={playback.prevStep}
                disabled={playback.stepIndex <= 0}
                aria-label="Langkah sebelumnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] disabled:opacity-40"
              >
                <StepPrevIcon size={15} />
              </button>
              <button
                type="button"
                onClick={playback.nextStep}
                disabled={playback.stepIndex >= playback.steps.length - 1}
                aria-label="Langkah berikutnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] disabled:opacity-40"
              >
                <StepNextIcon size={15} />
              </button>
            </>
          ) : null}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--ink-muted)] hover:border-[var(--cobalt)] hover:text-[var(--ink)]"
          >
            <ResetIcon size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Live Side-by-Side Race Canvas */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LaneCard lane={frame.left} tone="a" />
        <LaneCard lane={frame.right} tone="b" />
      </div>

      {/* Live Step Narration & Why Box */}
      <div
        aria-live="polite"
        className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--cobalt)]">
            {playback.hasActiveRun
              ? `Tahap ${playback.stepIndex} dari ${totalSteps}`
              : `Pratinjau (${totalSteps} tahap)`}
          </p>
          <span className="font-mono-code text-xs font-bold text-[var(--accent)]">
            {currentRace.summarySteps}
          </span>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">{frame.narrative}</p>

        {isDone ? (
          <div className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5">
            <p className="font-mono-code text-xs font-bold text-[var(--cobalt)]">
              Hasil &amp; Mengapa: {currentRace.winner}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
              {currentRace.why}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
