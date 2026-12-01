export const DEFAULT_TREE_VALUES = [50, 30, 70, 20, 40, 60, 80];
export const MAX_TREE_DEPTH = 4;

export const TREE_ALGO_STEPS = {
  preorder: [
    "Mulai dari simpul Root sebagai titik awal.",
    "Kunjungi simpul induk (Root/Parent) dan catat ke urutan hasil.",
    "Telusuri seluruh subtree kiri secara rekursif.",
    "Telusuri seluruh subtree kanan secara rekursif.",
  ],
  inorder: [
    "Mulai dari simpul Root menuju ujung subtree paling kiri.",
    "Telusuri seluruh subtree kiri terlebih dahulu.",
    "Kunjungi simpul induk (Root/Parent) dan catat (urutan menaik pada BST).",
    "Telusuri seluruh subtree kanan.",
  ],
  postorder: [
    "Mulai dari simpul Root tanpa mencatatnya terlebih dahulu.",
    "Selesaikan seluruh penelusuran subtree kiri.",
    "Selesaikan seluruh penelusuran subtree kanan.",
    "Terakhir, kunjungi simpul induk (Root/Parent) dan catat ke hasil.",
  ],
  levelorder: [
    "Masukkan simpul Root ke dalam antrean bantu (Queue).",
    "Keluarkan simpul terdepan dari Queue dan catat ke urutan hasil.",
    "Masukkan child kiri lalu child kanan simpul tersebut ke dalam Queue.",
    "Ulangi per level (kedalaman) sampai Queue kosong.",
  ],
};

export function buildBstTree(values) {
  const unique = [];
  for (const val of values) {
    if (Number.isInteger(val) && !unique.includes(val)) {
      unique.push(val);
    }
  }

  if (unique.length === 0) {
    return {
      values: [],
      nodes: [],
      edges: [],
      nodeMap: {},
      height: 0,
      nodeCount: 0,
      leafCount: 0,
      skippedValues: [],
    };
  }

  const rawMap = {};
  let rootValue = null;
  const acceptedValues = [];
  const skippedValues = [];

  for (const val of unique) {
    if (rootValue === null) {
      rootValue = val;
      rawMap[val] = {
        id: val,
        leftId: null,
        rightId: null,
        parentId: null,
        depth: 1,
      };
      acceptedValues.push(val);
      continue;
    }

    let curr = rootValue;
    let placed = false;
    while (curr !== null) {
      const currNode = rawMap[curr];
      if (val < curr) {
        if (currNode.leftId === null) {
          if (currNode.depth + 1 > MAX_TREE_DEPTH) {
            skippedValues.push(val);
          } else {
            currNode.leftId = val;
            rawMap[val] = {
              id: val,
              leftId: null,
              rightId: null,
              parentId: curr,
              depth: currNode.depth + 1,
            };
            acceptedValues.push(val);
          }
          placed = true;
          break;
        }
        curr = currNode.leftId;
      } else {
        if (currNode.rightId === null) {
          if (currNode.depth + 1 > MAX_TREE_DEPTH) {
            skippedValues.push(val);
          } else {
            currNode.rightId = val;
            rawMap[val] = {
              id: val,
              leftId: null,
              rightId: null,
              parentId: curr,
              depth: currNode.depth + 1,
            };
            acceptedValues.push(val);
          }
          placed = true;
          break;
        }
        curr = currNode.rightId;
      }
    }
    if (!placed) {
      skippedValues.push(val);
    }
  }

  // Assign deterministic coordinates by binary slot (horizontal spread = 480, top = 38, stepY = 66).
  const nodes = [];
  const edges = [];
  let maxDepth = 0;

  function assignCoords(nodeId, x, spanX, depth) {
    if (nodeId === null) return;
    const n = rawMap[nodeId];
    maxDepth = Math.max(maxDepth, depth);
    const parentNode = n.parentId !== null ? rawMap[n.parentId] : null;
    const siblingId = parentNode
      ? parentNode.leftId === nodeId
        ? parentNode.rightId
        : parentNode.leftId
      : null;

    const isRoot = n.parentId === null;
    const isLeaf = n.leftId === null && n.rightId === null;
    const roles = [];
    if (isRoot) roles.push("Root");
    if (!isRoot) roles.push("Child");
    if (!isLeaf) roles.push("Parent");
    if (siblingId !== null) roles.push("Sibling");
    if (isLeaf) roles.push("Leaf");

    const enriched = {
      ...n,
      x,
      y: 38 + (depth - 1) * 64,
      siblingId,
      isRoot,
      isLeaf,
      roles,
    };
    rawMap[nodeId] = enriched;
    nodes.push(enriched);

    if (n.leftId !== null) {
      edges.push({ from: nodeId, to: n.leftId });
      assignCoords(n.leftId, x - spanX, spanX * 0.52, depth + 1);
    }
    if (n.rightId !== null) {
      edges.push({ from: nodeId, to: n.rightId });
      assignCoords(n.rightId, x + spanX, spanX * 0.52, depth + 1);
    }
  }

  assignCoords(rootValue, 240, 112, 1);

  const leafCount = nodes.filter((n) => n.isLeaf).length;
  return {
    values: acceptedValues,
    rootId: rootValue,
    nodes,
    edges,
    nodeMap: rawMap,
    height: maxDepth,
    nodeCount: nodes.length,
    leafCount,
    skippedValues,
  };
}

