# Aurora Caravan art and animation guide

Use this guide for new members of the caravan. The [gallery](README.md) shows the thirty-six creatures, thirteen blocks and five items that set the style.

## Shape and rig

- Start from a pale or charcoal body and add one piece of orange expedition gear: a tent, a saddle blanket, goggles, a scarf, a parka or a pack. Finish with one aurora green or ice accent.
- Work in Bedrock units, 16 per block, with whole-number box sizes. [kit.mjs](kit.mjs) supplies `box`, `beam`, `curve`, `locks` and `lantern`.
- Pass box centers in exported space with the front at negative Z. Positive pitch lifts the front, positive yaw turns the front toward negative X and positive roll tips the top toward negative X. Boxes and animation channels share this rule.
- Put pivots at joints. A bone owns every box written after it, so finish the parent before starting a child. The builder gives neighboring boxes a small, distinct inflation to separate touching faces.
- Start every creature with an empty `root` bone at the origin and hang the body from `heart`. Parent the legs of a quadruped to `root`, so the body can breathe and sink while the feet stay planted.
- Build shaggy fur with `locks`. It hangs a row of uneven strips from one edge and flares them away from the body. Leave the belly box above the leg tops and let the strips hide the gap.
- Draw flags, scarf ends and pennants as zero-thickness boxes with a cutout texture.
- Keep hands to a single block.
- Build the workshop machines as a dark stove with one aurora `porthole` for a face, orange `livery` enamel with brass rivets, `vane` blades striped black and white, and a single part that spins. Hang steam, thrown snow and sparks from `steam_`, `spray_` and `spark_` bones and drive them with `plume` in [moves.mjs](moves.mjs). Mark a looping clip `spins` when a part ends it on a whole number of turns.
- Take shared hardware from [machines/parts.mjs](machines/parts.mjs). `wheel` rings eight tread blocks around an enamel disc, `hollow` builds a compartment that opens to the back, and `ease`, `slide`, `stay` and `spring` move hatches, masts and suspension without a jerk at either end. A module can bring paints of its own with `addStyles` from [paint.mjs](paint.mjs).
- Give a kart an open seat, an `axles` function for the parts that stay level with the wheels, and a hollow tail for the booster. The frame stays still while the kart idles or drives at a steady speed. A kart module can export `clips` to replace any shared clip in [kart-motion.mjs](kart-motion.mjs).
- Keep block models within 30 units on each axis and on a single bone.

## Pixel art

[paint.mjs](paint.mjs) paints each face at native resolution. The table lists hexadecimal RGB from shadow to highlight.

| Region | Ramp | Placement |
| --- | --- | --- |
| Fur | `85766f a08f85 baa99c d0c1b2 e2d5c6 f0e6d8 faf4ea` | Mammoth coat, feathers, seal and parka trim. Draw vertical strands with dark, ragged tips. |
| Hide | `2a2932 35343f 42404c 504d5a 605c69` | Mammoth skin, trunk and legs |
| Cloth | `8c3210 b4460e d65c14 ea7420 f68f38 ffb064` | Tent, gear, scarves and webbing |
| Strap | `171a22 21252f 2d323e 3c424f 505766` | Leather straps, posts and lantern frames |
| Brass | `7c4a16 a86c1e d0942e ecb848 fcdc84` | Rings, crate corners and the robot shell |
| Wood | `2c1f1b 3f2c25 553c30 6c4f3c 866650` | Crates, planks and tool handles |
| Mint | `4c8a82 6aaa9e 8cc6b8 b0dfd0 d2f0e4` | Bedrolls, feather flecks and tent patches |
| Pelt | `2b2d38 3b3e4b 4e5260 646978 7e8493` | Husky coat |
| Snow | `9cc4cc bcd8de d8e9ec ecf5f6 fbfeff` | Caps on crates, lanterns and ice |
| Glacier | `347f86 45959a 58a9ac 70bcbc 8ccfcc` | Ice blocks |
| Ice | `3c9c9e 5ab8b6 7cd0c8 a2e4da c8f5ee ecfdfa` | Tusks, crystals and the pick |
| Glow | `14b48c 2edcae 66f2cc a6ffe6 eafff9` | Eyes, the spirit lantern and the fissure |
| Lamp | `d8882a f4b44a fed97a fff0b2 fffde4` | Oil lanterns and the balloon burner |
| Lens | `49b0a4 79d4c4 a9eedd dcfbf3` | Goggle glass |

