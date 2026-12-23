# Treasure Trove art and animation guide

Each chest lives in one module under [chests](chests/). [Forge Strongbox](chests/forge_strongbox.mjs) is the reference. Read it first, together with [kit.mjs](kit.mjs), [paint.mjs](paint.mjs), [brushes.mjs](brushes.mjs) and [motion.mjs](motion.mjs).

## What a module exports

| Export | Content |
| --- | --- |
| `info` | `theme`, `story`, `loot`, `top`, egg colors `color` and `spot`, `key: {name, about}` |
| `tones` | Color ramps from shadow to highlight, five to seven tones each |
| `styles` | Paint functions `(f, ...options) => 'rrggbb'` for this chest |
| `model(kit)` | Bones and boxes |
| `key(kit)` | The key: grip at the origin, bow below it, bit pointing up, 13 to 19 units long |
| `icon` | A 16 x 16 letter grid for the key item |
| `motion` | Timing options and additions to the shared clips |

## Coordinates and boxes

- Units are texels, 16 per block. The front faces negative Z. Positive X is on the right of a front view. Box positions are centers and sizes are whole numbers. Positions may use halves.
- Positive pitch lifts the front, positive yaw turns the front toward negative X and positive roll tips the top toward negative X. Clips and boxes share the rule.
- `box(paint, x, y, z, w, h, d, {pitch, yaw, roll, about, skin, puff})`. `skin: {front: 'window:aqua', bottom: 'lining'}` paints single faces. `about` turns the box around another point.
- `band` makes four walls, `tub` adds a floor, `ring` places eight segments around an axis, `disc` crosses two boxes into an eight-sided plate, `crystal` tapers and `ingot` stacks two boxes.
- A box belongs to the last bone. The kit starts in `body`. Finish a parent before its children.
- Two faces on one plane flicker in game. The build inflates one of them by .24. `look.mjs` lists every box that needs more as `swollen`. Move it by half a unit or shorten it until the list is empty.

## Chest anatomy

- Body: about 16 x 8 x 12 on feet, rim at y 10, trims one unit proud, total width 18 to 20 and height 16 to 18 when shut. The walls are real and the inside is hollow. Fill it with a stepped hoard up to y 8.5.
- `lid(10, 7)`: the hinge sits on the rear edge of the trims at z 7. Keep every lid box at z 7 or less and above the rim, and the lid swings clear of the body. Hollow it too: its underside faces the player for five seconds, so give it a lining with an emblem on the `bottom` face, which reads upright when open.
- `lock(x, y, z)`: the part around the keyhole. It turns a quarter with the key. Keep it at x 0. The key drives in along positive Z.
- `loot(name, x, y, z, [tx, ty, tz], options)`: three to five pieces that rest inside the shut chest between y 8 and the lid's ceiling, then hover at the target. Spread the targets over x -8 to 8, y 13 to 22 and z -4 to 1, in front of the open lid.
- `topper(x, y, z, {to})`: the floating crest, about 9 units across and 1 to 2 units above the lid. It needs `to` about 7 units higher, above the loot. Add child bones for petals, wings or rings.
- Bones named `hasp` (parent lid, flips up on the click), `handle_left` and `handle_right` move by themselves.
- `spin(axis, turns)` turns the current bone forever. `spot(name, x, y, z)` marks a place for particles.
- Budget: 90 to 170 boxes and 14 to 30 bones.

## Shape and paint

- One clean volume, one focal lock, two or three material families and one accent. The silhouette must differ from the other chests: change the lid shape, the feet and what sticks out.
- Light upper edges, dark lower edges, two-texel mottling, rivets or inlays at corners. Frame a glowing area with a light border and a dark bezel. Paint the inside dark so the gold reads.
- Never fill a face of 16 or more texels with one color. Keep large glowing faces rare.
- Glow only comes from the `ember aqua azure violet aurora rose` ramps. Use them for one focal light and small sparks. Do not copy their hex values into other ramps.
- No solid cubes for smoke, sparks or snow. Clips fire stock particles through `motion.fx`.

## Motion

- Clips: `idle` 3.2 s loop, `unlock` 1.6 s, `open` 1.6 s, `opened` 3.2 s loop, `close` 1.2 s, `hit` .5 s. The key, hinge, loot, topper, hasp and handles are shared. Add the rest in `motion.<clip>(p, t, u)` with `p.turn`, `p.move` and `p.grow`. Calls add up. `t` is seconds.
- The body never moves. The lid stays at 0 in idle and at 108 while open.
- A pose must not jump between clips. The end of `unlock` equals the start of `open`, the end of `open` equals `opened` at 0, and `close` and `hit` end on `idle` at 0. Loops start and end on the same pose, so use whole cycles.
- Give idle one small story of its own: a needle twitches, a petal breathes, a lamp swings. Use a different period from the topper.
- Anticipate, act, overshoot, settle. Stagger parts by 40 to 80 ms.
- Parts must not cut through each other. Check with `review.mjs`.

## Tools

```sh
node look.mjs <id>            # twelve views: shut, open, close-ups, atlas
node look.mjs <id> key        # held key, icon and the key in the lock
node look.mjs <id> clips 8    # every clip as a strip; or: look.mjs <id> open 12
node review.mjs <id>          # overlaps, seams between clips, flat faces, hidden loot
```

The sheets land in `/tmp/<id>-<sheet>.png`. Look at them, compare them with the machines of the other collections and iterate.
