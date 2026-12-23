# Cinder Foundry art and animation guide

Use this guide for new members of the foundry. The [gallery](README.md) shows the thirty-six creatures, fourteen blocks and five items that set the style.

## Shape and rig

- Start from dark iron masses and bolt red enamel plates over them. Add steel at corners and joints, then ivory for claws, horns and trim. Each creature carries one source of heat: a furnace, a lantern, a pair of tusks or a hoard of ingots.
- Work in Bedrock units, 16 per block, with whole-number box sizes. [kit.mjs](kit.mjs) supplies `box`, `drum`, `hoop` and `ingot`.
- Pass box centers in exported space with the front at negative Z. Positive pitch lifts the front, positive yaw turns the front toward negative X and positive roll tips the top toward negative X. Boxes and animation channels share this rule.
- A bone owns every box written after it, so finish the parent before starting a child. The builder gives neighboring boxes a small, distinct inflation to separate touching faces.
- Leave a gap between plates that move past each other. Connect them with a narrow neck or wrist that stays buried in both parts.
- Name a bone `smoke_*` or `ember_*` when it holds a drifting cube. The ground and clearance checks skip these bones.
- Keep block models within 30 units on each axis and on a single bone.
- Model a held item at 4 to 16 units in [items.mjs](items.mjs). Put the grip point at the origin. The build exports it under a single `grip_root` bone bound to the hand slot. Set its first- and third-person `hold` pose in the item entry.

## Pixel art

[paint.mjs](paint.mjs) paints each face at native resolution with the ramps and texel helpers of [brushes.mjs](brushes.mjs). The table lists hexadecimal RGB from shadow to highlight.

| Region | Ramp | Placement |
| --- | --- | --- |
| Iron | `16121a 201b24 2b252f 38313c 474049 5a525c` | Bodies, frames and floors |
| Slate | `2a2530 3a3440 4b4450 5d5662 716a76 88818c` | Fists, feet, muzzles and tools |
| Steel | `47444c 605d66 7b7880 96939a b0adb2 d0cdce` | Plates, window frames and rivets |
| Enamel | `2e0e14 4a161a 6a2022 8a2e2c a53e36 c05648` | Armor, caps and wing spars |
| Ivory | `6e4e3c 9c7650 c69e6c e2c08c f2d9a8 fcecc8` | Claws, horns and warning stripes |
| Lava | `a62608 d24408 ee660c fa8e16 fdb626 fed84a fff2a0` | Eyes, grates, tusks and slag |
| Gold | `b45a0c de8418 f6a828 fcc844 ffe478 fff6bc` | Hot ingots |
| Copper | `4a2416 6e381e 94502a b86e3a d8924e` | Chimney hoops |
| Wood | `24140f 3a2016 54301d 704428 8c5a34` | Barrel staves |
| Brick | `1e1216 4c1c1c 66281f 7e3628 964634` | Firebrick and mortar |
| Bill | `8c3c10 c05c18 e0802a f4a648` | The chick's beak and feet |
| Water | `1c5c98 2c88c8 54bcec 9ce4fa d8f8ff` | The quench barrel alone |
| Smoke | `4a3a46 5e4c58 745f6b 8c7680` | Chimney puffs |
| Steam | `9fb2be b9c8d2 d2dde4 e8eef0` | Steam over the quench barrel |

Blocks and held items keep the creatures' two-texel mottling on every face. Their tops stay at the side tone with a light stroke on one edge, because the game already shades each face. Keep frames, sign borders and lintels mottled too, since single-color lines read as flat. Full-cube machine blocks share the `frame` border: a light outer frame, a dark inner line and four corner rivets around one 10 by 8 symbol with a drop shadow one texel right and down. Recess a dark opening behind a rim before adding another box, as on the chimney flue and the anvil's hardy hole.

Use `plate` and `guard` for riveted steel and enamel. Use `hazard` for a red plate with a striped window, `stripes` for a bare striped band, `grate` for fire behind bars and `moth` for an enamel wing with a hot eye spot. Stripes lean the same way on every panel. Reserve blue for water.

