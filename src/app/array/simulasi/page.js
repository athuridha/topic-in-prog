import { StructurePageLayout } from "@/components/StructurePageLayout";
import { ArraySimulator } from "@/components/simulators/ArraySimulator";

export const metadata = {
  title: "01 Array - Simulasi",
  description:
    "Simulasi interaktif Array: sisip elemen, baca indeks acak (random access), hapus elemen, dan input data kustom langkah demi langkah.",
};

export default function ArraySimulationPage() {
  return (
    <StructurePageLayout structureId="array">
      <ArraySimulator />
    </StructurePageLayout>
  );
}
