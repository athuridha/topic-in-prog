import { StructurePageLayout } from "@/components/StructurePageLayout";
import { GraphSimulator } from "@/components/simulators/GraphSimulator";

export const metadata = {
  title: "06 Graph - Simulasi",
  description:
    "Simulasi interaktif Graph undirected & unweighted: tambah vertex dan edge kustom serta jalankan traversal DFS (Stack) dan BFS (Queue).",
};

export default function GraphSimulationPage() {
  return (
    <StructurePageLayout structureId="graph">
      <GraphSimulator />
    </StructurePageLayout>
  );
}
