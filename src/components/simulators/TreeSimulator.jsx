"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PlusIcon, TreeIcon } from "@/components/Icons";
import { SimulatorShell } from "@/components/SimulatorShell";
import { parseCustomNumberList } from "@/lib/parseCustomNumbers";
import {
  DEFAULT_TREE_VALUES,
  TREE_ALGO_STEPS,
  buildBstTree,
  buildTreeTraversalSteps,
  describeNodeRoles,
} from "@/lib/treeEngine";
import { useStepPlayback } from "@/lib/useStepPlayback";

const TABS = [
  { id: "preorder", label: "Preorder", icon: <TreeIcon size={15} /> },
  { id: "inorder", label: "Inorder", icon: <TreeIcon size={15} /> },
  { id: "postorder", label: "Postorder", icon: <TreeIcon size={15} /> },
  { id: "levelorder", label: "Level-order", icon: <TreeIcon size={15} /> },
];

const ORDER_DESC = {
  preorder: "Kunjungi Root/Parent dulu, lalu subtree kiri, lalu subtree kanan.",
  inorder: "Kunjungi subtree kiri dulu, lalu Root/Parent, lalu subtree kanan.",
  postorder: "Kunjungi subtree kiri dan kanan dulu, baru Root/Parent.",
  levelorder: "Kunjungi simpul per tingkat kedalaman dari atas ke bawah memakai Queue.",
};

