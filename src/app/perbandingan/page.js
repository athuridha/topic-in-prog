import Link from "next/link";
import { ComparisonSimulator } from "@/components/ComparisonSimulator";
import { ComparisonPicker } from "@/components/ComparisonPicker";
import { ComparisonSection } from "@/components/ComparisonSection";

export const metadata = {
  title: "Komparasi Struktur Data (Add, Insert, Delete, Search)",
  description:
    "Menu komparasi lengkap dan simulasi adu kecepatan Array, Linked List, Stack, Queue, Tree, serta Graph untuk operasi Add, Insert, Delete, dan Search.",
};

export default function PerbandinganPage() {
  return (
    <div className="bg-[var(--bg)] pb-16 pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Menu Komparasi · Add, Insert, Delete, Search
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Komparasi Keenam Struktur Data
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            Bandingkan performa operasi Add, Insert, Delete, dan Search antar struktur data secara
            interaktif, lengkap dengan simulasi adu tahap dan alasan WHY masing-masing struktur ada.
          </p>
        </div>

        <ComparisonSimulator />

        <ComparisonPicker />
      </div>

      <div className="mt-10 border-t border-[var(--line)] pt-10">
        <ComparisonSection variant="full" />
      </div>

      <div className="mx-auto mt-4 flex max-w-6xl justify-center px-4 sm:px-6 lg:px-8">
        <Link
          href="/array"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-ink)] hover:opacity-90"
        >
          Lanjut Pelajari dari 01 Array
        </Link>
      </div>
    </div>
  );
}
