import { StructureExplanationPage } from "@/components/StructureExplanationPage";

export const metadata = {
  title: "03 Stack - Penjelasan",
  description:
    "Penjelasan Stack (prinsip LIFO, penunjuk TOP, analogi tumpukan piring, penerapan Undo, dan jumlah tahap) sebelum simulasi.",
};

export default function StackExplanationPage() {
  return <StructureExplanationPage structureId="stack" />;
}
