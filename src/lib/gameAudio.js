// Lightweight Web Audio API sound effects for the exam game (zero external files).

let audioCtx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = "triangle", gainPeak = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playGameSfx(eventName, muted) {
  if (muted) return;
  if (eventName === "hit") {
    playTone(523.25, 0.11, "triangle", 0.09, 0);
    playTone(659.25, 0.14, "triangle", 0.09, 0.07);
  } else if (eventName === "combo") {
    playTone(587.33, 0.1, "triangle", 0.09, 0);
    playTone(783.99, 0.11, "triangle", 0.09, 0.07);
    playTone(1046.5, 0.18, "triangle", 0.1, 0.14);
  } else if (eventName === "miss") {
    playTone(220, 0.16, "sawtooth", 0.06, 0);
    playTone(174.6, 0.22, "sawtooth", 0.05, 0.09);
  } else if (eventName === "powerup") {
    playTone(440, 0.08, "sine", 0.07, 0);
    playTone(880, 0.14, "sine", 0.07, 0.06);
  } else if (eventName === "victory") {
    playTone(523.25, 0.12, "triangle", 0.09, 0);
    playTone(659.25, 0.12, "triangle", 0.09, 0.1);
    playTone(783.99, 0.12, "triangle", 0.09, 0.2);
    playTone(1046.5, 0.28, "triangle", 0.11, 0.3);
  }
}
