"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// 2:1 isometric grid. u runs to the lower right, v to the lower left, z goes up.
const S = 20;
const OX = 300;
const OY = 170;
const TICK_MS = 1100;
const EASE = [0.32, 0.72, 0, 1];
const COLOR_FADE = "fill 320ms ease, stroke 320ms ease";

function round(n) {
  return Math.round(n * 10) / 10;
}

function iso(u, v, z = 0) {
  return [round(OX + (u - v) * S), round(OY + (u + v) * (S / 2) - z * S)];
}

function pts(list) {
  return list.map(([x, y]) => `${x},${y}`).join(" ");
}

function mid(list) {
  const sx = list.reduce((acc, p) => acc + p[0], 0);
  const sy = list.reduce((acc, p) => acc + p[1], 0);
  return [round(sx / list.length), round(sy / list.length)];
}

function prism(u, v, z, du, dv, dz) {
  const t0 = iso(u, v, z + dz);
  const t1 = iso(u + du, v, z + dz);
  const t2 = iso(u + du, v + dv, z + dz);
  const t3 = iso(u, v + dv, z + dz);
  const b1 = iso(u + du, v, z);
  const b2 = iso(u + du, v + dv, z);
  const b3 = iso(u, v + dv, z);
  return {
    top: pts([t0, t1, t2, t3]),
    left: pts([t3, t2, b2, b3]),
    right: pts([t1, t2, b2, b1]),
    topC: mid([t0, t1, t2, t3]),
    rightC: mid([t1, t2, b2, b1]),
  };
}

const PAL = {
  blue: { top: "#4357D6", left: "#3448CC", right: "#24329E", stroke: "#8EA0FA", text: "#FFFFFF" },
  amber: { top: "#F9A62B", left: "#E07512", right: "#B4560A", stroke: "#FFD08A", text: "#3A1600" },
  paper: { top: "#FFFFFF", left: "#DCE4FB", right: "#C3D0F5", stroke: "#A9BBE8", text: "#1D2B8A" },
};

// Static geometry
const FLOOR = prism(0, 0, -0.7, 15, 13, 0.7);
const FLOOR_INSET = pts([iso(0.5, 0.5), iso(14.5, 0.5), iso(14.5, 12.5), iso(0.5, 12.5)]);
const FLOOR_SHADOW = pts([iso(0, 0.6, -1.3), iso(15, 0.6, -1.3), iso(15, 13.6, -1.3), iso(0, 13.6, -1.3)]);

const STACK_SHADOW = pts([iso(1.0, 1.0), iso(4.0, 1.0), iso(4.0, 4.0), iso(1.0, 4.0)]);
const STACK_BASE = [0, 0.52, 1.04].map((z) => prism(1.2, 1.2, z, 2.6, 2.6, 0.42));
const STACK_PUSHED = prism(1.2, 1.2, 1.56, 2.6, 2.6, 0.42);

const LL_V = 1.0;
const LL_DV = 1.2;
const LL_NODES = [
  { u: 5.6, val: 8 },
  { u: 8.6, val: 15 },
  { u: 11.6, val: 23 },
].map((node) => ({
  ...node,
  data: prism(node.u, LL_V, 0, 1.1, LL_DV, 0.5),
  next: prism(node.u + 1.1, LL_V, 0, 0.5, LL_DV, 0.5),
}));
const LL_NULL = prism(13.9, LL_V, 0, 0.9, LL_DV, 0.12);
const LL_ARROWS = LL_NODES.map((node, idx) => {
  const from = iso(node.u + 1.35, LL_V + LL_DV / 2, 0.5);
  const target = LL_NODES[idx + 1];
  const to = target
    ? iso(target.u - 0.12, LL_V + LL_DV / 2, 0.5)
    : iso(13.8, LL_V + LL_DV / 2, 0.12);
  return { from, to };
});
const LL_HEAD = iso(5.6, LL_V, 0.5);

const ARR_VALUES = [12, 15, 23, 31, 47, 52];
const ARR_CELLS = ARR_VALUES.map((val, idx) => ({
  val,
  f: prism(1.0, 5.2 + idx * 1.15, 0, 1.2, 1.1, 0.55),
}));

const BELT = prism(4.9, 7.2, 0, 8.0, 1.4, 0.35);
const BELT_STRIPES = Array.from({ length: 10 }, (_, k) => {
  const u = 5.3 + k * 0.8;
  return [iso(u, 7.3, 0.35), iso(u, 8.5, 0.35)];
});
const Q_SLOTS = [3.8, 5.4, 7.0, 8.6, 10.2, 11.8];
const Q_CUBE = prism(Q_SLOTS[0], 7.4, 0.35, 1.1, 1.0, 0.85);
const Q_REAR = iso(5.9, 8.6);
const Q_FRONT = iso(10.7, 8.6);