export function describeNodeRoles(node, nodeMap) {
  if (!node) return null;
  const parts = [];
  if (node.isRoot) {
    parts.push(`Simpul ${node.id} adalah Root (simpul paling atas pada kedalaman level 1).`);
  }
  if (node.parentId !== null) {
    parts.push(`Ia merupakan Child langsung dari Parent ${node.parentId}.`);
  }
  if (node.leftId !== null || node.rightId !== null) {
    const children = [
      node.leftId !== null ? `kiri (${node.leftId})` : null,
      node.rightId !== null ? `kanan (${node.rightId})` : null,
    ]
      .filter(Boolean)
      .join(" dan ");
    parts.push(`Ia berperan sebagai Parent bagi child ${children}.`);
  }
  if (node.siblingId !== null && nodeMap[node.siblingId]) {
    parts.push(`Ia merupakan Sibling (saudara satu parent) dari simpul ${node.siblingId}.`);
  }
  if (node.isLeaf) {
    parts.push(`Karena tidak punya anak, simpul ${node.id} disebut Leaf.`);
  }
  return parts.join(" ");
}

const ORDER_META = {
  preorder: {
    label: "Preorder (Root - Kiri - Kanan)",
    intro: "Kunjungi induk (Root/Parent) terlebih dahulu, lalu subtree kiri, lalu subtree kanan.",
  },
  inorder: {
    label: "Inorder (Kiri - Root - Kanan)",
    intro: "Telusuri subtree kiri lebih dulu, kunjungi induk, lalu subtree kanan (terurut menaik di BST).",
  },
  postorder: {
    label: "Postorder (Kiri - Kanan - Root)",
    intro: "Selesaikan seluruh subtree kiri dan kanan sebelum mengunjungi simpul induk.",
  },
  levelorder: {
    label: "Level-order / BFS (Per Tingkat)",
    intro: "Kunjungi simpul tingkat demi tingkat dari atas ke bawah menggunakan Queue.",
  },
};

