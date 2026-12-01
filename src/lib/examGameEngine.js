// Pure state machine for Arena Struktur Data exam game.
// Separated from UI components for deterministic unit testing.

import {
  BOSS_STAGES,
  COMBO_TIERS,
  GAME_MODES,
  GRADE_BANDS,
  QUESTION_BANK,
} from "../data/examGameConfig.js";

export const GAME_STATES = {
  TITLE: "TITLE",
  PLAYING: "PLAYING",
  FEEDBACK: "FEEDBACK",
  VICTORY: "VICTORY",
  GAME_OVER: "GAME_OVER",
};

export function getComboTier(streak) {
  return COMBO_TIERS.find((tier) => streak >= tier.minStreak) || COMBO_TIERS[COMBO_TIERS.length - 1];
}

export function getGradeForAccuracy(pct) {
  return GRADE_BANDS.find((band) => pct >= band.minPct) || GRADE_BANDS[GRADE_BANDS.length - 1];
}

export function selectQuestions({ topicFilter = "all", count = 10, rng = Math.random } = {}) {
  const pool =
    topicFilter === "all"
      ? [...QUESTION_BANK]
      : QUESTION_BANK.filter((q) => q.group === topicFilter);

  const source = pool.length > 0 ? pool : [...QUESTION_BANK];

  // Deterministic Fisher-Yates shuffle using injected rng
  for (let i = source.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }

  return source.slice(0, Math.min(count, source.length));
}

export function createInitialGameState({
  modeId = "adventure",
  topicFilter = "all",
  highScore = 0,
} = {}) {
  const mode = GAME_MODES[modeId] || GAME_MODES.adventure;
  return {
    phase: GAME_STATES.TITLE,
    modeId: mode.id,
    topicFilter,
    questions: [],
    currentIndex: 0,
    lives: mode.maxLives,
    maxLives: mode.maxLives,
    bossHp: 100,
    score: 0,
    highScore,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    timeLeft: mode.secondsPerQuestion,
    timerFrozen: false,
    hintUsed: false,
    freezeUsed: false,
    eliminatedOptions: [],
    lastResult: null,
    history: [],
  };
}

export function startGame(state, { modeId, topicFilter, rng = Math.random } = {}) {
  const mode = GAME_MODES[modeId || state.modeId] || GAME_MODES.adventure;
  const activeTopic = topicFilter || state.topicFilter || "all";
  const questions = selectQuestions({
    topicFilter: activeTopic,
    count: mode.questionCount,
    rng,
  });

  return {
    ...state,
    phase: GAME_STATES.PLAYING,
    modeId: mode.id,
    topicFilter: activeTopic,
    questions,
    currentIndex: 0,
    lives: mode.maxLives,
    maxLives: mode.maxLives,
    bossHp: 100,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    timeLeft: mode.secondsPerQuestion,
    timerFrozen: false,
    hintUsed: false,
    freezeUsed: false,
    eliminatedOptions: [],
    lastResult: null,
    history: [],
  };
}

export function tickTimer(state, dtSeconds = 1) {
  if (state.phase !== GAME_STATES.PLAYING || state.timerFrozen) {
    return state;
  }
  const nextTime = Math.max(0, state.timeLeft - dtSeconds);
  if (nextTime <= 0) {
    return submitAnswer(state, -1, { timedOut: true });
  }
  return { ...state, timeLeft: nextTime };
}

export function useFiftyFiftyHint(state, rng = Math.random) {
  if (state.phase !== GAME_STATES.PLAYING || state.hintUsed) {
    return state;
  }
  const q = state.questions[state.currentIndex];
  if (!q) return state;

  const wrongIndices = q.options
    .map((_, idx) => idx)
    .filter((idx) => idx !== q.correctIndex);

  for (let i = wrongIndices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
  }

  return {
    ...state,
    hintUsed: true,
    eliminatedOptions: wrongIndices.slice(0, 2),
  };
}

