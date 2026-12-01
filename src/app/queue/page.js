import { StructureExplanationPage } from "@/components/StructureExplanationPage";

export const metadata = {
  title: "04 Queue - Penjelasan",
  description:
    "Penjelasan Queue (prinsip FIFO, ujung FRONT dan REAR, analogi sistem antrean bank, dan jumlah tahap) sebelum simulasi.",
};

export default function QueueExplanationPage() {
  return <StructureExplanationPage structureId="queue" />;
}