const PIE = iso(13.6, 5.2);

// Floating card content
const TREE_NODES = [
  { id: 50, x: 510, y: 84 },
  { id: 30, x: 462, y: 116 },
  { id: 70, x: 558, y: 116 },
  { id: 20, x: 436, y: 150 },
  { id: 40, x: 488, y: 150 },
  { id: 60, x: 532, y: 150 },
  { id: 80, x: 584, y: 150 },
];
const TREE_PARENT = { 30: 50, 70: 50, 20: 30, 40: 30, 60: 70, 80: 70 };
const TREE_ORDER = [50, 30, 20, 40, 70, 60, 80];

const GRAPH_NODES = [
  { id: "A", x: 62, y: 102 },
  { id: "B", x: 112, y: 96 },
  { id: "C", x: 162, y: 106 },
  { id: "D", x: 70, y: 146 },
  { id: "E", x: 122, y: 142 },
  { id: "F", x: 166, y: 152 },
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
const GRAPH_PARENT = { B: "A", D: "A", C: "B", E: "B", F: "C" };
const GRAPH_ORDER = ["A", "B", "D", "C", "E", "F"];

function Prism({ f, pal }) {
  return (
    <>
      <polygon points={f.left} style={{ fill: pal.left, transition: COLOR_FADE }} />
      <polygon points={f.right} style={{ fill: pal.right, transition: COLOR_FADE }} />
      <polygon
        points={f.top}
        strokeWidth="1"
        strokeLinejoin="round"
        style={{ fill: pal.top, stroke: pal.stroke, transition: COLOR_FADE }}
      />
    </>
  );
}

function Tag({ x, y, text, width, tone = "cobalt" }) {
  return (
    <g>
      <rect
        x={x - width / 2}
        y={y - 9}
        width={width}
        height="18"
        rx="9"
        fill="var(--surface)"
        stroke="var(--line)"
      />
      <circle
        cx={x - width / 2 + 10}
        cy={y}
        r="2.6"
        fill={tone === "accent" ? "var(--accent)" : "var(--cobalt)"}
      />
      <text
        x={x - width / 2 + 17}
        y={y}
        dominantBaseline="central"
        className="font-mono-code"
        fontSize="8.5"
        fontWeight="700"
        fill="var(--ink)"
      >
        {text}
      </text>
    </g>
  );
}

function nodeStyle(state) {
  if (state === "active") {
    return { fill: "var(--accent)", stroke: "var(--accent)", text: "var(--accent-ink)" };
  }
  if (state === "visited") {
    return { fill: "var(--cobalt)", stroke: "var(--cobalt)", text: "var(--cobalt-ink)" };
  }
  return { fill: "var(--surface-muted)", stroke: "var(--cobalt)", text: "var(--cobalt)" };
}

function edgeStroke(state) {
  if (state === "active") return "var(--accent)";
  if (state === "visited") return "var(--cobalt)";
  return "var(--line)";
}

function CardNode({ x, y, label, state, animate }) {
  const st = nodeStyle(state);
  return (
    <g>
      {state === "active" && animate ? (
        <motion.circle
          key={`ring-${label}`}
          cx={x}
          cy={y}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
          initial={{ r: 11, opacity: 0.7 }}
          animate={{ r: 19, opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut", repeat: Infinity }}
        />
      ) : null}
      <circle
        cx={x}
        cy={y}
        r="11"
        strokeWidth="1.5"
        style={{ fill: st.fill, stroke: st.stroke, transition: COLOR_FADE }}
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        className="font-mono-code"
        fontSize="8.5"
        fontWeight="700"
        style={{ fill: st.text, transition: COLOR_FADE }}
      >
        {label}
      </text>
    </g>
  );
}

function FloatingCard({ x, y, w, h, uid, delay, animate, children }) {
  return (
    <motion.g
      animate={animate ? { y: [0, -4, 0] } : { y: 0 }}
      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="14"
        fill="var(--surface)"
        stroke="var(--line)"
        filter={`url(#cardShadow-${uid})`}
      />
      {children}
    </motion.g>
  );
}

export function HeroIsometricScene() {
  const uid = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;
  const [tick, setTick] = useState(0);

  // One shared clock keeps every structure stepping on the same beat.
  useEffect(() => {
    if (!animate) return undefined;
    const timer = window.setInterval(() => setTick((prev) => prev + 1), TICK_MS);
    return () => window.clearInterval(timer);
  }, [animate]);

  const t = animate ? tick : 3;

  const treePhase = t % 8;
  const treeActive = treePhase < 7 ? TREE_ORDER[treePhase] : null;
  const treeVisited = TREE_ORDER.slice(0, Math.min(treePhase, 7));
  const treeShown = treeActive ? [...treeVisited, treeActive] : treeVisited;
  const treeState = (id) =>
    id === treeActive ? "active" : treeVisited.includes(id) ? "visited" : "idle";

  const graphPhase = t % 8;
  const graphActive = graphPhase < 6 ? GRAPH_ORDER[graphPhase] : null;
  const graphVisited = GRAPH_ORDER.slice(0, Math.min(graphPhase, 6));
  const graphShown = graphActive ? [...graphVisited, graphActive] : graphVisited;
  const graphState = (id) =>
    id === graphActive ? "active" : graphVisited.includes(id) ? "visited" : "idle";

  const stackPhase = t % 8;
  const stackPushed = stackPhase >= 1 && stackPhase <= 4;
  const stackLabel =
    stackPhase === 0 ? "STACK · LIFO" : stackPushed ? "STACK · push(60)" : "STACK · pop()";

  const arrIdx = t % 6;
  const llIdx = t % 4;

  const shift = Math.floor(t / 2);
  const queueActors = [0, 1, 2, 3, 4, 5]
    .map((actor) => {
      const pos = (actor + shift) % 6;
      return { actor, pos, label: 101 + ((shift - pos + 4 + 99) % 99) };
    })
    .sort((a, b) => a.pos - b.pos);

  const enter = (delay) =>
    animate
      ? {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease: EASE, delay },
        }
      : {};

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <svg
        viewBox="0 0 640 480"
        className="h-auto w-full"
        role="img"
        aria-label="Ilustrasi isometrik animasi enam struktur data: Graph dengan BFS, Stack push dan pop, Tree dengan Preorder, Array dengan indeks, Linked List dengan pointer, dan Queue FIFO"
      >
        <defs>
          <linearGradient id={`floorLeft-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B4FD1" />
            <stop offset="100%" stopColor="#2638A8" />
          </linearGradient>
          <linearGradient id={`floorRight-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#223194" />
            <stop offset="100%" stopColor="#16216B" />
          </linearGradient>
          <filter id={`cardShadow-${uid}`} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#2638A8" floodOpacity="0.14" />
          </filter>
          <marker
            id={`arrowIdle-${uid}`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 z" fill="var(--cobalt)" />
          </marker>
          <marker
            id={`arrowActive-${uid}`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Backdrop wash */}
        <path
          d="M 70 130 C 170 30, 470 10, 580 110 C 660 185, 640 360, 520 430 C 400 495, 170 480, 80 390 C 10 320, 0 210, 70 130 Z"
          fill="var(--wash)"
        />

        {/* Floor platform */}
        <motion.g {...enter(0)}>
          <polygon points={FLOOR_SHADOW} fill="var(--cobalt)" fillOpacity="0.08" />
          <polygon points={FLOOR.left} fill={`url(#floorLeft-${uid})`} />
          <polygon points={FLOOR.right} fill={`url(#floorRight-${uid})`} />
          <polygon points={FLOOR.top} fill="var(--surface)" stroke="var(--line)" strokeWidth="1.2" />
          <polygon
            points={FLOOR_INSET}
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        </motion.g>

        {/* Stack: plates pushed onto and popped from TOP */}
        <motion.g {...enter(0.1)}>
          <polygon points={STACK_SHADOW} fill="var(--cobalt)" fillOpacity="0.1" />
          {STACK_BASE.map((f, idx) => (
            <Prism key={idx} f={f} pal={PAL.blue} />
          ))}
          <motion.g
            initial={false}
            animate={{ y: stackPushed ? 0 : -36, opacity: stackPushed ? 1 : 0 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <Prism f={STACK_PUSHED} pal={PAL.amber} />
          </motion.g>
          <Tag x={300} y={100} width={106} text={stackLabel} tone="accent" />
        </motion.g>

        {/* Array: contiguous cells scanned by index */}
        <motion.g {...enter(0.18)}>
          {ARR_CELLS.map((cell, idx) => {
            const on = idx === arrIdx;
            const pal = on ? PAL.amber : PAL.paper;
            return (
              <motion.g
                key={idx}
                initial={false}
                animate={{ y: on ? -7 : 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <Prism f={cell.f} pal={pal} />
                <text
                  x={cell.f.topC[0]}
                  y={cell.f.topC[1]}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-code"
                  fontSize="9"
                  fontWeight="700"
                  style={{ fill: pal.text, transition: COLOR_FADE }}
                >
                  {cell.val}
                </text>
                <text
                  x={cell.f.rightC[0]}
                  y={cell.f.rightC[1]}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-code"
                  fontSize="7"
                  fontWeight="700"
                  style={{ fill: on ? "#FFFFFF" : "#1D2B8A", transition: COLOR_FADE }}
                >
                  [{idx}]
                </text>
              </motion.g>
            );
          })}
          <Tag
            x={150}
            y={334}
            width={112}
            text={`ARRAY · A[${arrIdx}] = ${ARR_VALUES[arrIdx]}`}
          />
        </motion.g>

        {/* Linked List: DATA | NEXT nodes followed pointer by pointer */}
        <motion.g {...enter(0.26)}>
          <text
            x={LL_HEAD[0]}
            y={LL_HEAD[1] - 16}
            textAnchor="middle"
            className="font-mono-code"
            fontSize="8"
            fontWeight="700"
            fill="var(--accent)"
          >
            HEAD
          </text>
          <line
            x1={LL_HEAD[0]}
            y1={LL_HEAD[1] - 11}
            x2={LL_HEAD[0]}
            y2={LL_HEAD[1] - 3}
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {LL_NODES.map((node, idx) => {
            const on = idx === llIdx;
            const arrowOn = idx === llIdx;
            const arrow = LL_ARROWS[idx];
            return (
              <g key={node.val}>
                <Prism f={node.data} pal={on ? PAL.amber : PAL.paper} />
                <Prism f={node.next} pal={PAL.blue} />
                <text
                  x={node.data.topC[0]}
                  y={node.data.topC[1]}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-code"
                  fontSize="9"
                  fontWeight="700"
                  style={{ fill: on ? PAL.amber.text : PAL.paper.text, transition: COLOR_FADE }}
                >
                  {node.val}
                </text>
                <line
                  x1={arrow.from[0]}
                  y1={arrow.from[1]}
                  x2={arrow.to[0]}
                  y2={arrow.to[1]}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  markerEnd={`url(#${arrowOn ? "arrowActive" : "arrowIdle"}-${uid})`}
                  style={{
                    stroke: arrowOn ? "var(--accent)" : "var(--cobalt)",
                    transition: COLOR_FADE,
                  }}
                />
              </g>
            );
          })}
          <Prism f={LL_NULL} pal={llIdx === 3 ? PAL.amber : PAL.paper} />
          <text
            x={LL_NULL.topC[0]}
            y={LL_NULL.topC[1]}
            textAnchor="middle"
            dominantBaseline="central"
            className="font-mono-code"
            fontSize="6.5"
            fontWeight="700"
            style={{
              fill: llIdx === 3 ? PAL.amber.text : PAL.paper.text,
              transition: COLOR_FADE,
            }}
          >
            NULL
          </text>
          <Tag x={520} y={250} width={84} text="LINKED LIST" />
        </motion.g>

        {/* Queue: conveyor, enqueue at REAR and dequeue at FRONT */}
        <motion.g {...enter(0.34)}>
          <Prism f={BELT} pal={{ ...PAL.paper, top: "#E9EEFC", left: "#3448CC", right: "#24329E" }} />
          {BELT_STRIPES.map(([a, b], idx) => (
            <line
              key={idx}
              x1={a[0]}
              y1={a[1]}
              x2={b[0]}
              y2={b[1]}
              stroke="#C9D5F6"
              strokeWidth="1"
            />
          ))}
          {queueActors.map(({ actor, pos, label }) => {
            const du = Q_SLOTS[pos] - Q_SLOTS[0];
            const isFront = pos >= 4;
            const pal = isFront ? PAL.amber : PAL.blue;
            const hidden = pos === 0 || pos === 5;
            return (
              <motion.g
                key={actor}
                initial={false}
                animate={{ x: du * S, y: du * (S / 2), opacity: hidden ? 0 : 1 }}
                transition={pos === 0 ? { duration: 0 } : { duration: 0.6, ease: EASE }}
              >
                <Prism f={Q_CUBE} pal={pal} />
                <text
                  x={Q_CUBE.topC[0]}
                  y={Q_CUBE.topC[1]}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono-code"
                  fontSize="8"
                  fontWeight="700"
                  style={{ fill: pal.text, transition: COLOR_FADE }}
                >
                  {label}
                </text>
              </motion.g>
            );
          })}
          <text
            x={Q_REAR[0] - 6}
            y={Q_REAR[1] + 16}
            textAnchor="middle"
            className="font-mono-code"
            fontSize="7.5"
            fontWeight="700"
            fill="var(--cobalt)"
          >
            REAR
          </text>
          <text
            x={Q_FRONT[0] - 6}
            y={Q_FRONT[1] + 16}
            textAnchor="middle"
            className="font-mono-code"
            fontSize="7.5"
            fontWeight="700"
            fill="var(--accent)"
          >
            FRONT
          </text>
          <Tag x={300} y={404} width={86} text="QUEUE · FIFO" tone="accent" />
        </motion.g>

        {/* Small pie accent on the floor */}
        <motion.g {...enter(0.4)}>
          <g transform={`translate(${PIE[0]}, ${PIE[1]})`}>
            <ellipse cx="0" cy="6" rx="24" ry="11" fill="var(--cobalt)" fillOpacity="0.12" />
            <path d="M -18 -4 A 18 8 0 0 0 18 -4 L 18 2 A 18 8 0 0 1 -18 2 Z" fill="#24329E" />
            <ellipse cx="0" cy="-4" rx="18" ry="8" fill="#5B71F2" stroke="#FFFFFF" strokeWidth="1" />
            <path d="M 0 -4 L 18 -4 A 18 8 0 0 0 0 -12 Z" fill="#F9A62B" />
          </g>
        </motion.g>

        {/* Floating card: Graph BFS */}
        <motion.g {...enter(0.46)}>
          <FloatingCard x={24} y={50} w={172} h={146} uid={uid} delay={0} animate={animate}>
            <text
              x={40}
              y={72}
              className="font-mono-code"
              fontSize="8.5"
              fontWeight="700"
              fill="var(--cobalt)"
            >
              GRAPH · BFS
            </text>
            {GRAPH_EDGES.map(([a, b]) => {
              const na = GRAPH_NODES.find((n) => n.id === a);
              const nb = GRAPH_NODES.find((n) => n.id === b);
              const child = GRAPH_PARENT[b] === a ? b : GRAPH_PARENT[a] === b ? a : null;
              const state = child ? graphState(child) : "idle";
              return (
                <line
                  key={`${a}${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ stroke: edgeStroke(state), transition: COLOR_FADE }}
                />
              );
            })}
            {GRAPH_NODES.map((node) => (
              <CardNode
                key={node.id}
                x={node.x}
                y={node.y}
                label={node.id}
                state={graphState(node.id)}
                animate={animate}
              />
            ))}
            <text
              x={40}
              y={182}
              className="font-mono-code"
              fontSize="8.5"
              fontWeight="600"
              fill="var(--ink-muted)"
            >
              Urutan: {graphShown.join(" ")}
            </text>
          </FloatingCard>
        </motion.g>

        {/* Floating card: Tree Preorder */}
        <motion.g {...enter(0.52)}>
          <FloatingCard x={404} y={40} w={212} h={156} uid={uid} delay={3} animate={animate}>
            <text
              x={420}
              y={62}
              className="font-mono-code"
              fontSize="8.5"
              fontWeight="700"
              fill="var(--cobalt)"
            >
              TREE · PREORDER
            </text>
            {TREE_NODES.filter((n) => TREE_PARENT[n.id]).map((node) => {
              const parent = TREE_NODES.find((n) => n.id === TREE_PARENT[node.id]);
              return (
                <line
                  key={`edge-${node.id}`}
                  x1={parent.x}
                  y1={parent.y}
                  x2={node.x}
                  y2={node.y}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ stroke: edgeStroke(treeState(node.id)), transition: COLOR_FADE }}
                />
              );
            })}
            {TREE_NODES.map((node) => (
              <CardNode
                key={node.id}
                x={node.x}
                y={node.y}
                label={node.id}
                state={treeState(node.id)}
                animate={animate}
              />
            ))}
            <text
              x={420}
              y={182}
              className="font-mono-code"
              fontSize="8.5"
              fontWeight="600"
              fill="var(--ink-muted)"
            >
              Urutan: {treeShown.join(" ")}
            </text>
          </FloatingCard>
        </motion.g>
      </svg>
    </div>
  );
}
