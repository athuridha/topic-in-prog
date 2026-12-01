import { FundamentalsSection } from "@/components/FundamentalsSection";
import { StructuresOverview } from "@/components/StructuresOverview";

export const metadata = {
  title: "Pengantar & Daftar Materi",
  description:
    "Penjelasan dasar struktur data (Linear vs Non-Linear, glosarium istilah) dan ringkasan lengkap Array, Linked List, Stack, Queue, Tree, serta Graph.",
};

export default function MateriHubPage() {
  return (
    <>
      <FundamentalsSection />
      <StructuresOverview />
    </>
  );
}