export function useFreezeTime(state) {
  if (state.phase !== GAME_STATES.PLAYING || state.freezeUsed) {
    return state;
  }
  return {
    ...state,
    freezeUsed: true,
    timerFrozen: true,
  };
}

export function submitAnswer(state, optionIndex, { timedOut = false } = {}) {
  if (state.phase !== GAME_STATES.PLAYING) {
    return state;
  }

  const mode = GAME_MODES[state.modeId] || GAME_MODES.adventure;
  const q = state.questions[state.currentIndex];
  if (!q) return state;

  const isCorrect = !timedOut && optionIndex === q.correctIndex;
  const totalQ = Math.max(1, state.questions.length);

  if (isCorrect) {
    const nextStreak = state.streak + 1;
    const tier = getComboTier(nextStreak);
    const speedBonus = Math.round(state.timeLeft) * mode.timeBonusPerSec;
    const gained = Math.round(
      (mode.basePoints + speedBonus) * tier.multiplier * mode.scoreMultiplier
    );
    const nextScore = state.score + gained;
    const dmg = Math.ceil(100 / totalQ);
    const nextBossHp = Math.max(0, state.bossHp - dmg);

    return {
      ...state,
      phase: GAME_STATES.FEEDBACK,
      score: nextScore,
      highScore: Math.max(state.highScore, nextScore),
      streak: nextStreak,
      bestStreak: Math.max(state.bestStreak, nextStreak),
      correctCount: state.correctCount + 1,
      bossHp: nextBossHp,
      lastResult: {
        isCorrect: true,
        timedOut: false,
        chosenIndex: optionIndex,
        correctIndex: q.correctIndex,
        gainedPoints: gained,
        comboTitle: tier.title,
        damageDealt: dmg,
        explanation: q.explanation,
      },
      history: [
        ...state.history,
        { question: q, chosenIndex: optionIndex, isCorrect: true, timedOut: false },
      ],
    };
  }

  const nextLives = Math.max(0, state.lives - 1);
  return {
    ...state,
    phase: GAME_STATES.FEEDBACK,
    lives: nextLives,
    streak: 0,
    lastResult: {
      isCorrect: false,
      timedOut,
      chosenIndex: optionIndex,
      correctIndex: q.correctIndex,
      gainedPoints: 0,
      comboTitle: "",
      damageDealt: 0,
      explanation: q.explanation,
    },
    history: [
      ...state.history,
      { question: q, chosenIndex: optionIndex, isCorrect: false, timedOut },
    ],
  };
}

export function advanceQuestion(state) {
  if (state.phase !== GAME_STATES.FEEDBACK) {
    return state;
  }

  const mode = GAME_MODES[state.modeId] || GAME_MODES.adventure;

  if (state.lives <= 0) {
    return {
      ...state,
      phase: GAME_STATES.GAME_OVER,
    };
  }

  const nextIdx = state.currentIndex + 1;
  if (nextIdx >= state.questions.length) {
    return {
      ...state,
      bossHp: 0,
      phase: GAME_STATES.VICTORY,
    };
  }

  return {
    ...state,
    phase: GAME_STATES.PLAYING,
    currentIndex: nextIdx,
    timeLeft: mode.secondsPerQuestion,
    timerFrozen: false,
    eliminatedOptions: [],
    lastResult: null,
  };
}

export function getActiveBoss(state) {
  const q = state.questions[state.currentIndex];
  if (!q) return BOSS_STAGES[0];
  return (
    BOSS_STAGES.find((b) => b.topic.toLowerCase() === q.topic.toLowerCase()) ||
    BOSS_STAGES[state.currentIndex % BOSS_STAGES.length]
  );
}

export function getExamSummary(state) {
  const total = Math.max(1, state.questions.length);
  const accuracy = Math.round((state.correctCount / total) * 100);
  const grade = getGradeForAccuracy(accuracy);
  const wrongItems = state.history.filter((item) => !item.isCorrect);
  return {
    total,
    correct: state.correctCount,
    accuracy,
    grade,
    score: state.score,
    highScore: state.highScore,
    bestStreak: state.bestStreak,
    wrongItems,
  };
}