export function buildTreeTraversalSteps(tree, order) {
  if (!tree || tree.nodeCount === 0) {
    return [
      {
        stepNumber: 1,
        totalSteps: 1,
        activeNodeId: null,
        visitedIds: [],
        outputOrder: [],
        activeEdge: null,
        queueFrontier: [],
        algoStepIndex: 0,
        phase: "empty",
        statusTitle: "Tree masih kosong",
        statusText: "Tambahkan minimal satu nilai simpul terlebih dahulu sebelum menjalankan traversal.",
        outcome: "error",
      },
    ];
  }

  const meta = ORDER_META[order] || ORDER_META.preorder;
  const visited = [];
  const rawSteps = [];

  rawSteps.push({
    activeNodeId: tree.rootId,
    visitedIds: [],
    outputOrder: [],
    activeEdge: null,
    queueFrontier: order === "levelorder" ? [tree.rootId] : [],
    algoStepIndex: 0,
    phase: "start",
    statusTitle: `Mulai traversal ${meta.label}`,
    statusText: meta.intro,
    outcome: "progress",
  });

  if (order === "levelorder") {
    const queue = [{ id: tree.rootId, parentId: null }];
    while (queue.length > 0) {
      const { id, parentId } = queue.shift();
      const node = tree.nodeMap[id];
      visited.push(id);

      const childrenAdded = [];
      if (node.leftId !== null) {
        queue.push({ id: node.leftId, parentId: id });
        childrenAdded.push(node.leftId);
      }
      if (node.rightId !== null) {
        queue.push({ id: node.rightId, parentId: id });
        childrenAdded.push(node.rightId);
      }

      rawSteps.push({
        activeNodeId: id,
        visitedIds: [...visited],
        outputOrder: [...visited],
        activeEdge: parentId !== null ? { from: parentId, to: id } : null,
        queueFrontier: queue.map((q) => q.id),
        algoStepIndex: childrenAdded.length > 0 ? 2 : 1,
        phase: "visit",
        statusTitle: `Kunjungi simpul ${id} (Level ${node.depth})`,
        statusText:
          childrenAdded.length > 0
            ? `Keluarkan ${id} dari Queue, catat ke hasil, lalu masukkan child [${childrenAdded.join(", ")}] ke Queue.`
            : `Keluarkan ${id} dari Queue dan catat ke hasil. Tidak ada child baru untuk dimasukkan.`,
        outcome: "progress",
      });
    }
  } else {
    function visitNode(nodeId, parentId) {
      visited.push(nodeId);
      const node = tree.nodeMap[nodeId];
      const stepIdx =
        order === "preorder" ? 1 : order === "inorder" ? 2 : 3;

      rawSteps.push({
        activeNodeId: nodeId,
        visitedIds: [...visited],
        outputOrder: [...visited],
        activeEdge: parentId !== null ? { from: parentId, to: nodeId } : null,
        queueFrontier: [],
        algoStepIndex: stepIdx,
        phase: "visit",
        statusTitle: `Kunjungi simpul ${nodeId} (${node.roles.join(", ")})`,
        statusText: `Simpul ${nodeId} dicatat ke hasil. Urutan sementara: [${visited.join(", ")}].`,
        outcome: "progress",
      });
    }

    function walk(nodeId, parentId) {
      if (nodeId === null) return;
      const node = tree.nodeMap[nodeId];
      if (order === "preorder") {
        visitNode(nodeId, parentId);
        if (node.leftId !== null) walk(node.leftId, nodeId);
        if (node.rightId !== null) walk(node.rightId, nodeId);
      } else if (order === "inorder") {
        if (node.leftId !== null) walk(node.leftId, nodeId);
        visitNode(nodeId, parentId);
        if (node.rightId !== null) walk(node.rightId, nodeId);
      } else {
        if (node.leftId !== null) walk(node.leftId, nodeId);
        if (node.rightId !== null) walk(node.rightId, nodeId);
        visitNode(nodeId, parentId);
      }
    }

    walk(tree.rootId, null);
  }

  rawSteps.push({
    activeNodeId: null,
    visitedIds: [...visited],
    outputOrder: [...visited],
    activeEdge: null,
    queueFrontier: [],
    algoStepIndex: 3,
    phase: "done",
    statusTitle: `Traversal ${order.toUpperCase()} selesai`,
    statusText: `Seluruh ${visited.length} simpul selesai dikunjungi dengan urutan: ${visited.join(" -> ")}.`,
    outcome: "success",
  });

  const totalSteps = rawSteps.length;
  return rawSteps.map((step, idx) => ({
    stepNumber: idx + 1,
    totalSteps,
    ...step,
  }));
}
