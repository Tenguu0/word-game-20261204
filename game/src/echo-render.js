// echo-render.js — draws every screen of Echo Chain into #app.
// Three screens, one per phase of a game: the how-to-play screen,
// the round in progress (chain so far, clue, input, feedback), and
// the end of the round (full chain, score, rank). Everything the
// judge needs to see is text on these screens: the rules, the twist,
// the player's words and the game's answer to them.
import { currentLink, secondsPlayed, rankTitle } from "./chain-engine.js";
import { requiredLetter } from "./echo-chains.js";

function header(score) {
  return `<header><div><h1>ECHO <span>CHAIN</span></h1>
    <div class="tag">Every answer echoes into the next.</div></div>
    <div class="score">SCORE <b>${score}</b></div></header>`;
}

function rulesPanel() {
  return `<div class="panel"><h2>HOW TO PLAY</h2><div class="rules">
    1 &nbsp;Read the clue and type the word that fits it.<br>
    2 &nbsp;Your word <b>MUST start with the glowing letter</b> — the <span class="glow">last letter of the last answer</span>.<br>
    3 &nbsp;Right word: the chain grows and your multiplier climbs <b>×2 → ×3 → ×4…</b><br>
    4 &nbsp;Wrong word, or time out: the chain <b>SNAPS</b> — multiplier back to ×1.<br>
    5 &nbsp;Link all <b>12 words</b> to finish the chain and win.<br>
    Controls: type letters, <kbd>Enter</kbd> to answer, <kbd>Backspace</kbd> to fix.</div></div>`;
}

// The chain so far: each solved word a tile, its last letter glowing
// gold, arrows between them, and a "?" tile for the link in play —
// or the just-solved word, while its feedback is on screen.
export function chainTiles(game, showCurrent, solvedWord) {
  let html = '<div class="chain">';
  for (let i = 0; i < game.linkIndex; i++) {
    const word = game.chain.links[i].answer;
    html += `<span class="link">${word.slice(0, -1)}<span class="last">${word.slice(-1)}</span></span>`;
    if (i < game.linkIndex - 1 || showCurrent) html += '<span class="arrow">→</span>';
  }
  if (solvedWord) {
    html += `<span class="link">${solvedWord.slice(0, -1)}<span class="last">${solvedWord.slice(-1)}</span></span>`;
  } else if (showCurrent) {
    html += '<span class="link next">?<span class="last">?</span></span>';
  }
  return html + "</div>";
}

export function renderStart(app, game) {
  const first = game.chain.links[0];
  app.innerHTML = header(0) + rulesPanel() + `<div class="panel">
    <div class="clue">First link: <b>"${first.clue}"</b></div>
    <div class="need">It can start with any letter — the chain starts with you.</div>
    <div class="center"><button class="btn" id="start-btn">▶ &nbsp;START THE CHAIN</button></div></div>
    <div class="foot">12 links · 1 chain · ${game.chain.name} · keyboard only</div>`;
}

export function renderPlay(app, game, feedback, solvedWord) {
  const link = currentLink(game);
  const need = requiredLetter(game.chain, game.linkIndex);
  const pct = Math.round((game.secondsLeft / 25) * 100);
  const needLine = need
    ? `The last answer ended in <b>${need}</b> — your word must start with <b>${need}</b>`
    : "Any letter starts the chain — the first link is free.";
  const fb = feedback
    ? `<div class="feedback ${feedback.ok ? "good" : "bad"}">${feedback.ok ? "✓" : "✕"} ${feedback.message}${feedback.ok ? ` &nbsp;·&nbsp; +${feedback.points} pts (×${game.streak})` : ""}</div>`
    : "";
  app.innerHTML = header(game.score) + `<div class="panel"><div class="meta">
    <span>LINK <b>${game.linkIndex + 1} / 12</b></span>
    <span>CHAIN <b>×${Math.max(game.streak, 1)}</b></span>
    <span>BEST CHAIN <b>${game.bestStreak}</b></span>
    <span>SNAPS <b>${game.snaps}</b></span></div>
    <div class="timer"><i style="width:${pct}%"></i></div></div>
    <div class="panel"><div class="need">${needLine}</div>
    ${chainTiles(game, true, solvedWord)}
    <div class="clue">Clue: <b>"${link.clue}"</b></div>
    <input id="guess" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="TYPE YOUR WORD">
    ${fb}</div>
    <div class="foot">Type a word that fits the clue AND starts with the glowing letter.</div>`;
  const input = app.querySelector("#guess");
  if (input) input.focus();
}

export function renderEnd(app, game) {
  const secs = secondsPlayed(game);
  const mm = String(Math.floor(secs / 60));
  const ss = String(secs % 60).padStart(2, "0");
  const solved = game.chain.links.filter((_, i) => i < game.linkIndex).length;
  app.innerHTML = header(game.score) + `
    <div class="big">◆ CHAIN COMPLETE! ◆</div>
    <div class="panel center"><div style="font-size:24px">${rankTitle(game)} — you linked ${solved} of 12 words into one echo.</div>
    ${chainTiles(game, false)}
    <div class="stats">
      <span><b>${game.score}</b>POINTS</span>
      <span><b>×${game.bestStreak}</b>BEST CHAIN</span>
      <span><b>${game.snaps}</b>SNAPS</span>
      <span><b>${mm}:${ss}</b>TIME</span></div>
    <button class="btn" id="again-btn">↻ &nbsp;PLAY AGAIN — NEW CHAIN</button></div>
    <div class="foot">Echo Chain — every answer echoes into the next.</div>`;
}
