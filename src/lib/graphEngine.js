export const DEFAULT_GRAPH_VERTICES = [
  { id: "A", x: 64, y: 58 },
  { id: "B", x: 186, y: 36 },
  { id: "C", x: 146, y: 152 },
  { id: "D", x: 294, y: 56 },
  { id: "E", x: 266, y: 162 },
  { id: "F", x: 378, y: 112 },
];

export const EXTRA_VERTEX_SLOTS = [
  { x: 422, y: 38 },
  { x: 416, y: 176 },
];

export const DEFAULT_GRAPH_EDGES = [
  { id: "A-B", from: "A", to: "B" },
  { id: "A-C", from: "A", to: "C" },
  { id: "B-C", from: "B", to: "C" },
  { id: "B-D", from: "B", to: "D" },
  { id: "C-E", from: "C", to: "E" },
  { id: "D-E", from: "D", to: "E" },
  { id: "D-F", from: "D", to: "F" },
  { id: "E-F", from: "E", to: "F" },
];

export const GRAPH_ALGO_STEPS = {
  dfs: [
    "Dorong vertex awal ke struktur bantu Stack dan siapkan daftar kunjungan.",
    "Ambil (Pop) vertex paling atas (TOP) dari Stack; jika belum dikunjungi, tandai dikunjungi.",
    "Masukkan seluruh tetangga yang belum dikunjungi ke atas Stack.",
    "Ulangi hingga Stack kosong.",
  ],
  bfs: [
    "Masukkan vertex awal ke struktur bantu Queue dan tandai sudah ditemukan.",
    "Keluarkan (Dequeue) vertex di posisi terdepan (FRONT) dan catat kunjungannya.",
    "Masukkan tetangga yang belum ditemukan ke belakang Queue (REAR).",
    "Ulangi hingga Queue kosong.",
  ],
};

function getNeighbors(edges, vertexId) {
  const neighbors = [];
  for (const edge of edges) {
    if (edge.from === vertexId) {
      neighbors.push({ neighbor: edge.to, edgeId: edge.id });
    } else if (edge.to === vertexId) {
      neighbors.push({ neighbor: edge.from, edgeId: edge.id });
    }
  }
  return neighbors.sort((a, b) => a.neighbor.localeCompare(b.neighbor));
}

