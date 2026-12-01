import { StructurePageLayout } from "@/components/StructurePageLayout";
import { LinkedListSimulator } from "@/components/simulators/LinkedListSimulator";

export const metadata = {
  title: "02 Linked List",
  description:
    "Penjelasan Singly, Doubly, dan Circular Linked List beserta simulasi interaktif tambah awal/akhir/posisi, cari nilai, hapus nilai, dan hapus node pertama.",
};

export default function LinkedListPage() {
  return (
    <StructurePageLayout structureId="linked-list">
      <LinkedListSimulator />
    </StructurePageLayout>
  );
}
