import { StructurePageLayout } from "@/components/StructurePageLayout";
import { QueueSimulator } from "@/components/simulators/QueueSimulator";

export const metadata = {
  title: "04 Queue - Simulasi",
  description:
    "Simulasi interaktif Queue FIFO: operasi Enqueue di REAR, Dequeue di FRONT, Peek, dan simulasi antrean bank.",
};

export default function QueueSimulationPage() {
  return (
    <StructurePageLayout structureId="queue">
      <QueueSimulator />
    </StructurePageLayout>
  );
}
