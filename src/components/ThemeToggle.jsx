"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MoonIcon, SunIcon } from "@/components/Icons";

export function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    setTheme(current);
  }, []);

  const handleToggle = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("tema-monograf-struktur-data", nextTheme);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    setTheme(nextTheme);
  };

  const isDark = theme === "dark";
  const label = isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-0 text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)] active:bg-[var(--surface-muted)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
          transition={{ duration: 0.18 }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? <SunIcon size={19} /> : <MoonIcon size={19} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