export function buildGraphTraversalSteps(vertices, edges, algorithm, startId = "A") {
  if (!vertices || vertices.length === 0) {
    return [
      {
        stepNumber: 1,
        totalSteps: 1,
        activeVertex: null,
        visitedVertices: [],
        activeEdgeId: null,
        visitedEdgeIds: [],
        frontier: [],
        frontierLabel: algorithm === "bfs" ? "Queue" : "Stack",
        visitOrder: [],
        algoStepIndex: 0,
        phase: "empty",
        statusTitle: "Graph kosong",
        statusText: "Tambahkan vertex terlebih dahulu sebelum memulai traversal.",
        outcome: "error",
      },
    ];
  }

  const validStart = vertices.some((v) => v.id === startId) ? startId : vertices[0].id;
  const isBfs = algorithm === "bfs";
  const frontierLabel = isBfs ? "Queue (Antrean)" : "Stack (Tumpukan)";
  const rawSteps = [];

  if (isBfs) {
    const visited = new Set([validStart]);
    const queue = [validStart];
    const order = [];
    const visitedEdges = [];

    rawSteps.push({
      activeVertex: validStart,
      visitedVertices: [],
      activeEdgeId: null,
      visitedEdgeIds: [],
      frontier: [...queue],
      frontierLabel,
      visitOrder: [],
      algoStepIndex: 0,
      phase: "start",
      statusTitle: `Mulai BFS dari vertex ${validStart}`,
      statusText: `Masukkan vertex awal ${validStart} ke dalam Queue. BFS mengunjungi tetangga lapis demi lapis.`,
      outcome: "progress",
    });

    while (queue.length > 0) {
      const current = queue.shift();
      order.push(current);

      rawSteps.push({
        activeVertex: current,
        visitedVertices: [...order],
        activeEdgeId: null,
        visitedEdgeIds: [...visitedEdges],
        frontier: [...queue],
        frontierLabel,
        visitOrder: [...order],
        algoStepIndex: 1,
        phase: "visit",
        statusTitle: `Kunjungi vertex ${current}`,
        statusText: `Keluarkan ${current} dari FRONT Queue dan catat urutan: [${order.join(", ")}].`,
        outcome: "progress",
      });

      const neighbors = getNeighbors(edges, current);
      const newlyQueued = [];
      for (const item of neighbors) {
        if (!visited.has(item.neighbor)) {
          visited.add(item.neighbor);
          queue.push(item.neighbor);
          visitedEdges.push(item.edgeId);
          newlyQueued.push(item.neighbor);
        }
      }

      if (newlyQueued.length > 0) {
        rawSteps.push({
          activeVertex: current,
          visitedVertices: [...order],
          activeEdgeId: visitedEdges[visitedEdges.length - 1],
          visitedEdgeIds: [...visitedEdges],
          frontier: [...queue],
          frontierLabel,
          visitOrder: [...order],
          algoStepIndex: 2,
          phase: "discover",
          statusTitle: `Masukkan tetangga ${current} ke Queue`,
          statusText: `Tetangga [${newlyQueued.join(", ")}] masuk ke bagian REAR Queue.`,
          outcome: "progress",
        });
      }
    }

    rawSteps.push({
      activeVertex: null,
      visitedVertices: [...order],
      activeEdgeId: null,
      visitedEdgeIds: [...visitedEdges],
      frontier: [],
      frontierLabel,
      visitOrder: [...order],
      algoStepIndex: 3,
      phase: "done",
      statusTitle: "Traversal BFS selesai",
      statusText: `Queue kosong. Seluruh vertex terjangkau dikunjungi dengan urutan: ${order.join(" -> ")}.`,
      outcome: "success",
    });
  } else {
    const visited = new Set();
    const stack = [{ id: validStart, viaEdge: null }];
    const order = [];
    const visitedEdges = [];

    rawSteps.push({
      activeVertex: validStart,
      visitedVertices: [],
      activeEdgeId: null,
      visitedEdgeIds: [],
      frontier: [validStart],
      frontierLabel,
      visitOrder: [],
      algoStepIndex: 0,
      phase: "start",
      statusTitle: `Mulai DFS dari vertex ${validStart}`,
      statusText: `Dorong vertex awal ${validStart} ke dalam Stack. DFS menelusuri satu cabang sedalam mungkin sebelum mundur.`,
      outcome: "progress",
    });

    while (stack.length > 0) {
      const topItem = stack.pop();
      const current = topItem.id;

      if (visited.has(current)) {
        continue;
      }

      visited.add(current);
      order.push(current);
      if (topItem.viaEdge) {
        visitedEdges.push(topItem.viaEdge);
      }

      const neighbors = getNeighbors(edges, current);
      const unvisited = neighbors.filter((item) => !visited.has(item.neighbor));
      for (let i = unvisited.length - 1; i >= 0; i -= 1) {
        stack.push({ id: unvisited[i].neighbor, viaEdge: unvisited[i].edgeId });
      }

      rawSteps.push({
        activeVertex: current,
        visitedVertices: [...order],
        activeEdgeId: topItem.viaEdge,
        visitedEdgeIds: [...visitedEdges],
        frontier: stack.map((entry) => entry.id),
        frontierLabel,
        visitOrder: [...order],
        algoStepIndex: unvisited.length > 0 ? 2 : 1,
        phase: "visit",
        statusTitle: `Kunjungi vertex ${current}`,
        statusText:
          unvisited.length > 0
            ? `Pop ${current} dari TOP Stack, tandai dikunjungi, lalu dorong tetangga [${unvisited.map((u) => u.neighbor).join(", ")}] ke atas Stack.`
            : `Pop ${current} dari TOP Stack. Tidak ada tetangga baru, lanjut mundur lewat elemen berikutnya di Stack.`,
        outcome: "progress",
      });
    }

    rawSteps.push({
      activeVertex: null,
      visitedVertices: [...order],
      activeEdgeId: null,
      visitedEdgeIds: [...visitedEdges],
      frontier: [],
      frontierLabel,
      visitOrder: [...order],
      algoStepIndex: 3,
      phase: "done",
      statusTitle: "Traversal DFS selesai",
      statusText: `Stack kosong. Seluruh vertex terjangkau dikunjungi dengan urutan: ${order.join(" -> ")}.`,
      outcome: "success",
    });
  }

  const totalSteps = rawSteps.length;
  return rawSteps.map((step, idx) => ({
    stepNumber: idx + 1,
    totalSteps,
    ...step,
  }));
}
