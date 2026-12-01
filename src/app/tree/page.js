import { StructurePageLayout } from "@/components/StructurePageLayout";
import { TreeSimulator } from "@/components/simulators/TreeSimulator";

export const metadata = {
  title: "05 Tree",
  description:
    "Penjelasan Binary Tree, BST, AVL, inspektor peran simpul, dan simulasi traversal Preorder, Inorder, Postorder, serta Level-order (BFS).",
};

export default function TreePage() {
  return (
    <StructurePageLayout structureId="tree">
      <TreeSimulator />
    </StructurePageLayout>
  );
}
