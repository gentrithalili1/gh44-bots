# gh44-bots

Astronaut avatars for Orca bots, drawn in code. `DESIGN.md` has the look and the rules for color, object, eyes and headgear: read it before you draw or choose a part.

`bots/<name>/`, `docs/overview.png` and `index.html` are generated. Edit `src/`, then run `node scripts/build.mjs`.

## Add a bot

A new bot extends an established design. With Impeccable, that means no new visual world and no concept round.

1. **Job.** Know what the bot does in one sentence. If the request does not say, ask.
2. **Parts.** Choose the object, then the color with the Color Order in `DESIGN.md`, then eyes and headgear. Reuse the parts in `src/parts.mjs`; draw a new object when none of them shows this job.
3. **Entry.** Add the bot at the end of `src/bots.mjs`, with its `job` in two to four words, and build.
4. **Look.** Open the new PNG at 512px, then view it at 48px and 32px next to the whole crew. Done when the object is recognisable at 48px, the bot stands apart from every other at 32px, and nothing is cut off or hidden by the hands. Fix and look again until all three hold.
5. **Check the crew.** `git status` lists only the new bot's folder, the overview, `index.html` and the files you edited. Any other changed image means a shared part moved: undo that.
6. **README.** Add the bot to the crew table, and any new part to the parts table.
7. **Show** the new PNG and the overview to Gentrit. Commit after approval.
