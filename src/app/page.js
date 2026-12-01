import Link from "next/link";
import { HeroSection } from "@/components/HeroSection";

const LEARNING_FLOW = [
  {
    step: "01",
    title: "Pelajari Materi & 3D",
    desc: "Pahami konsep dasar, alasan WHY tiap struktur diciptakan, animasi otomatis, serta simulasi 3D kehidupan sehari-hari.",
    cta: "Buka Pusat Materi",
    href: "/materi",
  },
  {
    step: "02",
    title: "Komparasi Operasi",
    desc: "Bandingkan tahap Add, Insert, Delete, dan Search antar struktur data melalui simulasi adu kecepatan dan tabel lengkap.",
    cta: "Buka Komparasi",
    href: "/perbandingan",
  },
  {
    step: "03",
    title: "Ujian Mode Game",
    desc: "Uji pemahaman seluruh materi lewat pertarungan Boss Memori dengan sistem combo, nyawa, hint 50:50, dan pembahasan.",
    cta: "Mulai Ujian Game",
    href: "/ujian",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section
        aria-labelledby="judul-alur-belajar"
        className="bg-[var(--bg)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Alur Belajar Ringkas
            </p>
            <h2
              id="judul-alur-belajar"
              className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              Tiga Langkah Menguasai Struktur Data
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {LEARNING_FLOW.map((card) => (
              <article
                key={card.step}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm"
              >
                <div>
                  <span className="font-mono-code inline-flex rounded-md bg-[var(--cobalt-soft)] px-2.5 py-1 text-xs font-bold text-[var(--cobalt)]">
                    Langkah {card.step}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-bold text-[var(--ink)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={card.href}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-muted)] px-5 text-xs font-bold text-[var(--cobalt)] transition-colors hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] sm:text-sm"
                  >
                    {card.cta} -&gt;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
