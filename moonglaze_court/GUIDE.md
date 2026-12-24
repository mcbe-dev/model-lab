# Moonglaze Court art and animation guide

Use this guide for new members of the porcelain garden. The [gallery](README.md) shows the thirty-six creatures, four karts, eleven blocks and five items that set the style.

## Shape and rig

- Start from pale marble masses and lay cobalt glaze over them as collars, saddles and caps. Seven creatures carry a lotus at the peak of the silhouette. Ziggurat Maw opens one great lotus above four lantern towers on its temple. Mortar Hare carries its lotus on its back below its ears. The koi and the dragonfly wear none: they repeat the petal colors on fins, ribbons and leaded wings. Among the newer ten, Lotus Pekingese, Pool Terrapin and Vase Hopper wear a lotus. The others carry the glow in one exaggerated feature instead: the peacock train, the moth wings, the fox tail tip, the deer's antler buds, the otter's pearl and the axolotl's gills. Temple Chow carries its color in a cobalt tongue and hangs one small pearl under its gilt gate charm. The third ten follow the same rule: Lotus Swan carries a lotus, and the rest show the glow in a single prop or patch, such as the Shih Tzu's topknot bead, the pug's chime clapper, the bat's lantern belly, the cat's collar bell and the pangolin's tail pearl. Tile Pangolin wears its scales as courses of glazed roof tiles with pale rims, two courses to each `tiles_*` bone, so the back stays covered when it curls. Porcelain Panda takes cobalt for its patches.
- Give every region of a creature its own material: scaled hide, quills, plates, curls, coat or pleated silk. Plain marble on every box reads as a stack of blocks. Spend gold only on collars, cuffs, clasps and frames. Set each lotus in a gilt or glazed cup instead of straight on a box.
- Keep anything that hangs from a chest short. A long tassel between the forelegs reads as another leg from the side.
- Build the court machines as porcelain appliances that run themselves: Censer Rotor, Moon Gimbal, Paddle Sampan, Teapot Buggy, Bell Hopper and Pagoda Strider. Give each one a moonlit `window` as its face, `brass` and `cloison` frames over marble and cobalt, striped `blade` porcelain on the part that spins, and one moving part: a rotor, gimbal rings, a paddle wheel, wheels, a spring foot or a roof pinwheel. Avoid animal anatomy. Paddle Sampan and Bell Hopper carry a lotus; the rest keep their glow in the window, lamps and drips.
- Build the karts in [karts/](karts/) from the same machine materials: Lotus Roadster, Teacup Racer, Lantern Hotrod and Crescent Cycle. They are vehicles, so give each one an open seat with leg room ahead of it, and keep every part out of that space; the tests check it. Build wheels with `tyre` in [parts.mjs](karts/parts.mjs): crossed slabs make a solid octagonal tyre around an eight-petal rosette, white petals one step proud of the cobalt ones, so the turning wheel shows its speed. Paint boost flames with `jet`. Every kart shares one rig: a `heart` on the floor with the axle housings, a sprung `body`, `wheel_*` knuckles over rolling `tire_*` bones, a `booster` unit with two `pod_*` nitro stages hidden inside the rear deck, a `launcher` under a cowl `hatch`, and a `mast` with a `pennant` folded into the seat back. Crescent Cycle adds a `frame` bone between the heart and the rest, so its lean stays on the tyre line while the heart yaws, and a `stand` that folds up when it drives. Hidden parts start inside a solid box and slide out; the tests reject any that show at rest.
- Work in Bedrock units, 16 per block, with whole-number box sizes. Build petals and curves from stepped boxes. [kit.mjs](kit.mjs) supplies `box`, `petal`, `ring`, `lotus` and `tassel`.
- Pass box centers in exported space with the front at negative Z. Positive pitch lifts the front, positive yaw turns the front toward negative X and positive roll tips the top toward negative X. Boxes and animation channels share this rule.
- Put pivots at joints. A bone owns every box written after it, so finish the parent before starting a child. The builder gives neighboring boxes a small, distinct inflation to separate touching faces.
- Give armor that sits over a limb its own bone on the body. Ziggurat Maw's `shoulder` bones only rise and fall while the legs swing beneath them.
- Draw thin cloth as zero-width boxes with a cutout texture. Each koi ribbon is one painted curve across five hinged planes and ends in a tassel bone.
- Keep hands to a single block.
- Keep block models within 30 units on each axis and on a single bone. Building blocks such as Glazed Tile and Moon Paving repeat their pattern within each 16 px face so neighbors join without a seam.
- Follow the block rules in the root [style guide](../STYLE.md). Lotus Frieze uses the `frieze` style: a light frame, a dark inner line, a clustered glaze field one step lighter above a diagonal and an emblem with a one-texel shadow to the lower right. Keep the clustered texture when you restyle a face, because flat single-color bands and lines read worse than the original. Broken Capital repeats the Fluted Shaft profile at its neck, and the shaft's glass vine leaves the top where it enters the bottom so stacked drums carry one stem.
- Model each item in [items.mjs](items.mjs) with the collection kit and paint styles, 4 to 16 units in its longest axis, with the grip point at the origin under a single `grip_root` bone. Give it a first-person and third-person `hold` pose. Draw its 16 px icon from the model with the collection ramps and a 1 px `0a1038` outline.

