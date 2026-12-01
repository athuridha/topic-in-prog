import { StructurePageLayout } from "@/components/StructurePageLayout";
import { QueueSimulator } from "@/components/simulators/QueueSimulator";

export const metadata = {
  title: "04 Queue",
  description:
    "Penjelasan Queue FIFO, penerapan sistem antrean bank, dan simulasi interaktif Enqueue, Dequeue, serta Peek dengan penanda FRONT dan REAR.",
};

export default function QueuePage() {
  return (
    <StructurePageLayout structureId="queue">
      <QueueSimulator />
    </StructurePageLayout>
  );
}
