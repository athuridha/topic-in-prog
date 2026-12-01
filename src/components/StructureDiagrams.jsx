import { useId } from "react";

export function ArrayDiagram() {
  const items = [14, 29, 8, 41, 63];
  return (
    <svg
      viewBox="0 0 360 110"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram Array berisi lima elemen berurutan dari indeks 0 sampai 4"
    >
      {items.map((val, idx) => {
        const x = 16 + idx * 66;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="22"
              width="62"
              height="48"
              rx="4"
              fill={idx === 2 ? "var(--cobalt)" : "var(--surface)"}
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text
              x={x + 31}
              y="52"
              textAnchor="middle"
              className="font-mono-code"
              fontSize="16"
              fontWeight="600"
              fill={idx === 2 ? "var(--cobalt-ink)" : "var(--ink)"}
            >
              {val}
            </text>
            <text
              x={x + 31}
              y="90"
              textAnchor="middle"
              className="font-mono-code"
              fontSize="11"
              fill="var(--ink-muted)"
            >
              [{idx}]
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function LinkedListConceptDiagram() {
  const uid = useId().replace(/:/g, "");
  const nodes = [12, 27, 35];
  return (
    <svg
      viewBox="0 0 420 116"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram Singly Linked List dengan HEAD, kotak DATA dan NEXT, hingga NULL"
    >
      <defs>
        <marker
          id={`arrowHead-${uid}`}
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 7 3.5, 0 7" fill="var(--cobalt)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="40"
        width="54"
        height="30"
        rx="5"
        fill="var(--accent)"
      />
      <text
        x="35"
        y="59"
        textAnchor="middle"
        className="font-mono-code"
        fontSize="11"
        fontWeight="600"
        fill="var(--accent-ink)"
      >
        HEAD
      </text>
      <line
        x1="62"
        y1="55"
        x2="86"
        y2="55"
        stroke="var(--cobalt)"
        strokeWidth="2"
        markerEnd={`url(#arrowHead-${uid})`}
      />

      {nodes.map((val, idx) => {
        const x = 90 + idx * 96;
        return (
          <g key={val}>
            <rect
              x={x}
              y="30"
              width="72"
              height="48"
              rx="6"
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <line
              x1={x + 42}
              y1="30"
              x2={x + 42}
              y2="78"
              stroke="var(--line)"
              strokeWidth="1.4"
            />
            <text
              x={x + 21}
              y="44"
              textAnchor="middle"
              className="font-mono-code"
              fontSize="8.5"
              fill="var(--ink-muted)"
            >
              DATA
            </text>
            <text
              x={x + 21}
              y="64"
              textAnchor="middle"
              className="font-mono-code"
              fontSize="14"
              fontWeight="600"
              fill="var(--ink)"
            >
              {val}
            </text>
            <text
              x={x + 57}
              y="44"
              textAnchor="middle"
              className="font-mono-code"
              fontSize="8.5"
              fill="var(--ink-muted)"
            >
              NEXT
            </text>
            <circle cx={x + 57} cy="60" r="4" fill="var(--cobalt)" />
            <line
              x1={x + 72}
              y1="55"
              x2={x + 92}
              y2="55"
              stroke="var(--cobalt)"
              strokeWidth="2"
              markerEnd={`url(#arrowHead-${uid})`}
            />
          </g>
        );
      })}

      <rect
        x="376"
        y="40"
        width="38"
        height="30"
        rx="4"
        fill="var(--surface-muted)"
        stroke="var(--border-strong)"
        strokeDasharray="3 3"
      />
      <text
        x="395"
        y="59"
        textAnchor="middle"
        className="font-mono-code"
        fontSize="10"
        fontWeight="600"
        fill="var(--ink-muted)"
      >
        NULL
      </text>
    </svg>
  );
}

export function StackDiagram() {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 260 170"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram Stack LIFO dengan operasi Push masuk dari atas dan Pop keluar dari atas"
    >
      <defs>
        <marker
          id={`stkIn-${uid}`}
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 7 3.5, 0 7" fill="var(--accent)" />
        </marker>
        <marker
          id={`stkOut-${uid}`}
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 7 3.5, 0 7" fill="var(--cobalt)" />
        </marker>
      </defs>
      <path
        d="M74 44 L74 152 L186 152 L186 44"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      {[
        { label: "Data A", y: 118, top: false },
        { label: "Data B", y: 86, top: false },
        { label: "Data C (Atas)", y: 54, top: true },
      ].map((item) => (
        <g key={item.label}>
          <rect
            x="84"
            y={item.y}
            width="92"
            height="26"
            rx="4"
            fill={item.top ? "var(--accent)" : "var(--surface)"}
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <text
            x="130"
            y={item.y + 17}
            textAnchor="middle"
            className="font-mono-code"
            fontSize="10.5"
            fontWeight="600"
            fill={item.top ? "var(--accent-ink)" : "var(--ink)"}
          >
            {item.label}
          </text>
        </g>
      ))}
      <path
        d="M48 16 Q88 16 104 42"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        markerEnd={`url(#stkIn-${uid})`}
      />
      <text x="12" y="20" className="font-mono-code" fontSize="11" fontWeight="600" fill="var(--accent)">
        Push
      </text>
      <path
        d="M156 46 Q176 16 212 16"
        fill="none"
        stroke="var(--cobalt)"
        strokeWidth="2"
        markerEnd={`url(#stkOut-${uid})`}
      />
      <text x="218" y="20" className="font-mono-code" fontSize="11" fontWeight="600" fill="var(--cobalt)">
        Pop
      </text>
    </svg>
  );
}

export function QueueDiagram() {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 340 130"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram Queue FIFO dengan Dequeue di depan dan Enqueue di belakang"
    >
      <defs>
        <marker
          id={`queFront-${uid}`}
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 7 3.5, 0 7" fill="var(--cobalt)" />
        </marker>
        <marker
          id={`queBack-${uid}`}
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 7 3.5, 0 7" fill="var(--accent)" />
        </marker>
      </defs>
      <line x1="76" y1="36" x2="264" y2="36" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="76" y1="88" x2="264" y2="88" stroke="var(--border-strong)" strokeWidth="1.8" />

      {[
        { label: "1st", x: 86, front: true },
        { label: "2nd", x: 144, front: false },
        { label: "3rd", x: 202, front: false },
      ].map((item) => (
        <g key={item.label}>
          <rect
            x={item.x}
            y="44"
            width="50"
            height="36"
            rx="4"
            fill={item.front ? "var(--cobalt)" : "var(--surface)"}
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />
          <text
            x={item.x + 25}
            y="66"
            textAnchor="middle"
            className="font-mono-code"
            fontSize="12"
            fontWeight="600"
            fill={item.front ? "var(--cobalt-ink)" : "var(--ink)"}
          >
            {item.label}
          </text>
        </g>
      ))}

      <line
        x1="74"
        y1="62"
        x2="34"
        y2="62"
        stroke="var(--cobalt)"
        strokeWidth="2"
        markerEnd={`url(#queFront-${uid})`}
      />
      <text x="12" y="108" className="font-mono-code" fontSize="11" fontWeight="600" fill="var(--cobalt)">
        Dequeue (Depan)
      </text>

      <line
        x1="310"
        y1="62"
        x2="270"
        y2="62"
        stroke="var(--accent)"
        strokeWidth="2"
        markerEnd={`url(#queBack-${uid})`}
      />
      <text x="210" y="108" className="font-mono-code" fontSize="11" fontWeight="600" fill="var(--accent)">
        Enqueue (Belakang)
      </text>
    </svg>
  );
}

export function TreeDiagram() {
  return (
    <svg
      viewBox="0 0 320 185"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram Tree menunjukkan Root, Parent, Child, Leaf, dan Subtree"
    >
      <rect
        x="170"
        y="62"
        width="136"
        height="112"
        rx="10"
        fill="none"
        stroke="var(--cobalt)"
        strokeWidth="1.4"
        strokeDasharray="5 4"
      />
      <text x="238" y="168" textAnchor="middle" className="font-mono-code" fontSize="10" fill="var(--cobalt)">
        Subtree
      </text>

      <g stroke="var(--border-strong)" strokeWidth="1.8">
        <line x1="150" y1="30" x2="86" y2="86" />
        <line x1="150" y1="30" x2="230" y2="86" />
        <line x1="86" y1="86" x2="48" y2="142" />
        <line x1="86" y1="86" x2="122" y2="142" />
        <line x1="230" y1="86" x2="200" y2="142" />
        <line x1="230" y1="86" x2="264" y2="142" />
      </g>

      <circle cx="150" cy="30" r="18" fill="var(--accent)" />
      <text x="150" y="34" textAnchor="middle" className="font-mono-code" fontSize="10" fontWeight="600" fill="var(--accent-ink)">
        Root
      </text>

      <circle cx="86" cy="86" r="17" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="86" y="90" textAnchor="middle" className="font-mono-code" fontSize="9.5" fontWeight="600" fill="var(--ink)">
        Parent
      </text>

      <circle cx="230" cy="86" r="17" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="230" y="90" textAnchor="middle" className="font-mono-code" fontSize="9.5" fontWeight="600" fill="var(--ink)">
        Child
      </text>

      {[48, 122, 200, 264].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="142" r="15" fill="var(--surface-muted)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x={cx} y="146" textAnchor="middle" className="font-mono-code" fontSize="9" fontWeight="600" fill="var(--ink)">
            Leaf
          </text>
        </g>
      ))}
    </svg>
  );
}

export function GraphDiagram() {
  const vertices = [
    { id: "A", x: 56, y: 40, accent: true },
    { id: "B", x: 170, y: 26, accent: false },
    { id: "C", x: 280, y: 54, accent: false },
    { id: "D", x: 96, y: 126, accent: false },
    { id: "E", x: 222, y: 128, accent: true },
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
    [3, 4],
  ];

  return (
    <svg
      viewBox="0 0 336 162"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram Graph dengan simpul Vertex A sampai E dan sisi Edge tidak hierarkis"
    >
      {edges.map(([from, to], idx) => (
        <line
          key={idx}
          x1={vertices[from].x}
          y1={vertices[from].y}
          x2={vertices[to].x}
          y2={vertices[to].y}
          stroke="var(--border-strong)"
          strokeWidth="1.8"
        />
      ))}
      <text x="122" y="18" className="font-mono-code" fontSize="10" fill="var(--cobalt)">
        Edge
      </text>
      {vertices.map((v) => (
        <g key={v.id}>
          <circle
            cx={v.x}
            cy={v.y}
            r="17"
            fill={v.accent ? "var(--cobalt)" : "var(--surface)"}
            stroke="var(--border-strong)"
            strokeWidth="1.6"
          />
          <text
            x={v.x}
            y={v.y + 4}
            textAnchor="middle"
            className="font-mono-code"
            fontSize="12"
            fontWeight="700"
            fill={v.accent ? "var(--cobalt-ink)" : "var(--ink)"}
          >
            {v.id}
          </text>
        </g>
      ))}
    </svg>
  );
}
