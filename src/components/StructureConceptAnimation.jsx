"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const STEP_MS = 1250;
const EASE = [0.32, 0.72, 0, 1];

function useLoopTick(length, active) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    const timer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % length);
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [length, active]);
  return active ? tick : 1;
}

function ArrayConceptAnim({ active }) {
  const frames = [
    { items: [14, 29, 8, 41, 63], focus: 0, badge: "Array 5 slot [0..4]", caption: "Data tersimpan berurutan dengan indeks tetap mulai dari [0]." },
    { items: [14, 29, 8, 41, 63], focus: 3, badge: "Get A[3] = 41 (1 tahap O(1))", caption: "Alamat langsung dihitung dari indeks [3], tidak perlu cek [0..2]." },
    { items: [14, 29, 55, 41, 63], focus: 2, badge: "Set A[2] = 55 (1 tahap O(1))", caption: "Mengganti nilai di indeks [2] cukup 1 tahap tanpa menggeser elemen lain." },
    { items: [14, 99, 29, 55, 41], focus: 1, badge: "Sisip 99 di [1] (geser O(n))", caption: "Menyelipkan data baru di tengah menggeser elemen di kanan satu per satu." },
  ];
  const tick = useLoopTick(frames.length, active);
  const f = frames[tick];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
          {f.badge}
        </span>
        <span className="font-mono-code text-xs text-[var(--ink-muted)]">Ukuran Tetap (0..4)</span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 py-2">
        {f.items.map((val, idx) => {
          const hit = idx === f.focus;
          return (
            <motion.div
              key={`${idx}-${val}`}
              animate={{ y: hit ? -7 : 0, scale: hit ? 1.05 : 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              className={`flex min-w-[54px] flex-col items-center rounded-xl border-2 px-3 py-2 transition-colors ${
                hit
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
              }`}
            >
              <span className="font-mono-code text-base font-bold">{val}</span>
              <span className="font-mono-code text-[11px] opacity-80">[{idx}]</span>
            </motion.div>
          );
        })}
      </div>

      <p className="mt-2 text-xs font-medium text-[var(--ink-muted)]">{f.caption}</p>
    </div>
  );
}

function LinkedListConceptAnim({ active }) {
  const frames = [
    { nodes: [8, 15, 23, 31], focus: 0, caption: "Telusur dimulai dari penanda pertama bernama HEAD (node 8)." },
    { nodes: [8, 15, 23, 31], focus: 1, caption: "Ikuti pointer NEXT dari 8 menuju node berikutnya (15)." },
    { nodes: [8, 15, 23, 31], focus: 2, caption: "Lanjut mengikuti NEXT ke node 23 sampai ketemu atau NULL." },
    { nodes: [5, 8, 15, 23], focus: 0, caption: "Sisip node baru (5) di depan HEAD cukup 1 tahap tanpa menggeser!" },
  ];
  const tick = useLoopTick(frames.length, active);
  const f = frames[tick];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code rounded-full bg-[var(--cobalt-soft)] px-3 py-1 text-xs font-bold text-[var(--cobalt)]">
          HEAD -&gt; Node [{f.nodes[f.focus]}]
        </span>
        <span className="font-mono-code text-xs text-[var(--ink-muted)]">DATA | NEXT</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 py-2">
        <span className="font-mono-code rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-bold text-[var(--accent-ink)]">
          HEAD
        </span>
        <span className="font-mono-code text-xs text-[var(--ink-muted)]" aria-hidden="true">
          -&gt;
        </span>
        {f.nodes.map((val, idx) => {
          const hit = idx === f.focus;
          return (
            <motion.div
              key={`${idx}-${val}`}
              layout
              animate={{ y: hit ? -5 : 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex items-center gap-1.5"
            >
              <div
                className={`flex items-center overflow-hidden rounded-xl border-2 transition-colors ${
                  hit
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)]"
                }`}
              >
                <span className="font-mono-code px-2.5 py-1.5 text-sm font-bold">{val}</span>
                <span className="font-mono-code border-l border-current/25 px-1.5 py-1.5 text-[10px] font-semibold opacity-80">
                  NEXT
                </span>
              </div>
              <motion.span
                animate={{ scale: hit ? [1, 1.35, 1] : 1 }}
                transition={{ duration: 0.5 }}
                className={`font-mono-code text-xs font-bold ${
                  hit ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                }`}
                aria-hidden="true"
              >
                -&gt;
              </motion.span>
            </motion.div>
          );
        })}
        <span className="font-mono-code rounded-lg border border-dashed border-[var(--border-strong)] px-2.5 py-1 text-xs text-[var(--ink-muted)]">
          NULL
        </span>
      </div>

      <p className="mt-2 text-xs font-medium text-[var(--ink-muted)]">{f.caption}</p>
    </div>
  );
}

function StackConceptAnim({ active }) {
  const frames = [
    { stack: [10, 20], op: "Push(10) lalu Push(20)", caption: "Data ditumpuk dari bawah ke atas, TOP menunjuk 20." },
    { stack: [10, 20, 30], op: "Push(30) ke TOP", caption: "Elemen baru 30 diletakkan paling atas dan menjadi TOP baru." },
    { stack: [10, 20, 30], op: "Peek TOP = 30", caption: "Hanya elemen paling atas (TOP) yang bisa dilihat langsung." },
    { stack: [10, 20], op: "Pop() -> Keluar 30", caption: "LIFO: 30 yang paling terakhir masuk justru paling pertama keluar!" },
  ];
  const tick = useLoopTick(frames.length, active);
  const f = frames[tick];

  return (
    <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
      <div className="flex flex-col items-center sm:col-span-6">
        <div className="flex h-[156px] w-44 flex-col-reverse justify-start gap-1.5 rounded-b-2xl border-x-2 border-b-2 border-[var(--cobalt)]/50 bg-[var(--surface)] px-3 pb-3 pt-4">
          <AnimatePresence initial={false}>
            {f.stack.map((val, idx) => {
              const isTop = idx === f.stack.length - 1;
              return (
                <motion.div
                  key={val}
                  layout
                  initial={{ opacity: 0, y: -22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -26 }}
                  transition={{ duration: 0.38, ease: EASE }}
                  className={`flex items-center justify-between rounded-lg border px-3 py-1.5 font-mono-code text-sm font-bold ${
                    isTop
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                  }`}
                >
                  <span>{val}</span>
                  {isTop ? <span className="text-[10px]">TOP</span> : null}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-2 sm:col-span-6">
        <span className="font-mono-code inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
          {f.op}
        </span>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{f.caption}</p>
      </div>
    </div>
  );
}

function QueueConceptAnim({ active }) {
  const frames = [
    { q: [101, 102], op: "Enqueue(101), Enqueue(102)", caption: "Antrean masuk lewat REAR dan mengantre menuju FRONT." },
    { q: [101, 102, 103], op: "Enqueue(103) di REAR", caption: "Data baru (103) selalu masuk ke paling belakang (REAR)." },
    { q: [101, 102, 103], op: "Peek FRONT = 101", caption: "Data paling awal (101) siap dilayani lebih dulu di FRONT." },
    { q: [102, 103], op: "Dequeue() -> Keluar 101", caption: "FIFO: 101 yang paling dulu masuk keluar lebih dulu lewat FRONT!" },
  ];
  const tick = useLoopTick(frames.length, active);
  const f = frames[tick];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
          {f.op}
        </span>
        <span className="font-mono-code text-xs text-[var(--ink-muted)]">FRONT (Keluar) | REAR (Masuk)</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border-y-2 border-[var(--cobalt)]/45 bg-[var(--surface)] px-3 py-3">
        <span className="font-mono-code rounded bg-[var(--accent)] px-2 py-1 text-[10px] font-bold text-[var(--accent-ink)]">
          FRONT
        </span>
        <AnimatePresence initial={false}>
          {f.q.map((val, idx) => {
            const isFront = idx === 0;
            return (
              <motion.div
                key={val}
                layout
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.38, ease: EASE }}
                className={`font-mono-code rounded-xl border-2 px-3.5 py-2 text-sm font-bold ${
                  isFront
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                }`}
              >
                {val}
              </motion.div>
            );
          })}
        </AnimatePresence>
        <span className="font-mono-code ml-auto rounded bg-[var(--cobalt)] px-2 py-1 text-[10px] font-bold text-[var(--cobalt-ink)]">
          REAR
        </span>
      </div>

      <p className="mt-2.5 text-xs font-medium text-[var(--ink-muted)]">{f.caption}</p>
    </div>
  );
}

const TREE_NODES = [
  { id: 50, x: 160, y: 26 },
  { id: 30, x: 94, y: 74 },
  { id: 70, x: 226, y: 74 },
  { id: 20, x: 60, y: 124 },
  { id: 40, x: 128, y: 124 },
  { id: 60, x: 192, y: 124 },
  { id: 80, x: 260, y: 124 },
];
const TREE_EDGES = [
  [50, 30],
  [50, 70],
  [30, 20],
  [30, 40],
  [70, 60],
  [70, 80],
];

function TreeConceptAnim({ active }) {
  const frames = [
    { path: [50], cur: 50, badge: "Tahap 1: Cek Root (50)", caption: "Mencari 60 dari Root 50. Karena 60 > 50, cabang kiri tidak perlu dicek!" },
    { path: [50, 70], cur: 70, badge: "Tahap 2: Turun ke Kanan (70)", caption: "Bandingkan dengan 70. Karena 60 < 70, bergerak turun ke anak kiri." },
    { path: [50, 70, 60], cur: 60, found: true, badge: "Tahap 3: Ketemu Leaf 60!", caption: "Cukup 3 langkah dari Root ke Leaf. Semua node ujung tanpa anak disebut Leaf." },
  ];
  const tick = useLoopTick(frames.length, active);
  const f = frames[tick];

  return (
    <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
      <div className="sm:col-span-7">
        <svg viewBox="0 0 320 148" className="h-auto w-full max-w-[340px]" aria-hidden="true">
          {TREE_EDGES.map(([a, b]) => {
            const na = TREE_NODES.find((n) => n.id === a);
            const nb = TREE_NODES.find((n) => n.id === b);
            const on = f.path.includes(a) && f.path.includes(b);
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={on ? "var(--accent)" : "var(--line)"}
                strokeWidth={on ? "3" : "2"}
              />
            );
          })}
          {TREE_NODES.map((n) => {
            const isCur = f.cur === n.id;
            const visited = f.path.includes(n.id);
            return (
              <g key={n.id}>
                {isCur && active ? (
                  <motion.circle
                    cx={n.x}
                    cy={n.y}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    initial={{ r: 15, opacity: 0.8 }}
                    animate={{ r: 23, opacity: 0 }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                ) : null}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="15"
                  fill={isCur ? "var(--accent)" : visited ? "var(--cobalt)" : "var(--surface)"}
                  stroke={isCur ? "var(--accent)" : visited ? "var(--cobalt)" : "var(--border-strong)"}
                  strokeWidth="2"
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  className="font-mono-code"
                  fontSize="11"
                  fontWeight="700"
                  fill={isCur ? "var(--accent-ink)" : visited ? "var(--cobalt-ink)" : "var(--ink)"}
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="space-y-2 sm:col-span-5">
        <span className="font-mono-code inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
          {f.badge}
        </span>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{f.caption}</p>
      </div>
    </div>
  );
}

const GRAPH_NODES = [
  { id: "A", x: 54, y: 44 },
  { id: "B", x: 146, y: 36 },
  { id: "C", x: 244, y: 46 },
  { id: "D", x: 66, y: 114 },
  { id: "E", x: 158, y: 108 },
  { id: "F", x: 248, y: 118 },
];
const GRAPH_EDGES = [
  ["A", "B"],
  ["A", "D"],
  ["B", "C"],
  ["B", "E"],
  ["D", "E"],
  ["C", "F"],
  ["E", "F"],
];

function GraphConceptAnim({ active }) {
  const frames = [
    { vis: ["A"], cur: ["A"], badge: "Mulai: Vertex A", caption: "Graph menghubungkan vertex bebas dengan edge dua arah." },
    { vis: ["A", "B", "D"], cur: ["B", "D"], badge: "Lapis 1: B & D", caption: "BFS melangkah dari A ke seluruh tetangga terdekat (B dan D)." },
    { vis: ["A", "B", "D", "C", "E"], cur: ["C", "E"], badge: "Lapis 2: C & E", caption: "Setiap simpul ditandai visited agar rute melingkar (cycle) tidak berulang." },
    { vis: ["A", "B", "D", "C", "E", "F"], cur: ["F"], badge: "Lapis 3: Vertex F", caption: "Seluruh 6 vertex terhubung berhasil dikunjungi melalui jaringan edge." },
  ];
  const tick = useLoopTick(frames.length, active);
  const f = frames[tick];

  return (
    <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
      <div className="sm:col-span-7">
        <svg viewBox="0 0 300 148" className="h-auto w-full max-w-[320px]" aria-hidden="true">
          {GRAPH_EDGES.map(([a, b]) => {
            const na = GRAPH_NODES.find((n) => n.id === a);
            const nb = GRAPH_NODES.find((n) => n.id === b);
            const on = f.vis.includes(a) && f.vis.includes(b);
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={on ? "var(--cobalt)" : "var(--line)"}
                strokeWidth={on ? "2.8" : "1.8"}
              />
            );
          })}
          {GRAPH_NODES.map((n) => {
            const isCur = f.cur.includes(n.id);
            const visited = f.vis.includes(n.id);
            return (
              <g key={n.id}>
                {isCur && active ? (
                  <motion.circle
                    cx={n.x}
                    cy={n.y}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    initial={{ r: 15, opacity: 0.8 }}
                    animate={{ r: 23, opacity: 0 }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                ) : null}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="15"
                  fill={isCur ? "var(--accent)" : visited ? "var(--cobalt)" : "var(--surface)"}
                  stroke={isCur ? "var(--accent)" : visited ? "var(--cobalt)" : "var(--border-strong)"}
                  strokeWidth="2"
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  className="font-mono-code"
                  fontSize="11"
                  fontWeight="700"
                  fill={isCur ? "var(--accent-ink)" : visited ? "var(--cobalt-ink)" : "var(--ink)"}
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="space-y-2 sm:col-span-5">
        <span className="font-mono-code inline-block rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
          {f.badge}
        </span>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{f.caption}</p>
      </div>
    </div>
  );
}

export function StructureConceptAnimation({ structureId }) {
  const reduceMotion = useReducedMotion();
  const active = !reduceMotion;

  return (
    <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/70 p-4 sm:p-5">
      <p className="font-mono-code mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt)]">
        Animasi Cara Kerja Otomatis
      </p>
      {structureId === "array" ? <ArrayConceptAnim active={active} /> : null}
      {structureId === "linked-list" ? <LinkedListConceptAnim active={active} /> : null}
      {structureId === "stack" ? <StackConceptAnim active={active} /> : null}
      {structureId === "queue" ? <QueueConceptAnim active={active} /> : null}
      {structureId === "tree" ? <TreeConceptAnim active={active} /> : null}
      {structureId === "graph" ? <GraphConceptAnim active={active} /> : null}
    </div>
  );
}
