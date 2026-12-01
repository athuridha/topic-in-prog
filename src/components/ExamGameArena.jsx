"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckIcon, PlayIcon, ResetIcon } from "@/components/Icons";
import { GAME_MODES, TOPIC_FILTERS } from "@/data/examGameConfig";
import {
  GAME_STATES,
  advanceQuestion,
  createInitialGameState,
  getActiveBoss,
  getExamSummary,
  startGame,
  submitAnswer,
  tickTimer,
  useFiftyFiftyHint,
  useFreezeTime,
} from "@/lib/examGameEngine";
import { playGameSfx } from "@/lib/gameAudio";

const HIGH_SCORE_KEY = "arena-ujian-struktur-data-highscore";

function BattleStageVisual({ state, boss, reduceMotion }) {
  const isHit = state.phase === GAME_STATES.FEEDBACK && state.lastResult?.isCorrect;
  const isMiss = state.phase === GAME_STATES.FEEDBACK && !state.lastResult?.isCorrect;
  const bossPct = Math.max(0, Math.min(100, state.bossHp));

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        {/* Player Hearts */}
        <div className="flex items-center gap-2">
          <span className="font-mono-code text-xs font-bold uppercase text-[var(--cobalt)]">
            Nyawa
          </span>
          <div className="flex items-center gap-1" aria-label={`Sisa nyawa ${state.lives} dari ${state.maxLives}`}>
            {Array.from({ length: state.maxLives }, (_, i) => {
              const alive = i < state.lives;
              return (
                <svg
                  key={i}
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill={alive ? "var(--accent)" : "none"}
                  stroke={alive ? "var(--accent)" : "var(--border-strong)"}
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 21s-7-4.5-9.2-8.4C1 9.5 2.7 5.5 6.5 5.5c2.2 0 3.7 1.2 4.5 2.5.8-1.3 2.3-2.5 4.5-2.5 3.8 0 5.5 4 3.7 7.1C19 16.5 12 21 12 21z" />
                </svg>
              );
            })}
          </div>
        </div>

        {/* Boss HP Bar */}
        <div className="flex min-w-[200px] flex-1 max-w-sm flex-col gap-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono-code font-bold text-[var(--ink)]">{boss.name}</span>
            <span className="font-mono-code font-bold text-[var(--accent)]">HP {bossPct}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface)]">
            <motion.div
              className="h-full rounded-full bg-[var(--accent)]"
              animate={{ width: `${bossPct}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>
      </div>

      {/* Arena Characters SVG */}
      <div className="relative flex items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-6 py-4">
        {/* Hero Avatar */}
        <motion.div
          animate={
            isMiss && !reduceMotion
              ? { x: [0, -10, 8, -6, 0] }
              : isHit && !reduceMotion
                ? { x: [0, 14, 0] }
                : { x: 0 }
          }
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center"
        >
          <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
            <circle cx="34" cy="34" r="30" fill="var(--cobalt-soft)" stroke="var(--cobalt)" strokeWidth="2.5" />
            <polygon points="34,14 48,22 45,42 34,52 23,42 20,22" fill="var(--cobalt)" />
            <circle cx="34" cy="31" r="6" fill="var(--cobalt-ink)" />
          </svg>
          <span className="font-mono-code mt-1 text-[11px] font-bold text-[var(--cobalt)]">
            Penjelajah
          </span>
        </motion.div>

        {/* Center Beam / Hit Popup */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {isHit ? (
              <motion.div
                key={`hit-${state.currentIndex}`}
                initial={{ opacity: 0, scale: 0.7, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-0.5"
              >
                <p className="font-mono-code text-base font-extrabold text-[var(--success-ink)] sm:text-lg">
                  +{state.lastResult.gainedPoints} SKOR · -{state.lastResult.damageDealt} HP BOSS
                </p>
                {state.lastResult.comboTitle ? (
                  <span className="font-mono-code inline-block rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--accent-ink)]">
                    {state.lastResult.comboTitle}
                  </span>
                ) : null}
              </motion.div>
            ) : isMiss ? (
              <motion.div
                key={`miss-${state.currentIndex}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="font-mono-code text-sm font-extrabold text-[var(--danger-ink)] sm:text-base">
                  {state.lastResult.timedOut ? "WAKTU HABIS! -1 NYAWA" : "TERKENA SERANGAN! -1 NYAWA"}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`vs-${state.currentIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <span className="font-mono-code rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-bold text-[var(--ink-muted)]">
                  SOAL {state.currentIndex + 1} / {state.questions.length} · {boss.topic}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Boss Guardian Crystal */}
        <motion.div
          animate={
            isHit && !reduceMotion
              ? { x: [0, 12, -10, 6, 0], scale: [1, 0.9, 1] }
              : !reduceMotion
                ? { y: [0, -4, 0] }
                : { y: 0 }
          }
          transition={
            isHit
              ? { duration: 0.35 }
              : { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }
          className="flex flex-col items-center"
        >
          <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
            <polygon
              points="34,6 58,24 50,56 18,56 10,24"
              fill={isHit ? "var(--danger-bg)" : "var(--accent-soft)"}
              stroke={isHit ? "var(--danger-ink)" : "var(--accent)"}
              strokeWidth="2.5"
            />
            <polygon points="34,16 48,30 34,48 20,30" fill="var(--accent)" />
            <circle cx="28" cy="29" r="2.8" fill="var(--accent-ink)" />
            <circle cx="40" cy="29" r="2.8" fill="var(--accent-ink)" />
          </svg>
          <span className="font-mono-code mt-1 text-[11px] font-bold text-[var(--accent)]">
            Boss
          </span>
        </motion.div>
      </div>
    </div>
  );
}

export function ExamGameArena() {
  const reduceMotion = useReducedMotion();
  const [muted, setMuted] = useState(false);
  const [selectedMode, setSelectedMode] = useState("adventure");
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [game, setGame] = useState(() => createInitialGameState());

  // Load saved high score once on mount
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(HIGH_SCORE_KEY) || "0");
      if (saved > 0) {
        setGame((prev) => ({ ...prev, highScore: Math.max(prev.highScore, saved) }));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist high score whenever beaten
  useEffect(() => {
    if (game.highScore <= 0) return;
    try {
      localStorage.setItem(HIGH_SCORE_KEY, String(game.highScore));
    } catch {
      // ignore storage errors
    }
  }, [game.highScore]);

  // Countdown tick loop (delta-independent 1s intervals)
  useEffect(() => {
    if (game.phase !== GAME_STATES.PLAYING || game.timerFrozen) return undefined;
    const timer = window.setInterval(() => {
      setGame((prev) => {
        const next = tickTimer(prev, 1);
        if (next.phase === GAME_STATES.FEEDBACK && prev.phase === GAME_STATES.PLAYING) {
          playGameSfx("miss", muted);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [game.phase, game.timerFrozen, muted]);

  const handleStart = () => {
    playGameSfx("powerup", muted);
    setGame((prev) => startGame(prev, { modeId: selectedMode, topicFilter: selectedTopic }));
  };

  const handlePickOption = (idx) => {
    if (game.phase !== GAME_STATES.PLAYING) return;
    if (game.eliminatedOptions.includes(idx)) return;
    const next = submitAnswer(game, idx);
    if (next.lastResult?.isCorrect) {
      playGameSfx(next.streak >= 2 ? "combo" : "hit", muted);
    } else {
      playGameSfx("miss", muted);
    }
    setGame(next);
  };

  const handleNext = () => {
    const next = advanceQuestion(game);
    if (next.phase === GAME_STATES.VICTORY) {
      playGameSfx("victory", muted);
    }
    setGame(next);
  };

  const handleHint = () => {
    if (game.hintUsed || game.phase !== GAME_STATES.PLAYING) return;
    playGameSfx("powerup", muted);
    setGame((prev) => useFiftyFiftyHint(prev));
  };

  const handleFreeze = () => {
    if (game.freezeUsed || game.phase !== GAME_STATES.PLAYING) return;
    playGameSfx("powerup", muted);
    setGame((prev) => useFreezeTime(prev));
  };

  // Keyboard accessibility (1-4 to pick, Enter to continue, H for 50:50)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (game.phase === GAME_STATES.PLAYING) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          handlePickOption(Number(e.key) - 1);
        } else if (e.key.toLowerCase() === "h") {
          handleHint();
        }
      } else if (game.phase === GAME_STATES.FEEDBACK && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // TITLE SCREEN
  if (game.phase === GAME_STATES.TITLE) {
    return (
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Arena Struktur Data · Mode Game Ujian
            </p>
            <h2 className="font-display mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
              Kalahkan Boss Memori dengan Menjawab Soal Struktur Data
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
              Setiap jawaban benar menyerang HP Boss dan membangun Combo Skor. Gunakan power-up
              50:50 atau Bekukan Waktu saat menghadapi soal sulit.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-code rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-3.5 py-2 text-xs font-bold text-[var(--cobalt)]">
              Rekor Tertinggi: {game.highScore}
            </span>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-pressed={muted}
              className="font-mono-code min-h-[40px] rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-3.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--cobalt)]"
            >
              Suara: {muted ? "Mati" : "Aktif"}
            </button>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {Object.values(GAME_MODES).map((mode) => {
            const active = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedMode(mode.id)}
                className={`rounded-2xl border-2 p-5 text-left transition-colors ${
                  active
                    ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)]/60"
                    : "border-[var(--line)] bg-[var(--surface-muted)]/50 hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold text-[var(--ink)]">
                    {mode.name}
                  </span>
                  <span className="font-mono-code rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent)]">
                    {mode.questionCount} soal · {mode.secondsPerQuestion} dtk
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[var(--ink-muted)]">{mode.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Topic Filter */}
        <div className="mt-6">
          <p className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--cobalt)]">
            Pilih Topik Ujian
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TOPIC_FILTERS.map((t) => {
              const active = selectedTopic === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTopic(t.id)}
                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--cobalt)]"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
          <p className="font-mono-code text-xs text-[var(--ink-muted)]">
            Pintasan Keyboard: Tombol 1-4 pilih jawaban · H untuk Hint 50:50 · Enter untuk lanjut
          </p>
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[var(--accent)] px-8 text-sm font-bold text-[var(--accent-ink)] shadow-sm hover:opacity-90 sm:text-base"
          >
            <PlayIcon size={15} />
            <span>Mulai Ujian Game</span>
          </button>
        </div>
      </section>
    );
  }

  // VICTORY / GAME OVER SCREEN
  if (game.phase === GAME_STATES.VICTORY || game.phase === GAME_STATES.GAME_OVER) {
    const summary = getExamSummary(game);
    const won = game.phase === GAME_STATES.VICTORY;

    return (
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
          <div>
            <p
              className={`font-mono-code text-xs font-bold uppercase tracking-wider ${
                won ? "text-[var(--success-ink)]" : "text-[var(--danger-ink)]"
              }`}
            >
              {won ? "Boss Dikalahkan · Ujian Selesai!" : "Nyawa Habis · Game Over"}
            </p>
            <h2 className="font-display mt-1 text-3xl font-extrabold text-[var(--ink)] sm:text-4xl">
              Peringkat {summary.grade.rank}: {summary.grade.label}
            </h2>
            <p className="font-mono-code mt-2 text-xs font-semibold text-[var(--ink-muted)]">
              Peserta:{" "}
              <a
                href="https://athuridha.space/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--cobalt)] hover:underline"
              >
                Amara Thuridha
              </a>{" "}
              · NIM 20260804032 · Universitas Esa Unggul
            </p>
          </div>

          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[var(--cobalt)] bg-[var(--cobalt-soft)]">
            <span className="font-display text-4xl font-extrabold text-[var(--cobalt)]">
              {summary.grade.rank}
            </span>
          </div>
        </div>

        {/* Stat Cards */}
        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Nilai Akurasi", val: `${summary.accuracy} / 100` },
            { label: "Jawaban Benar", val: `${summary.correct} / ${summary.total}` },
            { label: "Skor Akhir", val: String(summary.score) },
            { label: "Combo Tertinggi", val: `${summary.bestStreak}x` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-4"
            >
              <dt className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {stat.label}
              </dt>
              <dd className="font-display mt-1 text-2xl font-extrabold text-[var(--ink)]">
                {stat.val}
              </dd>
            </div>
          ))}
        </dl>

        {/* Review Wrong Questions */}
        {summary.wrongItems.length > 0 ? (
          <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/60 p-5">
            <h3 className="font-display text-lg font-bold text-[var(--ink)]">
              Pembahasan Soal yang Perlu Diperbaiki ({summary.wrongItems.length})
            </h3>
            <ul className="mt-3 space-y-3">
              {summary.wrongItems.map((item, idx) => (
                <li
                  key={`${item.question.id}-${idx}`}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4 text-sm"
                >
                  <p className="font-mono-code text-xs font-bold text-[var(--accent)]">
                    {item.question.topic}
                  </p>
                  <p className="mt-1 font-bold text-[var(--ink)]">{item.question.prompt}</p>
                  <p className="mt-1.5 text-xs font-semibold text-[var(--success-ink)]">
                    Jawaban benar: {item.question.options[item.question.correctIndex]}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.question.explanation}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-[var(--success-ink)] bg-[var(--success-bg)] p-4 text-sm font-bold text-[var(--success-ink)]">
            <CheckIcon size={18} />
            <span>Sempurna! Semua soal berhasil dijawab tanpa kesalahan.</span>
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-ink)] hover:opacity-90"
          >
            <ResetIcon size={14} />
            <span>Main Lagi</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setGame((prev) =>
                createInitialGameState({
                  modeId: selectedMode,
                  topicFilter: selectedTopic,
                  highScore: prev.highScore,
                })
              )
            }
            className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 text-sm font-bold text-[var(--ink)] hover:border-[var(--cobalt)]"
          >
            Ganti Mode / Topik
          </button>
          <Link
            href="/perbandingan"
            className="inline-flex min-h-[48px] items-center rounded-full border-2 border-[var(--cobalt)] bg-[var(--surface)] px-6 text-sm font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]"
          >
            Review di Komparasi
          </Link>
        </div>
      </section>
    );
  }

  // PLAYING & FEEDBACK SCREEN
  const activeMode = GAME_MODES[game.modeId] || GAME_MODES.adventure;
  const currentQ = game.questions[game.currentIndex];
  const boss = getActiveBoss(game);
  const timePct = Math.round((game.timeLeft / activeMode.secondsPerQuestion) * 100);

  return (
    <section className="space-y-5 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-7">
      {/* HUD Top Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-code rounded-full bg-[var(--cobalt-soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--cobalt)]">
            Skor: {game.score}
          </span>
          <span className="font-mono-code rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)]">
            Streak: {game.streak}x
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={game.hintUsed || game.phase !== GAME_STATES.PLAYING}
            onClick={handleHint}
            className="font-mono-code min-h-[40px] rounded-full border border-[var(--cobalt)] bg-[var(--surface)] px-3.5 text-xs font-bold text-[var(--cobalt)] hover:bg-[var(--cobalt-soft)] disabled:opacity-40"
          >
            50:50 Hint {game.hintUsed ? "(Terpakai)" : "(1x)"}
          </button>
          <button
            type="button"
            disabled={game.freezeUsed || game.phase !== GAME_STATES.PLAYING}
            onClick={handleFreeze}
            className="font-mono-code min-h-[40px] rounded-full border border-[var(--accent)] bg-[var(--surface)] px-3.5 text-xs font-bold text-[var(--accent)] hover:bg-[var(--accent-soft)] disabled:opacity-40"
          >
            Bekukan Waktu {game.freezeUsed ? "(Terpakai)" : "(1x)"}
          </button>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-pressed={muted}
            className="font-mono-code min-h-[40px] rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-3 text-xs font-semibold text-[var(--ink-muted)]"
          >
            {muted ? "Suara Mati" : "Suara Aktif"}
          </button>
        </div>
      </div>

      {/* Countdown Bar */}
      <div>
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="font-mono-code font-semibold text-[var(--ink-muted)]">
            {game.timerFrozen ? "Waktu Dibekukan!" : "Sisa Waktu"}
          </span>
          <span
            className={`font-mono-code font-bold ${
              game.timeLeft <= 5 && !game.timerFrozen
                ? "text-[var(--danger-ink)]"
                : "text-[var(--ink)]"
            }`}
          >
            {Math.ceil(game.timeLeft)} detik
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
          <div
            className={`h-full transition-all duration-300 ${
              game.timerFrozen
                ? "bg-[var(--cobalt)]"
                : game.timeLeft <= 5
                  ? "bg-[var(--danger-ink)]"
                  : "bg-[var(--accent)]"
            }`}
            style={{ width: `${timePct}%` }}
          />
        </div>
      </div>

      {/* Battle Visual */}
      <BattleStageVisual state={game} boss={boss} reduceMotion={reduceMotion} />

      {/* Question Card */}
      {currentQ ? (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]/50 p-5">
          {currentQ.visual ? (
            <div className="font-mono-code mb-3 overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-xs font-bold text-[var(--cobalt)] sm:text-sm">
              {currentQ.visual}
            </div>
          ) : null}

          <h3 className="font-display text-lg font-bold leading-snug text-[var(--ink)] sm:text-xl">
            {currentQ.prompt}
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {currentQ.options.map((opt, idx) => {
              const eliminated = game.eliminatedOptions.includes(idx);
              const inFeedback = game.phase === GAME_STATES.FEEDBACK;
              const isCorrect = idx === currentQ.correctIndex;
              const isChosen = inFeedback && game.lastResult?.chosenIndex === idx;

              let btnStyle =
                "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--cobalt)] hover:bg-[var(--cobalt-soft)]/40";
              if (eliminated) {
                btnStyle = "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink-muted)] line-through opacity-35";
              } else if (inFeedback && isCorrect) {
                btnStyle = "border-[var(--success-ink)] bg-[var(--success-bg)] text-[var(--success-ink)]";
              } else if (inFeedback && isChosen && !isCorrect) {
                btnStyle = "border-[var(--danger-ink)] bg-[var(--danger-bg)] text-[var(--danger-ink)]";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={eliminated || inFeedback}
                  onClick={() => handlePickOption(idx)}
                  className={`flex min-h-[56px] items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors ${btnStyle}`}
                >
                  <span className="font-mono-code mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--surface-muted)] text-xs font-bold text-[var(--cobalt)]">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Feedback Banner */}
      {game.phase === GAME_STATES.FEEDBACK && game.lastResult ? (
        <div
          aria-live="polite"
          className={`flex flex-col items-start justify-between gap-4 rounded-2xl border-2 p-4 sm:flex-row sm:items-center ${
            game.lastResult.isCorrect
              ? "border-[var(--success-ink)] bg-[var(--success-bg)] text-[var(--success-ink)]"
              : "border-[var(--danger-ink)] bg-[var(--danger-bg)] text-[var(--danger-ink)]"
          }`}
        >
          <div>
            <p className="font-display text-base font-bold">
              {game.lastResult.isCorrect
                ? "Tepat! Serangan mengenai Boss."
                : game.lastResult.timedOut
                  ? "Waktu Habis!"
                  : "Kurang Tepat!"}
            </p>
            <p className="mt-1 text-sm text-[var(--ink)]">{game.lastResult.explanation}</p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-[46px] shrink-0 items-center rounded-full bg-[var(--cobalt)] px-6 text-sm font-bold text-[var(--cobalt-ink)] hover:opacity-90"
          >
            {game.lives <= 0
              ? "Lihat Hasil"
              : game.currentIndex + 1 >= game.questions.length
                ? "Selesaikan Ujian"
                : "Soal Berikutnya ->"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