## Pixel art

[paint.mjs](paint.mjs) paints each face at native resolution. The table lists hexadecimal RGB from shadow to highlight.

| Region | Ramp | Placement |
| --- | --- | --- |
| Marble | `6c5f74 8d7f8c a99a9f c2b3b3 d6c8c2 e6d8cc f3e7da fffaf0` | Bodies, stone and ivory. Light the top edge and shade the underside. |
| Cobalt | `101a54 18246c 222e84 2a3a9c 3649b6 4a62d8` | Glaze caps, panel grounds and bands |
| Petal | `14225e 1c3688 2c4cc0 4468ee 6c90fc 94b4fe b4d4fe d0ecff ecfcff` | Lotus petals from the dark base to the pale tip, wings and ribbons |
| Glow | `1aa4e8 3cccf8 74ecfe a8f8ff dcfeff ffffff` | Eyes, tassel lamps and the pearl in each flower |
| Leaf | `1c3a2e 2a5436 3f7040 5c8e4a 80ac58 a4c870` | Lily pads |
| Vine | `12306c 1d4892 2c66bc 4a8ce0` | Glass vines and stems |
| Flame | `c8805c eeb684 fcdca8 fff2cc ffffff` | The lantern window |
| Maw | `0a1038 121a4c 1c2660` | Open mouths and the oracle's face |
| Gilt | `5c3a1a 8a5a22 b88232 dcaa48 f2d070 fff0b0` | Machine frames, rivets and hubs, and the mooncake and pearl items |

Paint feathers and wings with the `plume` style. It runs the petal ramp from a dark root to a pale rim around one glowing eye, and works on both upright and flat zero-thickness planes.

Dress creatures in the machine materials without turning them into machines. `collar` and `inlay` are enamel in gilt frames, for collars, anklets and saddle panels. `drip` pours cobalt over marble and ends in uneven runs. Give animal surfaces a texture that follows the body: `scale`, `covert` for body feathers, `quill` for flight feathers, `plates` for bellies and `curl` for manes. They read a tone after a colon, such as `scale:cobalt` or `quill:marble:cobalt:35`, and overlap towards the tail. Cut `tuft` fur and `pinion` feathers from zero-width boxes. Keep gilt to jewellery: a creature shows it in small trims, never over a whole body. A material that only one member wears belongs in that member's module, as a `paints` export.

Coats, hair and faces come from [pelts.mjs](pelts.mjs). `coat` is smooth fur or bare porcelain with one soft light from above, `locks:marble:cobalt:22` is long hair whose tips are dipped in glaze, `blossom` paints small plum blossoms on a coat and `kintsugi` mends it with gold. `gaze:round`, `gaze:soft` and `gaze:sharp` are eyes for a plate one unit deep that sits almost flush in the face, from 2 × 2 to 4 × 5 texels; add `:r` to mirror one. `nose`, `paw`, `hoof`, `blush` and `lantern` cover the small parts. Draw a face mask, a tail or a panel by hand with the `drawing` tool: rows of characters, one per texel, over a base style.

Take the broad faces of machines and karts from [ware.mjs](ware.mjs), so none is bare porcelain. `lattice` is a lit window behind a cobalt grid, for cabins and lantern sides. `lens` is a headlamp in a gilt bezel. `fret` is a meander band, `waves` stacks arched waves on hulls and skirts, and `brush` paints paired scrolls in cobalt. Keep one lit window as the face and let the other lamps stay small.

Draw the lotus emblem from [motifs.mjs](motifs.mjs). It holds separate drawings for small and large panels, and for odd and even widths, so the center petal always lands on whole pixels. Use `crest` for a framed emblem, `stamp` for cobalt on bare marble and `cuff` for a repeated band. Reserve the glow ramp for eyes, lamps and pearls. Use leaf green on the lily pads alone and warm flame color inside the lantern alone.

## Emission

Creatures use the `entity_emissive_alpha` material. The Blockbench texture stays opaque wherever it has paint. The resource pack copy lowers alpha on the lamp colors and the upper petal tones. Blocks keep opaque textures and emit light through their block component.

