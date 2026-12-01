import { ENAM_STRUKTUR } from "@/data/structures";
import {
  ArrayDiagram,
  GraphDiagram,
  LinkedListConceptDiagram,
  QueueDiagram,
  StackDiagram,
  TreeDiagram,
} from "@/components/StructureDiagrams";

export function StructuresSection() {
  const [arrayItem, linkedListItem, stackItem, queueItem, treeItem, graphItem] =
    ENAM_STRUKTUR;

  return (
    <section
      id="materi"
      aria-labelledby="judul-enam-struktur"
      className="bg-[var(--bg)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
            Materi Pertemuan 9
          </p>
          <h2
            id="judul-enam-struktur"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
          >
            Penjelasan Enam Struktur Data
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Berikut enam jenis struktur data beserta aturan penyimpanan, operasi dasar,
            istilah utama, dan contoh penerapannya.
          </p>
        </div>

        {/* 01 Array: Horizontal monograph plate */}
        <article
          id={arrayItem.anchorId}
          className="mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono-code text-sm font-semibold text-[var(--accent)]">
                {arrayItem.number}
              </span>
              <h3 className="font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
                {arrayItem.name}
              </h3>
              <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                {arrayItem.category}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {arrayItem.summary}
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--line)] pt-4 sm:grid-cols-3">
              {arrayItem.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--ink)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 lg:col-span-6">
            <ArrayDiagram />
          </div>
        </article>

        {/* 02 Linked List: Full-width emphasized monograph band */}
        <article
          id={linkedListItem.anchorId}
          className="mt-10 rounded-2xl border-2 border-[var(--cobalt)] bg-[var(--surface)] p-6 sm:p-9"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--line)] pb-4">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono-code text-sm font-semibold text-[var(--accent)]">
                {linkedListItem.number}
              </span>
              <h3 className="font-display text-3xl font-bold text-[var(--ink)]">
                {linkedListItem.name}
              </h3>
              <span className="font-mono-code text-xs font-medium text-[var(--cobalt)]">
                Singly Linked List
              </span>
            </div>
            <a
              href="#simulasi"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--cobalt)] px-4 py-2 text-sm font-semibold text-[var(--cobalt-ink)] transition-colors hover:opacity-90"
            >
              Jalankan di Simulasi Interaktif
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[var(--ink-muted)]">
                {linkedListItem.summary}
              </p>

              <div className="mt-6 space-y-3 border-t border-[var(--line)] pt-5">
                {linkedListItem.operations.map((op) => (
                  <div key={op.title} className="rounded-lg bg-[var(--bg)] p-3.5">
                    <h4 className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
                      {op.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
                      {op.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 lg:col-span-6">
              <LinkedListConceptDiagram />
            </div>
          </div>
        </article>

        {/* 03 Stack & 04 Queue: Recessed comparative split */}
        <div className="mt-12 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-6 sm:p-9">
          <div className="mb-7 border-b border-[var(--line)] pb-4">
            <p className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--cobalt)]">
              Aturan Akses Terbatas
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[var(--ink)] sm:text-3xl">
              Perbandingan Stack (LIFO) dan Queue (FIFO)
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            <article id={stackItem.anchorId} className="flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-mono-code text-sm font-semibold text-[var(--accent)]">
                    {stackItem.number}
                  </span>
                  <h4 className="font-display text-2xl font-bold text-[var(--ink)]">
                    {stackItem.name}
                  </h4>
                  <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                    {stackItem.tagline}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {stackItem.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[var(--ink)]">
                  {stackItem.operations.map((op) => (
                    <li key={op.title}>
                      <strong className="font-mono-code text-xs text-[var(--accent)]">
                        {op.title}:
                      </strong>{" "}
                      {op.detail}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-[var(--ink-muted)]">
                  Contoh: {stackItem.examples}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
                <StackDiagram />
              </div>
            </article>

            <article
              id={queueItem.anchorId}
              className="flex flex-col justify-between gap-5 border-t border-[var(--line)] pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-mono-code text-sm font-semibold text-[var(--cobalt)]">
                    {queueItem.number}
                  </span>
                  <h4 className="font-display text-2xl font-bold text-[var(--ink)]">
                    {queueItem.name}
                  </h4>
                  <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                    {queueItem.tagline}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {queueItem.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[var(--ink)]">
                  {queueItem.operations.map((op) => (
                    <li key={op.title}>
                      <strong className="font-mono-code text-xs text-[var(--cobalt)]">
                        {op.title}:
                      </strong>{" "}
                      {op.detail}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-[var(--ink-muted)]">
                  Contoh: {queueItem.examples}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
                <QueueDiagram />
              </div>
            </article>
          </div>
        </div>

        {/* 05 Tree & 06 Graph: Asymmetric diagram-first and rule-separated rows */}
        <div className="mt-12 space-y-10">
          <article
            id={treeItem.anchorId}
            className="grid grid-cols-1 items-center gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-12"
          >
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 lg:col-span-5">
              <TreeDiagram />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono-code text-sm font-semibold text-[var(--accent)]">
                  {treeItem.number}
                </span>
                <h3 className="font-display text-3xl font-bold text-[var(--ink)]">
                  {treeItem.name}
                </h3>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  {treeItem.tagline}
                </span>
              </div>

              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
                {treeItem.summary}
              </p>

              <dl className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {treeItem.terms.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5"
                  >
                    <dt className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
                      {item.term}
                    </dt>
                    <dd className="mt-0.5 text-sm text-[var(--ink)]">{item.meaning}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-sm text-[var(--ink-muted)]">
                Contoh: {treeItem.examples}
              </p>
            </div>
          </article>

          <article
            id={graphItem.anchorId}
            className="grid grid-cols-1 items-center gap-8 border-t border-[var(--line)] pt-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono-code text-sm font-semibold text-[var(--cobalt)]">
                  {graphItem.number}
                </span>
                <h3 className="font-display text-3xl font-bold text-[var(--ink)]">
                  {graphItem.name}
                </h3>
                <span className="font-mono-code text-xs text-[var(--ink-muted)]">
                  {graphItem.tagline}
                </span>
              </div>

              <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
                {graphItem.summary}
              </p>

              <dl className="mt-5 space-y-2 border-l-2 border-[var(--cobalt)] pl-4">
                {graphItem.facts.map((fact) => (
                  <div key={fact.label} className="text-sm">
                    <dt className="font-mono-code inline font-semibold text-[var(--ink)]">
                      {fact.label}:{" "}
                    </dt>
                    <dd className="inline text-[var(--ink-muted)]">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-sm text-[var(--ink-muted)]">
                Contoh: {graphItem.examples}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 lg:col-span-5">
              <GraphDiagram />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
