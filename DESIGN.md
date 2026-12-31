---
name: gh44-bots
description: One astronaut, a different job each. Flat avatars for Orca bots.
---

# Design System: gh44-bots

## Overview

**Creative North Star: "One crew"**

Every bot is the same astronaut in the same suit. The job shows in four parts: color, eyes, headgear and object. The parts live in `src/parts.mjs`, the colors in `src/palette.mjs`.

**Shared by the whole crew:** white suit, wide rounded helmet, dark visor with a soft glare, colored ear pads, neck ring, gloves and boots, and a front-facing pose with both hands on the object. A change here changes every bot, so it needs Gentrit's approval first.

## Colors

Every bot has a dark background, bright gear, a white suit and a dark visor. The background is always the `deep` shade of the bot's own color.

**The Color Order.** Take the first step that fits:

1. A color no bot uses yet.
2. The same color as another bot, with a different object, headgear and eyes. Pick the bot with the least similar job.
3. Two colors: `color` for the suit gear and background, `accent` for the headgear and object. Use it when step 2 leaves two bots hard to tell apart at 32px. Pick an accent far from the color, like sky with ochre.

## Shapes

- Flat fills and round corners. Detail comes from a second flat color.
- The held object and the hands carry a 7px outline in the background color, which separates them from the white suit.
- Lines inside an object are at least 6px wide on the 512px canvas.

## Components

### Object

The object says what the bot does, so it is the first part to choose.

- One familiar thing that stands for the job: a calendar for the assistant, a flask for the QA engineer.
- Centered on x = 256, between y = 346 and y = 490, up to 160px wide.
- Hands sit left and right of it at the same height and leave its key feature visible. When they cover it, move them: the pencil is held low so the tip stays clear.
- Two or three tones: `main`, `deep` and the suit white. `main` is the accent when the bot has one.

### Eyes

Mood in one simple pair of shapes on the visor, in suit white. Steady for calm, alert for urgent, squint for critical.

### Headgear

A silhouette that is readable before the object is. Between y = 12 and the top of the helmet. `none` is a good choice when the object is clear by itself.

## Do's and Don'ts

- **Do** give each bot its own object, and its own mix of eyes and headgear.
- **Do** keep the wide visor with a face on it. Round bubble helmets, visors without a face and orca characters were tried and rejected.
- **Do** hold the object at the center with both hands. Objects held out to one side were tried and rejected.
