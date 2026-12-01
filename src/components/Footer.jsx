export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-[var(--ink)]">
            Visualisasi Struktur Data (Pertemuan 9 &amp; 10)
          </p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Media belajar interaktif Bahasa Indonesia mengenai Array, Linked List, Stack, Queue,
            Tree, dan Graph.
          </p>
        </div>

        <nav aria-label="Navigasi bawah" className="flex flex-wrap items-center gap-4 text-sm">
          <a
            href="#pengantar"
            className="inline-flex min-h-[44px] items-center font-medium text-[var(--ink-muted)] hover:text-[var(--cobalt)]"
          >
            Pengantar
          </a>
          <a
            href="#materi"
            className="inline-flex min-h-[44px] items-center font-medium text-[var(--ink-muted)] hover:text-[var(--cobalt)]"
          >
            Enam Struktur
          </a>
          <a
            href="#simulasi"
            className="inline-flex min-h-[44px] items-center font-medium text-[var(--ink-muted)] hover:text-[var(--cobalt)]"
          >
            Simulasi Linked List
          </a>
          <a
            href="https://github.com/athuridha/topic-in-prog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center font-semibold text-[var(--cobalt)] hover:underline"
          >
            Repositori GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
