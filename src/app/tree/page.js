import { StructureExplanationPage } from "@/components/StructureExplanationPage";

export const metadata = {
  title: "05 Tree - Penjelasan",
  description:
    "Penjelasan Tree (Root, Parent, Child, Sibling, Leaf, Height, Subtree, BST, AVL) sebelum masuk ke simulasi interaktif.",
};

export default function TreeExplanationPage() {
  return <StructureExplanationPage structureId="tree" />;
}
