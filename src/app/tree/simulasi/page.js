import { StructurePageLayout } from "@/components/StructurePageLayout";
import { TreeSimulator } from "@/components/simulators/TreeSimulator";

export const metadata = {
  title: "05 Tree - Simulasi",
  description:
    "Simulasi interaktif Binary Tree & BST: klik simpul untuk melihat peran, tambah node, serta traversal Preorder, Inorder, Postorder, dan Level-order.",
};

export default function TreeSimulationPage() {
  return (
    <StructurePageLayout structureId="tree">
      <TreeSimulator />
    </StructurePageLayout>
  );
}
