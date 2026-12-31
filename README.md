<p align="center"><img src="docs/banner.png" alt="gh44-bots: one suit, every job"></p>

# gh44-bots

**One astronaut, a different job each. Avatars for Orca bots.**

Every bot wears the same suit and helmet. The color, eyes, headgear and object say who it is and what it does.

## The crew

| | Bot | Job | Color | Headgear | Object |
| --- | --- | --- | --- | --- | --- |
| <img src="bots/lead/lead.png" width="96" alt="lead"> | **lead** | Hands out the work | ochre | sun rays | clipboard |
| <img src="bots/reviewer/reviewer.png" width="96" alt="reviewer"> | **reviewer** | Reviews pull requests | sky | ring | magnifier |
| <img src="bots/firefighter/firefighter.png" width="96" alt="firefighter"> | **firefighter** | Watches production alerts | red | flame | extinguisher |
| <img src="bots/researcher/researcher.png" width="96" alt="researcher"> | **researcher** | Finds answers | lavender | antenna | book |
| <img src="bots/builder/builder.png" width="96" alt="builder"> | **builder** | Writes the code | clay | hard hat | hammer |
| <img src="bots/tester/tester.png" width="96" alt="tester"> | **tester** | Tests the result | sage | antennae | flask |

## Use

Every bot has its own folder in [`bots/`](bots/), like `bots/lead/lead.png`. Upload the file as the bot's avatar. Each one is a 512px PNG and an SVG, square, so any app can crop it to a circle or rounded corners.

To browse the crew, open [`index.html`](index.html) in a browser.

## Add a bot

With Claude Code and [Impeccable](https://github.com/pbakaus/impeccable), say what the bot does:

```text
/impeccable add a release bot that ships versions
```

The agent follows [`AGENTS.md`](AGENTS.md) for the steps and [`DESIGN.md`](DESIGN.md) for the look.

Or by hand, add a line to [`src/bots.mjs`](src/bots.mjs):

```js
{ name: 'release', job: 'Ships new versions', color: 'seafoam', eyes: 'steady', headgear: 'none', object: 'clipboard' },
```

Then build:

```sh
node scripts/build.mjs
```

The build needs Node and Google Chrome, no packages. Set `CHROME_PATH` if Chrome is not in the default macOS location.

## Parts

| Part | Options |
| --- | --- |
| `color` | `clay` `ochre` `sage` `seafoam` `sky` `lavender` `rose` `red` |
| `accent` | Optional second color for the headgear and object |
| `eyes` | `steady` `squint` `alert` `lookingUp` `square` `wink` |
| `headgear` | `none` `rays` `ring` `flame` `antenna` `antennae` `hardHat` |
| `object` | `clipboard` `magnifier` `extinguisher` `book` `hammer` `flask` |

- **New part:** draw it in [`src/parts.mjs`](src/parts.mjs).
- **Out of colors:** reuse one with a different object, headgear and eyes, or add an `accent`.

Colors come from [gh44-theme](https://github.com/gentrithalili1/gh44-theme), dark variant.
