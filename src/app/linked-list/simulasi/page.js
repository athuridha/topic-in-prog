import { StructurePageLayout } from "@/components/StructurePageLayout";
import { LinkedListSimulator } from "@/components/simulators/LinkedListSimulator";

export const metadata = {
  title: "02 Linked List - Simulasi",
  description:
    "Simulasi interaktif Singly, Doubly, dan Circular Linked List: tambah awal/akhir/posisi, cari nilai maju/mundur, hapus nilai, dan hapus node pertama.",
};

export default function LinkedListSimulationPage() {
  return (
    <StructurePageLayout structureId="linked-list">
      <LinkedListSimulator />
    </StructurePageLayout>
  );
}
