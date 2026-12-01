import test from "node:test";
import assert from "node:assert/strict";
import {
  GAME_STATES,
  advanceQuestion,
  createInitialGameState,
  getExamSummary,
  startGame,
  submitAnswer,
  tickTimer,
  useFiftyFiftyHint,
  useFreezeTime,
} from "../src/lib/examGameEngine.js";

const fixedRng = () => 0.25;

test("examGameEngine transitions TITLE -> PLAYING -> FEEDBACK -> VICTORY", () => {
  let state = createInitialGameState({ modeId: "adventure", topicFilter: "linear" });
  assert.equal(state.phase, GAME_STATES.TITLE);

  state = startGame(state, { modeId: "adventure", topicFilter: "linear", rng: fixedRng });
  assert.equal(state.phase, GAME_STATES.PLAYING);
  assert.ok(state.questions.length > 0);

  while (state.phase === GAME_STATES.PLAYING) {
    const q = state.questions[state.currentIndex];
    state = submitAnswer(state, q.correctIndex);
    assert.equal(state.phase, GAME_STATES.FEEDBACK);
    assert.equal(state.lastResult.isCorrect, true);
    state = advanceQuestion(state);
  }

  assert.equal(state.phase, GAME_STATES.VICTORY);
  const summary = getExamSummary(state);
  assert.equal(summary.accuracy, 100);
  assert.equal(summary.grade.rank, "S");
  assert.ok(summary.score > 0);
});

test("wrong answers decrement lives until GAME_OVER", () => {
  let state = startGame(createInitialGameState({ modeId: "adventure" }), { rng: fixedRng });
  for (let i = 0; i < 3; i += 1) {
    const q = state.questions[state.currentIndex];
    const wrongIdx = (q.correctIndex + 1) % q.options.length;
    state = submitAnswer(state, wrongIdx);
    assert.equal(state.lastResult.isCorrect, false);
    state = advanceQuestion(state);
  }
  assert.equal(state.phase, GAME_STATES.GAME_OVER);
  assert.equal(state.lives, 0);
});

test("50:50 hint eliminates two wrong options and freeze pauses countdown", () => {
  let state = startGame(createInitialGameState({ modeId: "bossRush" }), { rng: fixedRng });
  const q = state.questions[state.currentIndex];

  state = useFiftyFiftyHint(state, fixedRng);
  assert.equal(state.hintUsed, true);
  assert.equal(state.eliminatedOptions.length, 2);
  assert.equal(state.eliminatedOptions.includes(q.correctIndex), false);

  const beforeFreezeTime = state.timeLeft;
  state = useFreezeTime(state);
  state = tickTimer(state, 5);
  assert.equal(state.timeLeft, beforeFreezeTime);
});
