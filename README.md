# brineglass-landing

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/focuspoints/brineglass-landing/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/focuspoints/brineglass-landing/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**THE LAST BELL AT BRINEGLASS** — an original point-and-click adventure for the browser.

You are Wren, the relief clerk at Brineglass Landing, a fogbound ferry slip. Ivo, the night ferryman, will not cast off until three things are true: the end-post lantern is lit so he can see the channel, Mira's ticket is stamped, and the fog bell can ring so she can find her way back. Talk, look, take and use. The landing answers back.

This repository is an entry for make.fun's “Make the best point and click game” bounty.

![Wren and Ivo on the wet boards, the lantern dark, the fog bell waiting](screenshots/1-cover.jpg)

## The night's work

- **Three things, one landing.** Light the end-post, stamp Mira's ticket, and put the bell's tongue back where it belongs. Each step is told by a person or a thing you can see, not by trying every item on every object.
- **Ivo remembers.** He notices the ticket, the note, the pried crate, the new wick, the lit lamp, the open booth, the stamp, and the clapper. Re-talk him and he changes what he says, then points to the next real obstacle.
- **A story with an end.** Read the note under the bench, set the brass dial to the tide slate's mark, and ring the bell. Mira comes in out of the fog, and Ivo casts off.
- **Painted in code.** Wet boards, indigo fog, amber lamp light, a bone-white bell, a scarlet ticket and a black ferry hull. Wren, Ivo and Mira read by silhouette. All art and sound are original and generated locally.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>. The game is plain static files under `game/` — no build step, no install, and no network requests. `game/index.html` also works behind any static HTTP server.

## Controls

| Mouse | Keyboard |
| --- | --- |
| Click the boards to walk; Wren starts at once. | `WASD` or arrow keys walk. |
| Click a person or thing to talk, take, read or use. | `Tab` / `Shift-Tab` cycle what answers back; `Enter` or `Space` acts. |
| Click an item in the strip, then click its target. | `1`–`5` select an item; `Esc` puts a held item away or cancels. |
| Right-click or `Esc` puts a held item away. | `M` turns the sound on or off. |
| The title begins on any click. | `Enter`, `Space` or `Esc` begins; `Enter` plays again from the ending. |

The whole game can be finished with either device. Dialogue appears at once; a click or `Space` turns the page.

## The four screenshots

`shots.json` names the images and the deterministic URLs that stage them:

| File | URL | What it shows |
| --- | --- | --- |
| `screenshots/1-cover.jpg` | `?shot=cover` | The mid-game cover: the cold lantern with its wick showing, Wren and Ivo, labelled LANTERN / IVO / FOG BELL hotspots, Ivo answering Wren's find ("You found her ticket"), and TICKET + WICK in the strip. |
| `screenshots/2-talk.jpg` | `?shot=talk` | Ivo mid-conversation, remembering the lamp Wren lit ("There she burns...") and naming the one thing left. |
| `screenshots/3-lantern.jpg` | `?shot=lantern` | The use moment: the wick set and oil poured, the lamp warming the boards, with Wren at the post. |
| `screenshots/4-ending.jpg` | `?shot=ending` | The ending: lantern lit, bell ringing, Mira at the slip, the ferry casting off, and the play-again card. |

Each staged scene is a real game state, painted by the same code as ordinary play and frozen at a chosen second. After painting a stable frame the page sets `window.__shotReady = true` for a capture tool to wait on.

### Recapture them

The capture script starts `serve.ts`, drives headless Chrome through the four URLs, and writes 1280×800 JPEGs under 256 KiB each. It needs Playwright and a Chrome/Chromium binary; neither is used by the game itself.

```sh
# If Playwright is installed in this project:
node capture-shots.ts

# Or point at an existing Playwright package and browser:
PLAYWRIGHT_MODULE=/path/to/node_modules/playwright CHROME_PATH=/usr/bin/google-chrome node capture-shots.ts
```

## Source map

The game's own source lives under `game/src/`, with one clear job per file. `game/index.html` is the page shell and module entry.

| File | Job |
| --- | --- |
| `main.js` | Boot, screen flow (title / play / ending), the frame loop, and what a click or key means. |
| `state.js` | Story flags, the items Wren carries, and the milestone Ivo has not yet noticed. |
| `scene.js` | Landing geometry: the 1280×800 frame, walkable boards, anchor points, stands and dial marks. |
| `walk.js` | Wren's immediate click-to-walk and held-key movement; Mira's walk in from the fog. |
| `hotspots.js` | Every hit shape, its tooltip, and the story action or refusal behind it. |
| `dialogue.js` | The writing: Ivo's intro and memory branches, the note, the slate, the ending, refusals. |
| `inventory.js` | The item strip's geometry, selection, and item-on-item use (stamp into ticket). |
| `cursor.js` | The colour-and-shape cursor and its short sentence about what answers back. |
| `input.js` | Mouse and keyboard listeners, mapped into the game's fixed frame. |
| `art.js` | The painter: cached landing layers, ferry, fog, lamp light, figures in depth, rain, bell rings. |
| `art-landing.js` | The still landing: sky, moon, water, dock, lantern post, crate, bench, bell frame, booth. |
| `art-figures.js` | Wren, Ivo and Mira: silhouettes with a fog backlight and a lamp-side rim. |
| `art-items.js` | Inventory icons, the ticket, wick, oil can, hook, clapper, stamp, and dialogue portraits. |
| `ui.js` | Title/how-to, dialogue box, inventory strip, hotspot labels, title band and ending card. |
| `audio.js` | Original Web Audio: water, fog horn, bell, handling sounds and a short minor theme. |
| `shots.js` | Deterministic staging for `?shot=cover`, `?shot=talk`, `?shot=lantern` and `?shot=ending`. |

No stock assets, downloaded fonts or external libraries. Every module, image, sound and letterform is a local file or a `data:` URI under `game/`.

## License

MIT. See [LICENSE](LICENSE).