## Emission and cooling

Creatures use the `entity_emissive_alpha` material. The Blockbench texture stays opaque. The resource pack copy lowers alpha on the lava and gold colors. Any other color stays unlit, so reuse those two ramps for new heat sources. Blocks keep opaque textures and emit light through their block component.

The build also writes six cooling textures for each creature. The render controller steps through them for 1.2 seconds after death. Green and blue fall faster than red, so the metal passes through a dull red on its way to black. The last texture has no emission left. Keep every glowing pixel on the lava or gold ramp to include it in this sequence. Check the result in Bedrock, since the previews only approximate it.

## Motion

| State | Direction |
| --- | --- |
| Idle | Breathe, look around and let smoke or sparks drift. Match the first and last keys. |
| Travel | Keep each planted foot on its spot while the body passes over it. Land heavy walkers one foot at a time and pair the diagonal feet in a trot. |
| Gesture | One signature action plays every 12 seconds at rest. It starts and ends in the neutral pose. |
| Command | `slam`, `roar`, `quench` and `charge` run from entity events. Each has a windup, an action and a recovery. |
| Hit | Recoil for 0.25 seconds and settle by 0.4 seconds. |
| Death | Fall, settle on the ground and hold while the glow cools. |

[motion.mjs](motion.mjs) writes keys at 20 fps from the curves in [curves.mjs](curves.mjs). Call `land` at the end of a pose to place its lowest cube on the ground. Pass a bone pattern to use the feet alone. Add a clip to the creature's `clips` list and give it a function with the same key. Mark it `travel`, `gesture` or `trigger` to connect it to the controller.

[gait.mjs](gait.mjs) solves legs from the floor up. Pose the body first. Then call `walk` for a gait, or `stand` to keep every foot in place while the body breathes, leans or shakes. `place` sets one leg of up to three bones and `perch` sets a leg that stands out sideways. Give the walk clip `extra: paced(length, gait)` so the game plays it by distance and the feet hold the ground at any speed.

[poses.mjs](poses.mjs) holds the small shared acts: `blink` and `lids` for eyes that sit on their own bones, `through` for a curve through timed points and `gaze` for a look shared by neck and head. [limbs.mjs](limbs.mjs) lays a `beam` from one joint to the next, so a rotated leg, neck or tail segment always meets its neighbors. [finish.mjs](finish.mjs) adds the finishes of the later creatures: a framed fire door, riveted straps, enamel with an ivory lip, hinge pins, small lamp eyes and cast paws. A creature exports the ones it uses in `styles`. Keep parallel faces at least 0.3 units apart, because the build inflates the larger box when they are closer and a small eye can vanish inside it.

[clearance.mjs](clearance.mjs) measures how deep the cubes of different bones cut into each other in every frame and subtracts the overlap of the rest pose. The tests allow 1.3 units of growth. A joint buried at least 2.5 units inside its parent may grow by 2.4 units, since the surface hides it.

## Build and review

1. Give a creature its own module in [creatures](creatures/index.mjs), a machine in [machines](machines/index.mjs) or a kart in [karts](karts/index.mjs). It exports `model`, `motion` and, for paints that only it uses, `styles`. Register it with one line in [models.mjs](models.mjs) and one in [motion.mjs](motion.mjs). Add a block to [blocks.mjs](blocks.mjs) or an item to [items.mjs](items.mjs). Draw item icons as 16x16 letter grids on the palette ramps. The build traces the 1 px iron outline. Give a creature its egg colors in [build.mjs](build.mjs). Place it in [scene.mjs](scene.mjs).
2. Run `npm ci` at the repository root. Run `npm run build` and `npm test` in this folder. Pass a product name to `node render.mjs` to render it alone. Use `--stills`, `--reels-only` or `--scene` for a single kind of output.
3. Run `node check-textures.mjs`, `node _motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.
4. Read the face at icon size. Step through each clip at its widest pose and confirm that the last death frame is dark.
