"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CloseIcon, LayersIcon, StructureIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ENAM_STRUKTUR } from "@/data/structures";

const isMateriRoute = (pathname, item) =>
  pathname === item.href || pathname === item.simHref;

function ChevronDown({ open }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
    </svg>
  );
}

function CompareIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19V9M10 19V5M16 19v-7M22 19v-4" />
    </svg>
  );
}

function ExamIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 4h12v5a6 6 0 0 1-12 0V4z" />
      <path d="M12 15v5M8 20h8" />
    </svg>
  );
}

function NavPill({ active, pillId }) {
  if (!active) return null;
  return (
    <motion.span
      layoutId={`headerNav-${pillId}`}
      className="absolute inset-0 rounded-full bg-[var(--cobalt)]"
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
    />
  );
}

export function Header() {
  const pathname = usePathname();
  const pillId = useId().replace(/:/g, "");
  const mobilePillId = useId().replace(/:/g, "");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [materiOpen, setMateriOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const materiRef = useRef(null);
  const hoverTimer = useRef(null);

  const isHome = pathname === "/";
  const isMateri =
    pathname === "/materi" || ENAM_STRUKTUR.some((item) => isMateriRoute(pathname, item));
  const isCompare = pathname === "/perbandingan";
  const isUjian = pathname === "/ujian";

  useEffect(() => {
    setSheetOpen(false);
    setMateriOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!sheetOpen && !materiOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setSheetOpen(false);
        setMateriOpen(false);
      }
    };
    const onPointer = (event) => {
      if (materiRef.current && !materiRef.current.contains(event.target)) {
        setMateriOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [sheetOpen, materiOpen]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const openWithHover = () => {
    window.clearTimeout(hoverTimer.current);
    setMateriOpen(true);
  };
  const closeWithHover = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMateriOpen(false), 160);
  };

  const linkBase =
    "relative inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors";
  const linkTone = (active) =>
    active ? "text-[var(--cobalt-ink)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]";

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200 ${
          scrolled
            ? "border-b border-[var(--line)] bg-[var(--bg)]/85 shadow-[0_6px_24px_-18px_rgba(0,0,0,0.28)] backdrop-blur-md"
            : "border-b border-transparent bg-[var(--bg)]"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-[var(--ink)] no-underline"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--cobalt)] text-[var(--cobalt-ink)] shadow-sm transition-transform group-hover:-rotate-6">
              <LayersIcon size={18} />
            </span>
            <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
              Struktur Data
            </span>
          </Link>

          {/* Desktop Capsule Navbar */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-sm lg:flex"
          >
            <Link href="/" aria-current={isHome ? "page" : undefined} className={`${linkBase} ${linkTone(isHome)}`}>
              <NavPill active={isHome} pillId={pillId} />
              <span className="relative z-10">Beranda</span>
            </Link>

            <div
              ref={materiRef}
              className="relative"
              onMouseEnter={openWithHover}
              onMouseLeave={closeWithHover}
            >
              <button
                type="button"
                aria-expanded={materiOpen}
                aria-controls="menu-materi"
                onClick={() => setMateriOpen((prev) => !prev)}
                className={`${linkBase} ${linkTone(isMateri)}`}
              >
                <NavPill active={isMateri} pillId={pillId} />
                <span className="relative z-10">Materi</span>
                <span className="relative z-10">
                  <ChevronDown open={materiOpen} />
                </span>
              </button>

              <AnimatePresence>
                {materiOpen ? (
                  <motion.div
                    id="menu-materi"
                    initial={{ opacity: 0, y: -6, x: "-50%" }}
                    animate={{ opacity: 1, y: 0, x: "-50%" }}
                    exit={{ opacity: 0, y: -6, x: "-50%" }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full z-50 w-[560px] pt-3"
                  >
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)]">
                      <ul className="grid grid-cols-2 gap-1">
                        {ENAM_STRUKTUR.map((item) => {
                          const active = isMateriRoute(pathname, item);
                          return (
                            <li key={item.id}>
                              <Link
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={`group flex min-h-[44px] items-start gap-3 rounded-xl p-2.5 transition-colors ${
                                  active ? "bg-[var(--cobalt-soft)]" : "hover:bg-[var(--surface-muted)]"
                                }`}
                              >
                                <span
                                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                    active
                                      ? "bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                                      : "bg-[var(--surface-muted)] text-[var(--cobalt)] group-hover:bg-[var(--cobalt)] group-hover:text-[var(--cobalt-ink)]"
                                  }`}
                                >
                                  <StructureIcon id={item.id} size={17} />
                                </span>
                                <span className="min-w-0">
                                  <span className="flex items-baseline gap-1.5">
                                    <span className="font-mono-code text-[10px] font-bold text-[var(--accent)]">
                                      {item.number}
                                    </span>
                                    <span className="text-sm font-bold text-[var(--ink)]">{item.name}</span>
                                  </span>
                                  <span className="mt-0.5 block truncate text-xs text-[var(--ink-muted)]">
                                    {item.shortRule}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        <Link
                          href="/materi"
                          className="flex min-h-[44px] items-center justify-between rounded-xl bg-[var(--cobalt-soft)] px-3.5 text-xs font-bold text-[var(--cobalt)] hover:opacity-90"
                        >
                          <span>Pengantar &amp; Semua Materi</span>
                          <ArrowRight />
                        </Link>
                        <Link
                          href="/perbandingan"
                          className="flex min-h-[44px] items-center justify-between rounded-xl bg-[var(--surface-muted)] px-3.5 text-xs font-bold text-[var(--ink)] hover:bg-[var(--cobalt-soft)] hover:text-[var(--cobalt)]"
                        >
                          <span>Komparasi Keenamnya</span>
                          <ArrowRight />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Link
              href="/perbandingan"
              aria-current={isCompare ? "page" : undefined}
              className={`${linkBase} ${linkTone(isCompare)}`}
            >
              <NavPill active={isCompare} pillId={pillId} />
              <span className="relative z-10">Komparasi</span>
            </Link>

            <Link
              href="/ujian"
              aria-current={isUjian ? "page" : undefined}
              className={`${linkBase} ${linkTone(isUjian)}`}
            >
              <NavPill active={isUjian} pillId={pillId} />
              <span className="relative z-10">Ujian</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/array"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-sm font-bold text-[var(--accent-ink)] transition-opacity hover:opacity-90 lg:inline-flex"
            >
              <span>Mulai Belajar</span>
              <ArrowRight />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Up Bottom Sheet for Materi */}
      <AnimatePresence>
        {sheetOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSheetOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              id="navigasi-seluler"
              role="dialog"
              aria-modal="true"
              aria-label="Pilih materi struktur data"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="absolute inset-x-3 bottom-22 max-h-[72dvh] overflow-y-auto rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-2xl"
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--line)]" aria-hidden="true" />
              <div className="mb-3 flex items-center justify-between px-1">
                <div>
                  <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    Pilih Materi
                  </p>
                  <p className="font-display text-base font-bold text-[var(--ink)]">
                    Enam Struktur Data
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Tutup daftar materi"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)]"
                >
                  <CloseIcon size={16} />
                </button>
              </div>

              <Link
                href="/materi"
                className="mb-3 flex min-h-[46px] items-center justify-between rounded-2xl border border-[var(--cobalt)]/40 bg-[var(--cobalt-soft)]/70 px-4 text-xs font-bold text-[var(--cobalt)]"
              >
                <span>Pengantar Dasar &amp; Ringkasan Semua Materi</span>
                <ArrowRight />
              </Link>

              <ul className="grid grid-cols-2 gap-2">
                {ENAM_STRUKTUR.map((item) => {
                  const active = isMateriRoute(pathname, item);
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[64px] items-center gap-2.5 rounded-2xl border p-3 transition-colors ${
                          active
                            ? "border-[var(--cobalt)] bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                            : "border-[var(--line)] bg-[var(--surface-muted)]/70 text-[var(--ink)] active:bg-[var(--cobalt-soft)]"
                        }`}
                      >
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-[var(--cobalt-ink)]/15 text-[var(--cobalt-ink)]"
                              : "bg-[var(--surface)] text-[var(--cobalt)]"
                          }`}
                        >
                          <StructureIcon id={item.id} size={17} />
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`font-mono-code block text-[10px] font-bold ${
                              active ? "opacity-80" : "text-[var(--accent)]"
                            }`}
                          >
                            {item.number}
                          </span>
                          <span className="block truncate text-sm font-bold">{item.name}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Mobile Floating Capsule Bottom Dock */}
      <nav
        aria-label="Navigasi seluler"
        className="fixed bottom-3.5 left-1/2 z-50 w-[min(94vw,420px)] -translate-x-1/2 lg:hidden"
      >
        <div className="grid grid-cols-4 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)]/95 p-1.5 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] backdrop-blur-lg">
          <Link
            href="/"
            aria-current={isHome ? "page" : undefined}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-bold transition-colors ${
              isHome && !sheetOpen ? "text-[var(--cobalt-ink)]" : "text-[var(--ink-muted)]"
            }`}
          >
            {isHome && !sheetOpen ? (
              <motion.span
                layoutId={`mobileDock-${mobilePillId}`}
                className="absolute inset-0 rounded-full bg-[var(--cobalt)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">
              <HomeIcon />
            </span>
            <span className="relative z-10 leading-none">Beranda</span>
          </Link>

          <button
            type="button"
            onClick={() => setSheetOpen((prev) => !prev)}
            aria-expanded={sheetOpen}
            aria-controls="navigasi-seluler"
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-bold transition-colors ${
              isMateri || sheetOpen ? "text-[var(--cobalt-ink)]" : "text-[var(--ink-muted)]"
            }`}
          >
            {isMateri || sheetOpen ? (
              <motion.span
                layoutId={`mobileDock-${mobilePillId}`}
                className="absolute inset-0 rounded-full bg-[var(--cobalt)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">
              <LayersIcon size={17} />
            </span>
            <span className="relative z-10 leading-none">Materi</span>
          </button>

          <Link
            href="/perbandingan"
            aria-current={isCompare ? "page" : undefined}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-bold transition-colors ${
              isCompare && !sheetOpen ? "text-[var(--cobalt-ink)]" : "text-[var(--ink-muted)]"
            }`}
          >
            {isCompare && !sheetOpen ? (
              <motion.span
                layoutId={`mobileDock-${mobilePillId}`}
                className="absolute inset-0 rounded-full bg-[var(--cobalt)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">
              <CompareIcon />
            </span>
            <span className="relative z-10 leading-none">Komparasi</span>
          </Link>

          <Link
            href="/ujian"
            aria-current={isUjian ? "page" : undefined}
            className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-bold transition-colors ${
              isUjian && !sheetOpen ? "text-[var(--cobalt-ink)]" : "text-[var(--ink-muted)]"
            }`}
          >
            {isUjian && !sheetOpen ? (
              <motion.span
                layoutId={`mobileDock-${mobilePillId}`}
                className="absolute inset-0 rounded-full bg-[var(--cobalt)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="relative z-10">
              <ExamIcon />
            </span>
            <span className="relative z-10 leading-none">Ujian</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
