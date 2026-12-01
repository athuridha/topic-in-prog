import { StructurePageLayout } from "@/components/StructurePageLayout";
import { StackSimulator } from "@/components/simulators/StackSimulator";

export const metadata = {
  title: "03 Stack - Simulasi",
  description:
    "Simulasi interaktif Stack LIFO: operasi Push, Pop, Peek pada posisi TOP, contoh fitur Undo, dan penanganan Stack Underflow.",
};

export default function StackSimulationPage() {
  return (
    <StructurePageLayout structureId="stack">
      <StackSimulator />
    </StructurePageLayout>
  );
}
