# Stormpost Quay art and animation guide

Use this guide for new members of the sky mail station. The [gallery](README.md) shows the forty-one couriers, machines and race karts, thirteen blocks and five items that set the style.

## Shape and rig

- Give every member one piece of postal or flight gear that reads at a distance: goggles, a cap, a satchel, a flag or a striped envelope. Repeat the lightning bolt once or twice on a broad panel.
- Work in Bedrock units, 16 per block, with whole-number box sizes. [kit.mjs](kit.mjs) supplies `box`, `within`, `hull`, `hoop`, `drum` and `goggle`.
- Pass box centers in exported space with the front at negative Z. Positive pitch lifts the front, positive yaw turns the front toward negative X and positive roll tips the top toward negative X. Boxes and animation channels share this rule.
- Build tilted parts inside `within(at, turn, build)`. Coordinates inside the callback start at `at` and follow the tilt. Frames can nest.
- Build round bodies from `hull`. It makes an eight-sided section with a red back and a pale belly. Give neighboring sections smaller sizes toward the tail and cover each hinge with a `hoop`. Build upright round parts from `drum`, an octagonal slab that takes one paint or two alternating ones.
- Put pivots at joints. A bone owns every box written after it, so finish the parent before starting a child. The builder gives neighboring boxes a small, distinct inflation to separate touching faces.
- Build machines in the mold of Cinder Foundry's Ember Rotor: post office kit with no animal anatomy, one `window` box as the face, `guard` and `plate` riveted panels, `blade` or `stripes` on the part that spins, and exactly one spinning part. Spin it in whole turns.
- Give a race kart its own module in [karts](karts/index.mjs) with its bodywork and private touches, and build it in the same machine kit from the shared [parts](karts/parts.mjs). The rig in [karts.mjs](karts.mjs) adds the axles, dampers, wheels and clips, and passes every jolt through the body's springs. Leave 2.5 units of travel above tires and wings. They are vehicles, not creatures: no part rears, nods or breathes. Leave an open seat for the rider, put the lamp window on a cowl in front of the steering wheel and keep the tyres clear of the body at full steering lock. Hide the booster in a hollow bay behind hinged doors, with its nitro side nozzles folded beside it.
- Draw loose cloth as zero-width boxes. The stork's scarf hangs on two hinged planes with a ragged cutout at the end.
- Keep block models within 30 units on each axis and on a single bone. Set `turns` on a block that needs to face the player.

## Pixel art

[paint.mjs](paint.mjs) paints each face at native resolution from the ramps and shading in [tones.mjs](tones.mjs). The table lists hexadecimal RGB from shadow to highlight.

| Region | Ramp | Placement |
| --- | --- | --- |
| Post red | `5c1620 7e1c26 9e242a b82e2e c93a35 d94e42` | Hulls, crates, scarves and satchels |
| Paper cream | `8c7768 b09a86 ccb8a0 dfcfb8 ece0cb f8f0e0` | Bellies, plumage, envelopes and boots |
| Uniform navy | `112230 18334a 1f475e 29596f 34697f 4a8298` | Caps, bands, vests and cast-iron feet |
| Brass | `8c4e14 b8721a d99422 eeb02e f7c944 fde070` | Hoops, buckles, horns and post caps |
| Leather | `2e1b18 45291f 5c3927 734b31 8c6040 a67850` | Straps and flight helmets |
| Iron | `15111b 1e1826 292132 352b3f 43384d 54485e` | Eye plates, lantern frames and hooves |
| Fleece | `807f9a 9e9db8 b9b8ce cecde0 e2e2ef f5f5fc` | The ram |
| Bolt | `e8980c f4ac14 fcc01c ffd02c ffdf48 ffec74` | Lightning marks |
| Glow | `ecb818 f8cc2c ffdc44 ffea68 fff598 fffcd0` | Eyes, lanterns and the beetle's dynamo |
| Lens | `5078b4 6c96cf 8cb4e6 acd0f6 cfe7fe f4fcff` | Goggles and the glint in a dark eye |
| Cloudstone | `4f5a6e 6a7689 8893a5 a3adbd bec6d2 d8dee6` | Cloudstone Pavers |
| Hemp | `5a4128 76583a 92714a aa8a5c c2a374 d8bc90` | Mooring rope |
| Moss | `24493a 2f6236 467d36 67983a 8bb245 b0cc62` | The frog, the pigeon's neck and the raccoon's visor |
| Slate | `2c3340 3e4656 555e70 6e7789 8a93a3 a8b0bd` | The pigeon and the raccoon |
| Jelly | `5a3a7a 74508f 8f68a6 aa84bc c4a2d0 dcc2e4` | The jellyfish bell and tentacles |

A paint name is a base material followed by optional layers, such as `red+bolt:02`. The digits choose the faces: 0 and 2 are the sides, 1 is the front, 3 is the back, 4 is the top and 5 is the bottom. A second colon passes numbers to the layer, as in `cream+airmail:45:2` for a border two pixels wide.

A creature may bring paints of its own. Its module lists them under `coats`, functions that take a face, the settings after the name, as in `coat:ginger:2`, and the shared paints. Overlays of its own go under `marks`. A box with no width may leave texels clear.

Mark a coat `world: true` when its pattern has to run on from one box to the next. The painter then gives every box texels of its own and passes the rest position of each texel as `face.at` and the box as `face.size`, so a sock, a saddle or a pale belly follows the body instead of the box.

The machine paints combine these ramps. `window` is a brass frame with rivets around a glowing pane, `guard` is riveted post red, `plate` is riveted slate, `blade` is cream with navy bands across its length and `stripes` is diagonal cream and navy with a red top.

