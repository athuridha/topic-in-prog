import { StructurePageLayout } from "@/components/StructurePageLayout";
import { GraphSimulator } from "@/components/simulators/GraphSimulator";

export const metadata = {
  title: "06 Graph",
  description:
    "Penjelasan Graph (vertex, edge, directed/undirected, weighted/unweighted) dan simulasi traversal DFS (Stack) serta BFS (Queue).",
};

export default function GraphPage() {
  return (
    <StructurePageLayout structureId="graph">
      <GraphSimulator />
    </StructurePageLayout>
  );
}
