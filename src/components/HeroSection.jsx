import { ENAM_STRUKTUR, INTRO_MATERI } from "@/data/structures";

export function HeroSection() {
  return (
    <section
      id="pengantar"
      aria-labelledby="judul-utama"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)] sm:text-sm">
            {INTRO_MATERI.kicker}
          </p>

          <h1
            id="judul-utama"
            className="font-display mt-3 text-[clamp(2.25rem,4.8vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[var(--ink)]"
          >
            {INTRO_MATERI.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {INTRO_MATERI.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={INTRO_MATERI.primaryCta.href}
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-6 py-3 text-sm font-semibold text-[var(--cobalt-ink)] transition-colors hover:opacity-90 sm:text-base"
            >
              {INTRO_MATERI.primaryCta.label}
            </a>
            <a
              href={INTRO_MATERI.secondaryCta.href}
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] sm:text-base"
            >
              {INTRO_MATERI.secondaryCta.label}
            </a>
          </div>
        </div>

        <aside
          aria-label="Peta ringkas enam struktur data"
          className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5"
        >
          <div className="flex items-baseline justify-between border-b border-[var(--line)] pb-3">
            <h2 className="font-display text-lg font-bold text-[var(--ink)]">
              Peta Ringkas Enam Struktur
            </h2>
            <span className="font-mono-code text-xs text-[var(--ink-muted)]">
              Pertemuan 9
            </span>
          </div>

          <ol className="mt-2 divide-y divide-[var(--line)]">
            {ENAM_STRUKTUR.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.anchorId}`}
                  className="group flex min-h-[44px] items-baseline justify-between gap-3 py-2.5 text-left transition-colors hover:text-[var(--cobalt)]"
                >
                  <span className="flex items-baseline gap-2.5">
                    <span className="font-mono-code text-xs font-semibold text-[var(--accent)]">
                      {item.number}
                    </span>
                    <span className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                      {item.name}
                    </span>
                  </span>
                  <span className="text-right text-xs text-[var(--ink-muted)]">
                    {item.shortRule}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