Full-cube building blocks use the `pavers` and `plating` paints. They skip the face bevel and wrap every 16 pixels, so neighbouring blocks join without a seam.

Items live in [items.mjs](items.mjs). Each one is a hand-sized model, 4 to 16 units tall, built with the same kit and paints on a `grip_root` bone that binds to the hand. Round parts use stepped boxes that never overlap on a shared plane, because the face separation that suits a block shows as steps at this size. Each item names a grip point and a pitch for each camera, and the hold pose moves that point into the fist. Its inventory icon is a 16 by 16 fill map in the ramps above that matches the model. The painter adds the dark outline around filled pixels, except around soft steam.

Draw the bolt from [motifs.mjs](motifs.mjs). It holds four sizes and picks the largest that fits. Keep brass and bolt yellow apart, because the bolt ramp glows. Reserve the red and blue dashes for paper.

## Emission

Creatures use the `entity_emissive_alpha` material. The Blockbench texture stays opaque wherever it has paint. The resource pack copy lowers alpha on the glow, bolt and lens ramps. Blocks keep opaque textures, and Storm Lantern emits light through its block component.

On death the render controller steps through four `dim` textures, one every 0.2 seconds. They darken the three ramps to charcoal and raise their alpha to 255, so eyes, lanterns, bolts and goggles go out. Check the result in Bedrock, since the previews only approximate it.

## Motion

| State | Direction |
| --- | --- |
| Idle | Breathe or hover over 2 to 4 seconds. Delay scarves, lanterns, tails and the gondola behind the body. Match the first and last keys. |
| Travel | Pair diagonal feet on four-legged rigs. Slide grounded feet backward and swing lifted feet forward. Keep the stork's feet level through the step. Spin propellers in whole turns so the loop closes. |
| Gesture | One signature action plays every 12 seconds at rest. It starts and ends in the neutral pose. |
| Command | `ram`, `slap`, `charge`, `dive`, `whirl`, `stomp` and `gore` run from entity events. Each has a windup, a strike and a recovery. |
| Hit | Recoil for 0.4 seconds. |
| Death | Settle on the ground and hold while the lights go out. Spread the legs clear of the body before it drops, or tip the whole rig over. |

Race karts play one state clip at a time and add layers over it. The wheels turn from a MoLang layer that accumulates the distance travelled, so no state blend can wind them backwards. Steering and throttle are four-second clips that the game scrubs with \`anim_time_update\`, and the two drift clips blend in by weight. The boost deploys the hidden booster, holds it and folds it away inside the clip. Nitro runs the same first stage, then slides further out and unfolds the side nozzles. Flames, tyre smoke and the two spark stages are shown by the render controller only while they are in use. The tests sample every clip that plays while moving with full steering either way, every layer over the drive and a drift over each boost.

[clearance.mjs](clearance.mjs) measures how much deeper two bones' boxes sink into each other than in the rest pose. The tests reject 2 units or more, which leaves room for joints alone. Put a pivot on the far side of a swinging mass when its edge would cut into a neighbor. The whale's jaw turns about the bottom of the throat and the beetle's shell turns about its top front edge for this reason.

[motion.mjs](motion.mjs) writes sampled keys from the curves and shared poses in [curves.mjs](curves.mjs). Add a clip to the `clips` list of the creature's `motion` and give it a function with the same key. The function poses one frame with `p.turn`, `p.move` and `p.grow`, which add up over repeated calls. Mark it `travel`, `gesture` or `trigger` to connect it to the controller. Set `step` to .05 for fast motion. `slump` drops a four-legged body onto the floor with the paws planted and spread clear of it, and `rear` pitches the root while one contact point stays put, for creatures that sit or stand up. `land` moves the root so the lowest box, or the lowest box of the bones a pattern names, rests on the floor, measured on the exported geometry. `knots` eases through a list of `[u, value]` pairs. Use it for a root height measured on the exported model, so a body that tips over keeps its lowest point on the floor. `ring` is a damped swing for a part that was knocked. List ears, tails, straps, tags and lamps under the motion's `trail`: [trail.mjs](trail.mjs) hangs each one on a spring after the clip is sampled, so it lags, overshoots and settles by itself, stays above the floor and closes every loop. The turns a clip gives such a bone set its resting place. Name the bone of an effect such as steam or loose paper `fx_…` and rest it inside the body: the floor and clearance checks leave it out.

[gait.mjs](gait.mjs) solves legs from the floor up. Pose the body first, then `walk` a list of legs from `quadruped`, `biped` or `splayed`, or keep every foot on its spot with `stand`. The joints follow, so a planted foot never slides, sinks or tilts. Give a leg two or three bones, such as `leg`, `shin` and `foot`. Spread `paced(length, gait)` into the travel clip to play it by the distance covered, so the feet hold the floor at any speed. Do not scale a bone that carries legs.

## Build and review

1. Give a creature one module that holds its story, box model, motion, egg colors and private paints, and list it in the index beside it: [founders](founders/index.mjs), [crew](crew/index.mjs) or [machines](machines/index.mjs). Add a block to [blocks.mjs](blocks.mjs) or an item to [items.mjs](items.mjs). Place it in [scene.mjs](scene.mjs).
2. Run `npm ci` at the repository root. Run `npm run build` and `npm test` in this folder. Pass a product name to `node render.mjs` to render it alone. Use `--stills`, `--reels-only` or `--scene` for a single kind of output.
3. Run `node check-textures.mjs`, `node _motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.
4. Look at a creature while you work, before any build. `node look.mjs <id>` draws it from eight sides, `node look.mjs <id> walk hit` draws frames of those clips over a floor that moves with the feet, and `node look.mjs <id> --check` lists parts that cut into each other, open joints, sliding or sinking feet, jerks at a loop seam and blends that cross.
