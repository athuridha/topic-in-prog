import Link from "next/link";
import { ComparisonPicker } from "@/components/ComparisonPicker";
import { ComparisonSection } from "@/components/ComparisonSection";

export const metadata = {
  title: "Perbandingan Struktur Data",
  description:
    "Bandingkan Array, Linked List, Stack, Queue, Tree, dan Graph secara langsung: mana yang lebih cepat, berapa tahapnya, dan mengapa.",
};

export default function PerbandinganPage() {
  return (
    <div className="bg-[var(--bg)] pb-16 pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Analisis Perbandingan
          </p>
          <h1 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Perbandingan Keenam Struktur Data
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            Pilih dua struktur data untuk melihat jumlah tahap tiap operasi beserta penjelasan
            mengapa salah satunya lebih cepat.
          </p>
        </div>

        <div className="mt-8">
          <ComparisonPicker />
        </div>
      </div>

      <div className="mt-10 border-t border-[var(--line)] pt-10">
        <ComparisonSection variant="full" />
      </div>

      <div className="mx-auto mt-4 flex max-w-6xl justify-center px-4 sm:px-6 lg:px-8">
        <Link
          href="/array"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-ink)] hover:opacity-90"
        >
          Lanjut Uji ke Simulasi Array
        </Link>
      </div>
    </div>
  );
}
