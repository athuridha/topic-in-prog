import { ExamGameArena } from "@/components/ExamGameArena";

export const metadata = {
  title: "Ujian Game Struktur Data",
  description:
    "Ujian interaktif bergaya RPG Arena untuk menguji pemahaman Array, Linked List, Stack, Queue, Tree, Graph, WHY, serta komparasi Add, Insert, Delete, dan Search.",
};

export default function UjianPage() {
  return (
    <div className="bg-[var(--bg)] pb-16 pt-8 sm:pt-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Mode Game · Evaluasi Interaktif
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Ujian Struktur Data
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            Uji pemahaman konsep, alasan WHY, serta perbandingan Add, Insert, Delete, dan Search
            lewat pertarungan Boss bergaya game lengkap dengan combo, nyawa, dan pembahasan langsung.
          </p>
        </div>

        <ExamGameArena />
      </div>
    </div>
  );
}
