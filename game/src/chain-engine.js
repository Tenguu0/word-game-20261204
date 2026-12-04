// chain-engine.js — the rules of Echo Chain, nothing about the screen.
// State: which link we are on, the unbroken streak (the multiplier),
// the score, how many times the chain snapped, and the round clock.
// A correct word must BOTH fit the clue (exact answer) AND start with
// the required letter (which the clue's answer always does, so one
// check covers both). A wrong word or a timed-out round snaps the
// chain: streak back to zero, and play moves to the next link.
import { CHAINS, chainIsSound, requiredLetter } from "./echo-chains.js";

export const LINKS_PER_GAME = 12;
export const SECONDS_PER_LINK = 25;
export const BASE_POINTS = 10;

export function pickChain(seed) {
  const sound = CHAINS.filter(chainIsSound);
  if (sound.length === 0) throw new Error("no sound chain in echo-chains.js");
  if (seed === undefined || seed === null) {
    return sound[Math.floor(Math.random() * sound.length)];
  }
  return sound[seed % sound.length];
}

export function newGame(chain) {
  return {
    chain,
    linkIndex: 0,
    streak: 0,
    bestStreak: 0,
    score: 0,
    snaps: 0,
    solved: 0,
    secondsLeft: SECONDS_PER_LINK,
    startedAt: Date.now(),
    finishedAt: null,
  };
}

export function currentLink(game) {
  return game.chain.links[game.linkIndex];
}

export function gameIsOver(game) {
  return game.linkIndex >= game.chain.links.length;
}

// Points for a link solved at the current streak: ten per link of
// the unbroken run, so a long chain pays far more than single hits.
export function pointsFor(streak) {
  return BASE_POINTS * streak;
}

// Judge one typed word. Returns what the screen should show:
// { ok, points, snapped, message }. Never throws on bad input.
export function judgeGuess(game, typed) {
  const word = (typed || "").trim().toUpperCase();
  const link = currentLink(game);
  const need = requiredLetter(game.chain, game.linkIndex);
  if (!word) return { ok: false, points: 0, snapped: false, message: "Type a word first." };
  if (need && !word.startsWith(need)) {
    return snap(game, `That word starts with ${word[0] || "?"}, not ${need} — the chain needs ${need}.`);
  }
  if (word !== link.answer) {
    return snap(game, `Not ${word} — the answer was ${link.answer}.`);
  }
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const points = pointsFor(game.streak);
  game.score += points;
  game.solved += 1;
  return {
    ok: true,
    points,
    snapped: false,
    message: `ECHO! ${link.answer} links ${need || "·"} → ${link.answer.slice(-1)}`,
  };
}

function snap(game, message) {
  game.streak = 0;
  game.snaps += 1;
  return { ok: false, points: 0, snapped: true, message: `SNAP! ${message}` };
}

// The clock ran out on this link: same as a wrong word, but the
// message says so.
export function timeOutLink(game) {
  const link = currentLink(game);
  return snap(game, `Time ran out — the answer was ${link.answer}.`);
}

export function advanceLink(game) {
  game.linkIndex += 1;
  game.secondsLeft = SECONDS_PER_LINK;
  if (gameIsOver(game)) game.finishedAt = Date.now();
}

export function secondsPlayed(game) {
  const end = game.finishedAt ?? Date.now();
  return Math.max(0, Math.round((end - game.startedAt) / 1000));
}

export function rankTitle(game) {
  if (game.score >= 600) return "ECHO MASTER";
  if (game.score >= 400) return "CHAIN SINGER";
  if (game.score >= 200) return "LINK KEEPER";
  return "ECHO APPRENTICE";
}
