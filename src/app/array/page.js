import { StructurePageLayout } from "@/components/StructurePageLayout";
import { ArraySimulator } from "@/components/simulators/ArraySimulator";

export const metadata = {
  title: "01 Array",
  description:
    "Penjelasan Array (indeks 0, ukuran tetap, random access) dan simulasi interaktif sisip, baca indeks, serta hapus elemen langkah demi langkah.",
};

export default function ArrayPage() {
  return (
    <StructurePageLayout structureId="array">
      <ArraySimulator />
    </StructurePageLayout>
  );
}
