"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertIcon,
  CheckIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  ResetIcon,
  StepNextIcon,
  StepPrevIcon,
} from "@/components/Icons";

export function SimulatorShell({
  title,
  headerExtra = null,
  customDataPanel = null,
  infoItems = [],
  tabs,
  activeTab,
  onTabChange,
  tabPanelId,
  controls,
  validationError,
  stage,
  algorithmSteps = [],
  playback,
  onReset,
  resetLabel = "Reset",
  idleTitle = "Siap Dijalankan",
  idleText = "Pilih operasi lalu klik tombol aksi untuk melihat animasi berjalan otomatis.",
  footerNote = null,
}) {
  const uid = useId().replace(/:/g, "");
  const [customOpen, setCustomOpen] = useState(false);

  const {
    steps,
    stepIndex,
    isAutoPlaying,
    autoRunMode,
    hasActiveRun,
    currentStep,
    nextStep,
    prevStep,
    toggleAutoPlay,
    toggleAutoRunMode,
  } = playback;

  const handleTabKeyDown = (event, idx) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIdx =
      event.key === "ArrowRight"
        ? (idx + 1) % tabs.length
        : (idx - 1 + tabs.length) % tabs.length;
    onTabChange(tabs[nextIdx].id);
  };

  const statusTone = (() => {
    if (!currentStep) return "neutral";
    if (currentStep.outcome === "success") return "success";
    if (currentStep.outcome === "not-found" || currentStep.outcome === "error") {
      return "danger";
    }
    return "progress";
  })();

  const statusBannerStyle =
    statusTone === "success"
      ? "border-[var(--success-ink)] bg-[var(--success-bg)] text-[var(--success-ink)]"
      : statusTone === "danger"
        ? "border-[var(--danger-ink)] bg-[var(--danger-bg)] text-[var(--danger-ink)]"
        : statusTone === "progress"
          ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--ink)]"
          : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)]";

  const activeAlgoIdx =
    hasActiveRun && typeof currentStep?.algoStepIndex === "number"
      ? currentStep.algoStepIndex
      : -1;

  const progressPct = hasActiveRun
    ? Math.round(((stepIndex + 1) / steps.length) * 100)
    : 0;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6">
        {/* Compact Top Bar: Panel Info Pills + Data Kustom Toggle + Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
          {infoItems.length > 0 ? (
            <dl
              aria-label={`Panel Info ${title}`}
              className="flex flex-wrap items-center gap-2"
            >
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-baseline gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-1.5"
                >
                  <dt className="font-mono-code text-[11px] font-medium text-[var(--ink-muted)]">
                    {item.label}:
                  </dt>
                  <dd className="font-mono-code text-xs font-bold text-[var(--ink)] sm:text-sm">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <span className="font-mono-code text-xs font-semibold text-[var(--cobalt)]">
              Simulasi {title}
            </span>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {customDataPanel ? (
              <button
                type="button"
                aria-expanded={customOpen}
                onClick={() => setCustomOpen((prev) => !prev)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  customOpen
                    ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--cobalt)]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                }`}
              >
                <PlusIcon size={14} />
                <span>{customOpen ? "Tutup Data Kustom" : "Data Kustom"}</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] hover:text-[var(--cobalt)]"
            >
              <ResetIcon size={14} />
              <span>{resetLabel}</span>
            </button>
          </div>
        </div>

        {/* Collapsible Custom Data Panel */}
        <AnimatePresence>
          {customDataPanel && customOpen ? (
            <motion.div
              key="custom-data-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-b border-[var(--line)]"
            >
              <div className="py-4">{customDataPanel}</div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Optional Header Extra (e.g. Linked List 3-type selector) */}
        {headerExtra ? (
          <div className="border-b border-[var(--line)] py-4">{headerExtra}</div>
        ) : null}

        {/* Operation Tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={`Pilih operasi ${title}`}
            className="flex flex-wrap gap-1.5"
          >
            {tabs.map((tab, idx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${uid}-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={tabPanelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onTabChange(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selected
                      ? "text-[var(--cobalt-ink)]"
                      : "border border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId={`activeTab-${uid}`}
                      className="absolute inset-0 rounded-lg bg-[var(--cobalt)]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.icon || null}
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Single-Row Operation Controls */}
        <div
          id={tabPanelId}
          role="tabpanel"
          aria-labelledby={`tab-${uid}-${activeTab}`}
          className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-3.5 sm:p-4"
        >
          {controls}
        </div>

        <AnimatePresence mode="wait">
          {validationError ? (
            <motion.div
              key="validation-error"
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-3 flex items-center gap-2.5 rounded-lg border border-[var(--danger-ink)] bg-[var(--danger-bg)] px-4 py-2.5 text-sm font-medium text-[var(--danger-ink)]"
            >
              <AlertIcon size={17} className="shrink-0" />
              <span>{validationError}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Visualization Stage */}
        <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5">
          {stage}
        </div>

        {/* Playback Bar + Mode Switch (Otomatis / Manual) */}
        <div className="mt-4 space-y-2.5">
          {hasActiveRun ? (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
              <motion.div
                className="h-full bg-[var(--cobalt)]"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={prevStep}
                disabled={!hasActiveRun || stepIndex === 0}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--cobalt)] disabled:opacity-45 sm:text-sm"
              >
                <StepPrevIcon size={14} />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={nextStep}
                disabled={!hasActiveRun || stepIndex >= steps.length - 1}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[var(--cobalt)] px-4 py-2 text-xs font-semibold text-[var(--cobalt-ink)] transition-colors hover:opacity-90 disabled:opacity-45 sm:text-sm"
              >
                <span>Langkah berikutnya</span>
                <StepNextIcon size={14} />
              </button>

              <button
                type="button"
                onClick={toggleAutoPlay}
                disabled={!hasActiveRun}
                aria-pressed={isAutoPlaying}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[var(--cobalt)] bg-[var(--cobalt-soft)] px-4 py-2 text-xs font-semibold text-[var(--cobalt)] transition-colors hover:opacity-90 disabled:opacity-45 sm:text-sm"
              >
                {isAutoPlaying ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
                <span>
                  {isAutoPlaying
                    ? "Jeda"
                    : stepIndex >= steps.length - 1 && hasActiveRun
                      ? "Putar ulang"
                      : "Putar otomatis"}
                </span>
              </button>
            </div>

            {/* Mode Otomatis vs Manual Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={autoRunMode}
              onClick={toggleAutoRunMode}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <span className="text-[var(--ink-muted)]">Mode Eksekusi:</span>
              <span className="text-[var(--cobalt)]">
                {autoRunMode ? "Otomatis (1 Klik)" : "Manual (Per Langkah)"}
              </span>
            </button>
          </div>
        </div>

        {/* Status Narration + Panel Langkah Algoritma */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={
                  currentStep
                    ? `${currentStep.stepNumber}-${currentStep.statusTitle}`
                    : "idle"
                }
                initial={{ opacity: 0.7, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                role="status"
                aria-live="polite"
                className={`h-full rounded-xl border-2 p-4 ${statusBannerStyle}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display flex items-center gap-2 text-base font-bold sm:text-lg">
                    {statusTone === "success" ? <CheckIcon size={17} /> : null}
                    {statusTone === "danger" ? <AlertIcon size={17} /> : null}
                    <span>{currentStep ? currentStep.statusTitle : idleTitle}</span>
                  </p>
                  {currentStep ? (
                    <span className="font-mono-code text-xs font-semibold">
                      Tahap {currentStep.stepNumber}/{currentStep.totalSteps}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm leading-relaxed">
                  {currentStep ? currentStep.statusText : idleText}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            aria-label={`Panel Langkah Algoritma ${title}`}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-3.5 lg:col-span-5"
          >
            <h4 className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[var(--cobalt)]">
              Panel Langkah Algoritma
            </h4>
            {algorithmSteps.length > 0 ? (
              <ol className="mt-2 space-y-1.5">
                {algorithmSteps.map((stepText, idx) => {
                  const isActive = activeAlgoIdx === idx;
                  return (
                    <motion.li
                      key={`${activeTab}-${idx}`}
                      animate={{ x: isActive ? 3 : 0 }}
                      className={`flex items-start gap-2 rounded-lg border px-2.5 py-1.5 text-xs leading-snug transition-colors ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]"
                          : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]"
                      }`}
                    >
                      <span
                        className={`font-mono-code shrink-0 font-bold ${
                          isActive ? "text-[var(--accent)]" : "text-[var(--cobalt)]"
                        }`}
                      >
                        {idx + 1}.
                      </span>
                      <span>{stepText}</span>
                    </motion.li>
                  );
                })}
              </ol>
            ) : null}
          </div>
        </div>
      </div>

      {/* Contextual Example Note Below Simulation */}
      {footerNote ? (
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
          {footerNote}
        </div>
      ) : null}
    </div>
  );
}