Orange covers the gear only, and each creature wears it in one or two places. Reserve the glow ramp for eyes and aurora light, and the lamp ramp for fire. Use the snowflake from `snowflake` in [paint.mjs](paint.mjs) as the caravan emblem on blankets and scarves.

Model each item in [items.mjs](items.mjs) with the same kit and paint styles as the blocks. Keep it between 4 and 16 units on its longest side and put the grip at the origin, under an empty `grip_root` bone that the attachable binds to the hand slot. Give `hold` a third-person and a first-person pose. The preview arm leans 18 degrees forward in third person and 80 degrees in first person, so tilt upright props back by the same amount.

Draw item icons as 16 by 16 character sketches of the model in [items.mjs](items.mjs). Each letter names a step of one of these ramps, and the builder adds the outline around every painted pixel except steam. The outline is a dark tone of the material it borders, so ice and brass keep their own hue at the edge.

Build full-cube blocks such as Snow Bricks and Sled Planks from patterns that repeat every 16 pixels, so neighboring blocks join without seams. The Glacier Fissure rift crosses the top face and continues down the front and back faces without a break. Replace checkerboard dithering with 2 texel runs from `runs` in [paint.mjs](paint.mjs) or one hard diagonal change. Keep texture on every face: thin trims, rims and tips still carry two tones, and a face that reads as one flat color is a regression.

## Emission

Creatures use the `entity_emissive_alpha` material. The Blockbench texture stays opaque wherever it has paint. The resource pack copy lowers alpha on the glow, lamp, lens and ice ramps. Blocks keep opaque textures and emit light through their block component.

On death the render controller steps through four `dim` textures, one every 0.2 seconds. They darken the four emissive ramps and raise their alpha to 255, so eyes, lanterns, goggles and tusks go out. Check the result in Bedrock, since the previews only approximate it.

## Motion

| State | Direction |
| --- | --- |
| Idle | Breathe over 2 to 4 seconds. Delay the flag, scarf, lanterns and tail behind the body. Match the first and last keys. |
| Travel | Pair diagonal feet on four-legged rigs. `legs` in [moves.mjs](moves.mjs) lowers each leg by the arc of its foot so the sole stays on the ice. |
| Gesture | One signature action plays every 12 seconds at rest. It starts and ends in the neutral pose. |
| Command | `stomp`, `gore`, `dive`, `ascend`, `volley` and `lunge` run from entity events. Each has a windup, an action and a recovery. |
| Hit | Recoil for 0.4 seconds. |
| Death | Settle on the ground and hold while the lights go out. Return a weight from the clip to have the builder rest the lowest point on the floor. |

Moving parts may overlap at a joint. [clearance.mjs](clearance.mjs) measures how much deeper two bones' boxes sink into each other than in the rest pose, and the tests reject 2.4 units or more. Keep the lowest point within 1.5 units of the floor.

[motion.mjs](motion.mjs) writes sampled keys from these curves. Add a clip to the creature's `clips` list and give it a function with the same key. Mark it `travel`, `gesture` or `trigger` to connect it to the controller.

## Build and review

1. Give a creature its own module in [creatures](creatures/index.mjs) with its geometry and its clips, and list it in the index. Machines live in [machines](machines/index.mjs) the same way, and [karts](karts/index.mjs) holds the measurements and bodywork of each kart. Add a block to [blocks.mjs](blocks.mjs) or an item to [items.mjs](items.mjs). Give a creature its egg colors in [build.mjs](build.mjs) and place it in [scene.mjs](scene.mjs).
2. Run `npm ci` at the repository root. Run `npm run build` and `npm test` in this folder. Pass a product name to `node render.mjs` to render it alone. Use `--stills`, `--reels-only` or `--scene` for a single kind of output.
3. Run `node check-textures.mjs`, `node _motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.
4. Step through each clip and look for parts that cross at the widest pose.
