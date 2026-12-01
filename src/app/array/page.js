import { StructureExplanationPage } from "@/components/StructureExplanationPage";

export const metadata = {
  title: "01 Array - Penjelasan",
  description:
    "Penjelasan lengkap Array (indeks 0, ukuran tetap, random access, jumlah tahap operasi) sebelum masuk ke simulasi interaktif.",
};

export default function ArrayExplanationPage() {
  return <StructureExplanationPage structureId="array" />;
}