export function TreeSimulator() {
  const customInputId = useId();
  const addNodeInputId = useId();

  const [treeValues, setTreeValues] = useState(DEFAULT_TREE_VALUES);
  const [customInput, setCustomInput] = useState(DEFAULT_TREE_VALUES.join(", "));
  const [addNodeInput, setAddNodeInput] = useState("35");
  const [selectedNodeId, setSelectedNodeId] = useState(30);
  const [activeTab, setActiveTab] = useState("preorder");
  const [validationError, setValidationError] = useState("");

  const tree = useMemo(() => buildBstTree(treeValues), [treeValues]);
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
    setTreeValues(DEFAULT_TREE_VALUES);
    setCustomInput(DEFAULT_TREE_VALUES.join(", "));
    setSelectedNodeId(30);
  };

  const handleApplyCustomTree = (event) => {
    event.preventDefault();
    playback.clearRun();
    const res = parseCustomNumberList(customInput, { minItems: 1, maxItems: 11 });
    if (!res.ok) {
      setValidationError(res.error);
      return;
    }
    const built = buildBstTree(res.values);
    if (built.skippedValues.length > 0) {
      setValidationError(
        `Nilai (${built.skippedValues.join(", ")}) melampaui kedalaman maksimal 4 level sehingga dilewati.`
      );
    } else {
      setValidationError("");
    }
    setTreeValues(built.values);
    setCustomInput(built.values.join(", "));
    setSelectedNodeId(built.rootId);
  };

  const handleAddSingleNode = (event) => {
    event.preventDefault();
    playback.clearRun();
    const trimmed = addNodeInput.trim();
    const parsed = Number(trimmed);
    if (!trimmed || !Number.isInteger(parsed) || parsed < -999 || parsed > 9999) {
      setValidationError("Nilai simpul baru harus bilangan bulat antara -999 hingga 9999.");
      return;
    }
    if (treeValues.includes(parsed)) {
      setValidationError(`Nilai ${parsed} sudah ada di dalam BST.`);
      return;
    }
    const candidate = buildBstTree([...treeValues, parsed]);
    if (candidate.skippedValues.includes(parsed)) {
      setValidationError(
        `Simpul ${parsed} melebihi batas kedalaman 4 tingkat agar grafik tetap terbaca.`
      );
      return;
    }
    setValidationError("");
    setTreeValues(candidate.values);
    setCustomInput(candidate.values.join(", "));
    setSelectedNodeId(parsed);
  };

  const handleStart = (event) => {
    event.preventDefault();
    setValidationError("");
    playback.startRun(buildTreeTraversalSteps(tree, activeTab));
  };

  const customDataPanel = (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
      <form
        onSubmit={handleApplyCustomTree}
        className="flex flex-col gap-2 sm:flex-row sm:items-end lg:col-span-7"
      >
        <div className="flex-1">
          <label htmlFor={customInputId} className="block text-xs font-semibold text-[var(--ink)]">
            Nilai BST Kustom (pisahkan koma, maks. 4 tingkat)
          </label>
          <input
            id={customInputId}
            type="text"
            value={customInput}
            onChange={(e) => {
              setCustomInput(e.target.value);
              if (validationError) setValidationError("");
            }}
            placeholder="50, 30, 70, 20, 40"
            className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-bold text-[var(--cobalt-ink)] hover:opacity-90"
        >
          Bangun Tree
        </button>
      </form>

      <form
        onSubmit={handleAddSingleNode}
        className="flex flex-col gap-2 sm:flex-row sm:items-end lg:col-span-5"
      >
        <div className="flex-1">
          <label htmlFor={addNodeInputId} className="block text-xs font-semibold text-[var(--ink)]">
            Tambah 1 simpul baru
          </label>
          <input
            id={addNodeInputId}
            type="number"
            inputMode="numeric"
            value={addNodeInput}
            onChange={(e) => {
              setAddNodeInput(e.target.value);
              if (validationError) setValidationError("");
            }}
            className="font-mono-code mt-1.5 min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--ink)]"
          />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--cobalt)]"
        >
          <PlusIcon size={14} />
          <span>Sisip Node</span>
        </button>
      </form>
    </div>
  );

  const infoItems = [
    { label: "Height Tree", value: String(tree.height) },
    { label: "Jumlah Node", value: String(tree.nodeCount) },
    { label: "Jumlah Leaf", value: String(tree.leafCount) },
  ];

  const controls = (
    <form onSubmit={handleStart} className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-[var(--ink-muted)]">
        <strong className="text-[var(--ink)]">
          {activeTab === "levelorder" ? "Level-order (BFS)" : activeTab.toUpperCase()}:
        </strong>{" "}
        {ORDER_DESC[activeTab]}
      </p>

      <button
        type="submit"
        className="ml-auto inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2 text-sm font-bold text-[var(--accent-ink)] transition-colors hover:opacity-90"
      >
        Jalankan {activeTab === "levelorder" ? "Level-order" : activeTab}
      </button>
    </form>
  );

  const visitedIds = currentStep?.visitedIds || [];
  const activeNodeId = currentStep?.activeNodeId || null;
  const outputOrder = currentStep?.outputOrder || [];
  const queueFrontier = currentStep?.queueFrontier || [];
  const selectedNode = tree.nodeMap[selectedNodeId] || tree.nodes[0] || null;
  const selectedRoleDescription = describeNodeRoles(selectedNode, tree.nodeMap);

  const stage = (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <svg
            viewBox="0 0 480 265"
            className="h-auto w-full"
            role="img"
            aria-label="Diagram interaktif Binary Search Tree"
          >
            {tree.edges.map((edge) => {
              const fromNode = tree.nodeMap[edge.from];
              const toNode = tree.nodeMap[edge.to];
              if (!fromNode || !toNode) return null;
              const isEdgeActive =
                currentStep?.activeEdge?.from === edge.from &&
                currentStep?.activeEdge?.to === edge.to;
              const isTraversed =
                visitedIds.includes(edge.to) && visitedIds.includes(edge.from);

              return (
                <motion.line
                  key={`${edge.from}-${edge.to}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  animate={{
                    stroke: isEdgeActive
                      ? "var(--accent)"
                      : isTraversed
                        ? "var(--cobalt)"
                        : "var(--border-strong)",
                    strokeWidth: isEdgeActive ? 3.2 : isTraversed ? 2.4 : 1.7,
                  }}
                />
              );
            })}

            {tree.nodes.map((node) => {
              const isActive = activeNodeId === node.id;
              const isVisited = visitedIds.includes(node.id);
              const isSelected = selectedNode?.id === node.id;

              const fill = isActive
                ? "var(--accent)"
                : isVisited
                  ? "var(--cobalt)"
                  : isSelected
                    ? "var(--cobalt-soft)"
                    : "var(--surface)";
              const textColor = isActive
                ? "var(--accent-ink)"
                : isVisited
                  ? "var(--cobalt-ink)"
                  : "var(--ink)";

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Simpul ${node.id}, peran: ${node.roles.join(", ")}`}
                  onClick={() => setSelectedNodeId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedNodeId(node.id);
                    }
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {isActive || isSelected ? (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="25"
                      fill="none"
                      stroke={isActive ? "var(--accent)" : "var(--cobalt)"}
                      strokeWidth="2"
                      strokeDasharray={isSelected && !isActive ? "4 3" : undefined}
                    />
                  ) : null}

                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="19"
                    animate={{ scale: isActive ? 1.08 : 1, fill }}
                    stroke={
                      isActive
                        ? "var(--accent)"
                        : isSelected
                          ? "var(--cobalt)"
                          : "var(--border-strong)"
                    }
                    strokeWidth="2"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4.5}
                    textAnchor="middle"
                    className="font-mono-code"
                    fontSize="12"
                    fontWeight="700"
                    fill={textColor}
                  >
                    {node.id}
                  </text>
                  {node.isRoot ? (
                    <text
                      x={node.x}
                      y={node.y - 24}
                      textAnchor="middle"
                      className="font-mono-code"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--cobalt)"
                    >
                      Root
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Clickable Node Role Inspector */}
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 lg:col-span-5">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
            Klik Node untuk Melihat Perannya
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {tree.nodes.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setSelectedNodeId(n.id)}
                className={`font-mono-code min-h-[38px] min-w-[38px] rounded-md border px-2.5 text-xs font-bold ${
                  selectedNode?.id === n.id
                    ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                }`}
              >
                {n.id}
              </button>
            ))}
          </div>

          {selectedNode ? (
            <div className="mt-3.5 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)]/60 p-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono-code mr-1 text-sm font-bold text-[var(--ink)]">
                  Node {selectedNode.id}:
                </span>
                {selectedNode.roles.map((r) => (
                  <span
                    key={r}
                    className="font-mono-code rounded bg-[var(--cobalt-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--cobalt)]"
                  >
                    {r}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                {selectedRoleDescription}
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <div className="space-y-3 border-t border-[var(--line)] pt-4">
        {activeTab === "levelorder" ? (
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Queue Bantu Level-order
            </p>
            <div className="mt-2 flex min-h-[34px] flex-wrap items-center gap-2">
              {queueFrontier.length > 0 ? (
                queueFrontier.map((id, idx) => (
                  <span
                    key={`${id}-${idx}`}
                    className="font-mono-code inline-flex h-8 items-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 text-xs font-bold text-[var(--ink)]"
                  >
                    {id}
                  </span>
                ))
              ) : (
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">Kosong</span>
              )}
            </div>
          </div>
        ) : null}

        <div>
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Urutan Kunjungan ({activeTab})
          </p>
          <div className="mt-2 flex min-h-[40px] flex-wrap items-center gap-2">
            <AnimatePresence>
              {outputOrder.map((val, idx) => (
                <motion.span
                  key={`${val}-${idx}`}
                  initial={{ opacity: 0, scale: 0.8, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className={`font-mono-code inline-flex min-h-[36px] items-center rounded-lg border px-3 text-sm font-bold ${
                    idx === outputOrder.length - 1 && activeNodeId === val
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                  }`}
                >
                  {idx + 1}. {val}
                </motion.span>
              ))}
            </AnimatePresence>
            {outputOrder.length === 0 ? (
              <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                Belum dimulai. Klik tombol Jalankan di atas.
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <SimulatorShell
      title="Binary Tree"
      customDataPanel={customDataPanel}
      infoItems={infoItems}
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      tabPanelId="panel-operasi-tree"
      controls={controls}
      validationError={validationError}
      stage={stage}
      algorithmSteps={TREE_ALGO_STEPS[activeTab]}
      playback={playback}
      onReset={handleReset}
      idleTitle="Siap Menelusuri Tree"
      idleText="Klik salah satu simpul untuk melihat perannya, atau jalankan traversal Preorder, Inorder, Postorder, maupun Level-order."
    />
  );
}