On death the render controller steps through four `dim` textures, one every 0.2 seconds. They darken the glow and petal ramps and raise their alpha to 255, so eyes, lamps, pearls, flowers and wings go out. Check the result in Bedrock, since the previews only approximate it.

## Motion

| State | Direction |
| --- | --- |
| Idle | Breathe over 2 to 4 seconds. Delay tassels, ribbons and tail segments behind the body. Match the first and last keys. |
| Travel | Pair diagonal feet on four-legged rigs. Plant jointed legs with `pace`, so a foot on the ground never slides. Bank the swimmers and fliers. |
| Gesture | One signature action plays every 12 seconds at rest. It starts and ends in the neutral pose. |
| Command | `bite`, `sweep`, `banish` and `pounce` run from entity events. Each has a windup, a strike and a recovery. |
| Hit | Recoil for 0.4 seconds. |
| Death | Let each animal go down its own way: the chow, the pug and the cat roll onto a side, the otter onto its back, the deer and the foal fold their legs under them. Move the body and place the feet with `plant`, so no paw sweeps through the floor. Settle on the ground and hold while the lights go out. Keep the lowest point within 1.5 units of the floor, and end the clip with it resting within 0.5 units of the floor, fliers and swimmers included. A fatal hit is cancelled and replaced by this clip, so it always plays to the end. |

Karts move as machines, never as animals: no rearing, no nose lifts beyond a few degrees of suspension pitch. [kart-motion.mjs](kart-motion.mjs) splits their motion into base states, layers and actions. The base states are `idle`, `drive`, `reverse`, `airborne` and `land`. The layers always play over them: `wheels` and `steer`, `lean` and `sparks` run on MoLang time (distance rolled, steering amount, change in speed, seconds in the drift) and `drift_left` and `drift_right` run on smoothed weights, so each fades in and out. Keep a layer's neutral time an exact zero pose. The wheels cycle must end on whole turns for every tyre, so the wrap from one cycle to the next never shows. Actions start and end in the base pose: `boost` deploys and retracts the exhaust unit, and `nitro` deploys it the same way, opens the pods, then folds the pods before the unit retracts. Give parts that only one kart has their own motion through a `moves` export in its module: functions named after the clips, added on top of the shared ones. The tests sample every reachable layer combination for clearance, ground contact and bounds.

Moving parts may overlap at a joint. [clearance.mjs](clearance.mjs) measures how much deeper two bones' boxes sink into each other than in the rest pose, and the tests reject 2.4 units or more. Turn limbs away from the body and keep the amplitude low near the root of a tail.

Jointed legs run on the solver in [limbs.mjs](limbs.mjs). Give a leg a hip, a shin and a foot bone, bend it a little at rest, and keep the boxes at the knee and ankle slim so they can fold. `plant` puts the foot where it is told whatever the body does, `pace` steps a whole set of legs, and `hang` keeps tassels upright. They read the pose written so far, so call them last. A walk with a `stride`, the blocks covered in one cycle, plays by distance instead of time, so planted feet stay put at any speed. Time a pose with `stops`, `accent` and `wobble` from [curves.mjs](curves.mjs): wind up, act, overshoot and settle, with loose parts a beat behind the body.

Machines pop drips with `puffs`, which scales small bones in and out. A hidden puff collapses to its pivot, so place each pivot inside or just under the body. Steam and mist are stock smoke: list the `vents` of a machine in its model, with the outlet points on each bone and the start, end and gap of the puffs in each clip. Call `land` to keep a foot, a wheel or the whole body on the floor after the pose is written; its last argument lifts that lowest point to a height, which carries a hop. A part that turns whole circles in a loop ends the clip on its last angle, so it never unwinds.

[motion.mjs](motion.mjs) writes sampled keys from the curves in [curves.mjs](curves.mjs). Add a clip to the creature's `clips` list and give it a function with the same key. Mark it `travel`, `gesture` or `trigger` to connect it to the controller.

## Build and review

1. Add a creature as its own module in [creatures/](creatures/), holding its geometry and its clips, and list it in [index.mjs](creatures/index.mjs). A machine goes in [machines/](machines/) the same way. A kart goes in [karts/](karts/) and stands on the rig in [parts.mjs](karts/parts.mjs), which [kart-motion.mjs](kart-motion.mjs) moves. Add a block to [blocks.mjs](blocks.mjs) or an item to [items.mjs](items.mjs). Give a creature its egg colors in [build.mjs](build.mjs). Place it in [scene.mjs](scene.mjs).
2. Run `npm ci` at the repository root. Run `npm run build` and `npm test` in this folder. Pass a product name to `node render.mjs` to render it alone. Use `--stills`, `--reels-only` or `--scene` for a single kind of output.
3. Run `node check-textures.mjs`, `node _motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.
4. Read the emblem at icon size. Step through each clip and look for parts that cross at the widest pose.
