import { StructurePageLayout } from "@/components/StructurePageLayout";
import { StackSimulator } from "@/components/simulators/StackSimulator";

export const metadata = {
  title: "03 Stack",
  description:
    "Penjelasan Stack LIFO, analogi tumpukan piring, penerapan fitur undo, serta simulasi interaktif Push, Pop, dan Peek dengan penanda TOP.",
};

export default function StackPage() {
  return (
    <StructurePageLayout structureId="stack">
      <StackSimulator />
    </StructurePageLayout>
  );
}
