// main.js — boots Echo Chain and wires keys, clicks and the clock.
// Flow: start screen → a link's clue → Enter judges the typed word
// → a beat of feedback → next link, until 12 links are done, then
// the end screen. The clock ticks once a second; hitting zero snaps
// the chain exactly like a wrong word. ?seed=N picks a chain,
// ?shot=start|play|snap|end freezes a demo state for screenshots.
import { CHAINS, chainIsSound } from "./echo-chains.js";
import {
  advanceLink,
  currentLink,
  gameIsOver,
  judgeGuess,
  newGame,
  pickChain,
  timeOutLink,
  SECONDS_PER_LINK,
} from "./chain-engine.js";
import { renderEnd, renderPlay, renderStart } from "./echo-render.js";
import { playLinkSound, playSnapSound, playWinSound } from "./echo-sounds.js";
import { shotState } from "./echo-shots.js";

const app = document.getElementById("app");
const params = new URLSearchParams(location.search);

// A broken chain in the data must never reach a player: refuse to
// boot and say so on screen instead of playing a broken round.
if (!CHAINS.every(chainIsSound)) {
  app.innerHTML = "<div class='panel'><h2>Broken chain</h2><p>echo-chains.js holds a link that does not follow the last-letter rule.</p></div>";
  throw new Error("unsound chain in echo-chains.js");
}

const shot = shotState(params.get("shot"));
let game;
let screen;
let locked = false;
let timer = null;

if (shot) {
  // Demo state: render it and stop. No clock, no input handling.
  game = shot.game;
  screen = shot.screen;
  if (screen === "start") renderStart(app, game);
  else if (screen === "end") renderEnd(app, game);
  else {
    renderPlay(app, game, shot.feedback, shot.screen === "play" && shot.feedback && shot.feedback.ok ? shot.typed : null);
    const input = app.querySelector("#guess");
    if (input && shot.typed) input.value = shot.typed;
  }
} else {
  const seed = params.get("seed");
  game = newGame(pickChain(seed === null ? undefined : Number(seed)));
  screen = "start";
  renderStart(app, game);
  app.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
}

function onClick(event) {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.id === "start-btn") startRound();
  if (target.id === "again-btn") restart();
}

function onKey(event) {
  if (screen === "start" && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    startRound();
    return;
  }
  if (screen === "end" && event.key === "Enter") {
    restart();
    return;
  }
  if (screen !== "play" || locked) return;
  if (event.key === "Enter") {
    const input = app.querySelector("#guess");
    if (input) submitWord(input.value);
  }
}

function startRound() {
  screen = "play";
  renderPlay(app, game, null);
  startClock();
}

function restart() {
  stopClock();
  game = newGame(pickChain());
  screen = "start";
  renderStart(app, game);
}

function startClock() {
  stopClock();
  timer = setInterval(() => {
    if (screen !== "play" || locked) return;
    game.secondsLeft -= 1;
    const bar = app.querySelector(".timer i");
    if (bar) bar.style.width = `${Math.max(0, Math.round((game.secondsLeft / SECONDS_PER_LINK) * 100))}%`;
    if (game.secondsLeft <= 0) {
      const result = timeOutLink(game);
      playSnapSound();
      showFeedback(result);
    }
  }, 1000);
}

function stopClock() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
}

function submitWord(typed) {
  if (locked || screen !== "play") return;
  const result = judgeGuess(game, typed);
  if (result.ok) playLinkSound();
  else if (result.snapped) playSnapSound();
  showFeedback(result);
}

function showFeedback(result) {
  locked = true;
  stopClock();
  const solved = result.ok ? currentLink(game).answer : null;
  renderPlay(app, game, result, solved);
  const input = app.querySelector("#guess");
  if (input && result.ok) input.value = currentLink(game).answer;
  if (input && !result.ok) input.value = "";
  setTimeout(() => {
    locked = false;
    advanceLink(game);
    if (gameIsOver(game)) {
      screen = "end";
      playWinSound();
      renderEnd(app, game);
    } else {
      screen = "play";
      renderPlay(app, game, null);
      startClock();
    }
  }, 1600);
}
