"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CloseIcon, LayersIcon, MenuIcon, StructureIcon } from "@/components/Icons";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [materiOpen, setMateriOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const materiRef = useRef(null);
  const hoverTimer = useRef(null);

  const isHome = pathname === "/";
  const isMateri = ENAM_STRUKTUR.some((item) => isMateriRoute(pathname, item));
  const isCompare = pathname === "/perbandingan";
  const isUjian = pathname === "/ujian";

  useEffect(() => {
    setMenuOpen(false);
    setMateriOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !materiOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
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
  }, [menuOpen, materiOpen]);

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
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled || menuOpen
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
                    <Link
                      href="/perbandingan"
                      className="mt-2 flex min-h-[44px] items-center justify-between rounded-xl bg-[var(--surface-muted)] px-3.5 text-sm font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
                    >
                      <span>Bingung memilih? Bandingkan keenamnya</span>
                      <ArrowRight />
                    </Link>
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
            className="hidden min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 text-sm font-bold text-[var(--accent-ink)] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <span>Mulai Belajar</span>
            <ArrowRight />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="navigasi-seluler"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] lg:hidden"
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="navigasi-seluler"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--line)] bg-[var(--surface)] px-4 pb-5 pt-3 lg:hidden"
          >
            <nav aria-label="Navigasi seluler" className="mx-auto max-w-6xl">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Beranda", href: "/", active: isHome },
                  { label: "Komparasi", href: "/perbandingan", active: isCompare },
                  { label: "Ujian", href: "/ujian", active: isUjian },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={`inline-flex min-h-[48px] items-center justify-center rounded-xl text-sm font-bold ${
                      item.active
                        ? "bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                        : "bg-[var(--surface-muted)] text-[var(--ink)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <p className="font-mono-code mt-5 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                Materi
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {ENAM_STRUKTUR.map((item) => {
                  const active = isMateriRoute(pathname, item);
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[48px] items-center gap-3 rounded-xl px-3 ${
                          active
                            ? "bg-[var(--cobalt)] text-[var(--cobalt-ink)]"
                            : "text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                        }`}
                      >
                        <StructureIcon id={item.id} size={17} />
                        <span className="font-mono-code text-xs font-bold opacity-80">{item.number}</span>
                        <span className="text-base font-semibold">{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/array"
                className="mt-5 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-ink)] sm:hidden"
              >
                <span>Mulai Belajar</span>
                <ArrowRight />
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
