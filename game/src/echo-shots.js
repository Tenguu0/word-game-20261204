// echo-shots.js — deterministic demo states for screenshots.
// ?shot=start shows the how-to-play screen, ?shot=play a round in
// progress with a linked word and its feedback, ?shot=snap the same
// round after a wrong word snapped the chain, and ?shot=end the end
// of a round. Every shot uses chain 1 so the pictures are stable
// from run to run. Normal play ignores this file entirely.
import { CHAINS } from "./echo-chains.js";
import { newGame } from "./chain-engine.js";

export function shotState(shot) {
  if (!shot) return null;
  const game = newGame(CHAINS[0]);
  if (shot === "start") {
    return { game, screen: "start", feedback: null, typed: "" };
  }
  if (shot === "play" || shot === "snap") {
    // Three links already solved: APPLE → EAGLE → EEL. The next
    // clue is LION's, and the required letter is L (EEL ends in L).
    game.linkIndex = 3;
    game.streak = 3;
    game.bestStreak = 3;
    game.score = 60;
    game.secondsLeft = 16;
    if (shot === "play") {
      game.streak = 4;
      game.bestStreak = 4;
      game.score = 100;
      return {
        game,
        screen: "play",
        typed: "LION",
        feedback: { ok: true, points: 40, message: "ECHO! LION links L → N" },
      };
    }
    game.streak = 0;
    game.snaps = 1;
    return {
      game,
      screen: "play",
      typed: "LEOPARD",
      feedback: { ok: false, points: 0, snapped: true, message: "SNAP! Not LEOPARD — the answer was LION." },
    };
  }
  if (shot === "end") {
    game.linkIndex = 12;
    game.streak = 5;
    game.bestStreak = 5;
    game.score = 410;
    game.snaps = 1;
    game.startedAt = Date.now() - 161000;
    game.finishedAt = Date.now();
    return { game, screen: "end", feedback: null, typed: "" };
  }
  return null;
}
