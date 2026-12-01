import { StructureExplanationPage } from "@/components/StructureExplanationPage";

export const metadata = {
  title: "06 Graph - Penjelasan",
  description:
    "Penjelasan Graph (Vertex, Edge, Directed/Undirected, Weighted/Unweighted, DFS & BFS) sebelum masuk ke simulasi interaktif.",
};

export default function GraphExplanationPage() {
  return <StructureExplanationPage structureId="graph" />;
}
