# Echo Chain — a word game where every answer echoes into the next

[![make.fun competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Tenguu0/word-game-20261204/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Tenguu0/word-game-20261204/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the make.fun bounty **"Build a Word Game People Want to Play"**
([bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)).

## The game

**Echo Chain** is a small, complete word game with one fresh twist: **every
answer echoes into the next**. Solve a clue, and your word's last letter
becomes the first letter the next word must start with. Link all 12 words
into one unbroken chain and you win.

- **Read the clue, type the word.** Each clue has exactly one answer.
- **The glowing letter is the rule.** Your word must start with the last
  letter of the last answer — shown glowing gold on the chain.
- **Right word: the chain grows.** Your multiplier climbs ×2 → ×3 → ×4…,
  and each link pays 10 points per link of the run.
- **Wrong word — or time out — and the chain SNAPS.** Multiplier back to
  ×1, the correct answer revealed, and the next link starts fresh.
- **25 seconds per link, 12 links per game.** Three different chains
  (First Echo, Field Echo, Night Echo); a new one is picked every game.

## How to run it

No build step, no network. Serve `game/` with any static server and open
`index.html` in desktop Chrome:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

Keyboard: type letters, `Enter` to answer. Mouse: Start / Play Again buttons.
Sound is tiny WebAudio blips — no sound files.

## Screenshots

In `screenshots/` (first by name is the cover), all real renders of this
code, taken in headless Chromium at 1280×800:

1. `1-how-to-play.png` — the rules and the first clue
2. `2-round-in-progress.png` — a linked word and its feedback
3. `3-chain-snaps.png` — a wrong word snapping the chain
4. `4-chain-complete.png` — the end of a round

The same states are reproducible in the browser with `?shot=start|play|snap|end`
(see `shots.json`); `?seed=0|1|2` picks a chain.

## Source layout

| File | Job |
| --- | --- |
| `game/index.html` | The page: app shell, stylesheet, module entry |
| `game/styles.css` | All styling — dark page, big readable letters |
| `game/src/echo-chains.js` | The word data: 3 chains of 12 clue/answer links |
| `game/src/chain-engine.js` | The rules: judging, multiplier, snaps, timer, score |
| `game/src/echo-render.js` | The screens: how-to-play, round, end of round |
| `game/src/echo-sounds.js` | WebAudio blips for link / snap / win |
| `game/src/echo-shots.js` | Deterministic demo states for the screenshots |
| `game/src/main.js` | Boot, keys, clicks, clock |
| `main.ts` | Hands the entry in: copies `game/` + `screenshots/`, writes `dossier.json` |
| `vendor/makefun-game.ts` | The make.fun dossier library, unchanged from the kit |

## License

MIT — see `LICENSE`.
