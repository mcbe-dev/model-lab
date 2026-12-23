# Bamboo Teahouse art and animation guide

Use this guide for new members of the kitchen. The [gallery](README.md) shows the thirty-six creatures, four racing karts, fifteen blocks and five items that set the style.

## Shape and rig

- Give every creature one piece of kitchenware or food that changes its silhouette: a wok, a stack of steamers, a noodle bowl, a teapot. Keep the body underneath simple.
- Work in Bedrock units, 16 per block, with whole-number box sizes. [kit.mjs](kit.mjs) supplies `box`, `drum` for solid octagons, `wall` for hollow octagons with an optional flare, and `gaze` or `sideGaze` for eyes with lids.
- Pass box centers in exported space with the front at negative Z. Positive pitch lifts the front, positive yaw turns the front toward negative X and positive roll tips the top toward negative X. Boxes and animation channels share this rule.
- Put pivots at joints. A bone owns every box written after it, so finish the parent before starting a child. The builder gives neighboring boxes a small, distinct inflation to separate touching faces.
- Use flat planes for ribbons, bibs, banners and fringes. Keep hands and paws as plain blocks. Give shoulder armor a bone of its own beside the arm so that it stays still while the arm turns.
- Keep block models within 30 units on each axis and on a single bone.
- Build the kitchen machines like appliances, never animals: one cast-iron stove with a single `firebox` window for a face, brass rivets, red `enamel` lacquer, bamboo `vane` blades with ink node bands and one part that spins or pumps. Name their vapor bones `steam_0` to `steam_2`; the checks and `p.land` ignore them.
- Model items as hand props between 4 and 18 units tall in [items.mjs](items.mjs). Start each with a `grip_root` bone at the point the hand holds; the build binds it to the hand and writes the attachable and its first- and third-person `hold` pose. Build round props such as cups and buns from stepped slabs that do not overlap, so their outlines stay crisp at hand scale.
- Build blocks from the kitchen's own materials: cured bamboo, dark wood, red lacquer, jade glaze, porcelain, charcoal tile and iron. Keep faces and creature silhouettes on the creatures. Full cubes such as Bamboo Slats and Roof Tile use `wrapNoise` in [paint.mjs](paint.mjs) so their patterns repeat across neighboring blocks.

## Racing karts

Each kart has one file in the [karts](karts/index.mjs) folder. [karts/parts.mjs](karts/parts.mjs) holds the hardware they share and [karts/moves.mjs](karts/moves.mjs) animates them. They are machines. No clip lifts a nose, breathes or looks around, and a show-off is mechanical: suspension pumps, an engine rev or a spinning steering wheel.

- Give every kart an open seat with room for the rider's legs, and set `seat` to where the rider sits.
- Keep every effect part sealed inside a housing at rest: the booster, nitro core, fins and flames behind the rear hatch, the item launcher under the bonnet, tire smoke and sparks inside the axle case, and whistle steam inside the whistle. Only the tailpipe steam may show at rest, because the base clips always animate it. Name effect bones `flame_`, `smoke_`, `spark_` or `steam_`, so the checks and `p.land` skip them.
- A bone owns every box written after it. Open a new static bone such as `whistle` or `tail` after a helper that ends inside an effect bone.
- Hang wheels and axles from `heart` and everything sprung from `body`. A bike leans its `chassis` about the ground line and rises with the lean.

| Group | Clips | How they connect |
| --- | --- | --- |
| Base, one at a time | `idle`, `drive`, `reverse` | Chosen from speed and direction. `anim_time_update` speeds `drive` and `reverse` with ground speed, and the wheels follow it through a running angle. |
| Layers, added | `steer_left`, `steer_right`, `drift_left`, `drift_right`, `spark_1`, `spark_2` | Static offsets whose weights ease toward their targets every frame, so they fade in and out. Drift countersteers against the steer layer. |
| Actions, one at a time | `rev`, `boost`, `nitro`, `ramp_jump`, `spin`, `slip`, `launch`, `bump`, `respawn`, `item`, `show_off`, `finish`, `hit`, `death` | Start and end at rest, so entering and leaving need no correction. Spins end on whole turns. Nitro runs the boost deploy first and then a second stage, and both fold back in reverse order. |

The tests play every action over every base clip and every steer, drift and spark stack at full weight, and fail on the same overlap and ground limits as a single clip.

## Pixel art

[paint.mjs](paint.mjs) paints each face at native resolution. [pigments.mjs](pigments.mjs) holds the color ramps and the texel helpers: `grain` and `shade` for hard materials, `pelt` for fur, `jag` for an uneven border between two coats and `rim` for frames. The table lists hexadecimal RGB from shadow to highlight.

| Region | Ramp | Placement |
| --- | --- | --- |
| Bamboo | `6e4220 8c5a2c ac7438 c68e4a daa860 eac27c f6da9c` | Steamers, poles, chopsticks, hats and the shar pei's coat |
| Wood | `3a2016 50301e 6a4126 85542e a06c3c ba864e` | Counters, frames and satchels |
| Stalk | `1c4418 285a1e 367426 488e32 62a842 86c45a` | Living bamboo, scallions, the gecko's leaves and the frog |
| Jade | `0c3428 124638 1a5c48 24745a 34906e 58ac88` | Robes, straps, ribbons and the serving saddle |
| Slate | `1a322c 223f37 2c4e43 365d50 426e5e` | Floor tiles |
| Scarlet | `56101a 741722 941e26 b4282c cc3836 e2524a` | Lacquer, jackets and headbands |
| Gold | `9a5c24 be7c34 dc9e4c f0be68 fad88c ffecb4` | Trim, buckles, blossoms and noodles |
| Dough | `b08e6a ccac86 e2c8a2 f0dcbc faecd4 fff8ea` | Dumplings, buns, hooves and tusks |
| Linen | `9c8a88 bcaba6 d4c6be e8dcd4 f6ede6 fffaf6` | White fur, hat, porcelain and feathers |
| Ink | `121016 1c1921 27232e 332e3c 443e4e 5a5366` | Black fur and the shar pei's tongue |
| Iron | `0e0f14 181a20 24262e 31343e 424652` | Wok, masks and lantern caps |
| Hide | `301a1a 432524 583230 6e403c 84524a 9c685c` | Boar |
| Bay | `3c1c12 58291a 773a20 954f2a ae6634 c4823f` | Tea horse |
| Turtle | `28481e 3a6428 4e8034 689c44 88b85a acd07c` | Tortoise, lotus leaves and the rice parcel |
| Orange | `a44a10 cc6c18 ee8e24 fcae3c ffcc66` | Carrots, beaks and yolk |
| Pink | `8e3e4c b45a66 cf7680 e4949a f4b4b4` | Cheeks, snout, mouths and the lotus bud |
| Glow | `58e89c 84f8b4 acffd0 d8ffe8` | Mint eyes |
| Ember | `f0c43c ffdc64 fff09c fffad0` | Yellow eyes and the hot core of a machine's fire window |
| Lamp | `a81818 cc2420 ec3c28 ff6438 ffb454 ffe890 fffbd8` | Lantern silk and the flames around a fire window |

Three drawings in [motifs.mjs](motifs.mjs) tie the members together. The four-petal blossom marks house property such as the counter, banner, lantern, teapot and apron. The square spiral marks travelers and cookware. The bun belongs to the chef. Each motif has odd and even sizes so that it lands on whole pixels. Reserve the glow and ember ramps for eyes and the core of a machine's fire window.

## Emission

Creatures use the `entity_emissive_alpha` material. The Blockbench texture stays opaque wherever it has paint. The resource pack copy lowers alpha on the eye colors. Four darker texture copies run in sequence during the first 0.8 seconds of death until the eyes are ash and emit nothing. The eyelids then close over them. Dumplings and the chick have plain black eyes and only close their lids. Blocks emit light through their block component. Check the result in Bedrock, since the previews only approximate it.

## Motion

| State | Direction |
| --- | --- |
| Idle | Breathe over 2 to 4 seconds and blink. Plant the feet by moving the legs against the body. |
| Travel | Pair diagonal feet on four-legged rigs. Slide grounded feet backward and swing lifted feet forward. Let two-legged cooks waddle. |
| Gesture | One signature action plays every 12 seconds at rest. It starts and ends in the neutral pose. |
| Command | `slam`, `fling`, `charge` and `lunge` run from entity events. Each has a windup, a strike and a recovery. |
| Hit | Recoil for 0.4 seconds with closed eyes. |
| Death | Stagger, topple as one body, bounce once and hold. |

[beats.mjs](beats.mjs) holds the timing curves and the beats that several creatures share, such as a trot or a fall. [motion.mjs](motion.mjs) writes keys from these curves at 20 fps and drops the keys that a straight line already covers. Add a clip to the creature's `clips` list and give it a function with the same key. Mark it `travel`, `gesture` or `trigger` to connect it to the controller. List a root bone in `settle` to rest its lowest corner on the ground in every frame. Machines call `p.land` instead, and `puffs` grows each steam bone from nothing, drifts it and shrinks it away with the `scale` channel.

Give a walking creature legs that bend: `leg_x` carries `shin_x`, and that carries `paw_x`. Draw the shin pivot a little in front of the line from hip to foot for a knee, or behind it for an elbow or a hock. Sink the top of every limb deep into its parent so that the overlap stays the same when the joint turns. Pose the body first and place the feet last with `gait`, `stand` or `p.foot` from [gait.mjs](gait.mjs) and [limbs.mjs](limbs.mjs), because planted feet hold their spot whatever the body does. Mark the walk `pace: true` to play it at the speed at which its feet stay with the ground. A slow animal also needs a slow stroll: give it a `speed` of its own, as the Teapot Tortoise has, or the game hurries its steps.

List parts that turn without end in `spins`: a rotor, a fan, a wheel or a roasting drum. [spin.mjs](spin.mjs) gives each one a running angle in game, so a new state only changes its speed. A keyed turn would fly back to zero at the end of every loop. Clips leave these bones alone, except for `death`, which winds them down to a fixed rest.

List parts that hang or trail in `dangles`: a lantern, a bell, an ear or a chain of tail bones. [dangle.mjs](dangle.mjs) swings them from the movement of the body in every clip, so a clip only moves the first bone of a tail. Give each part a `limit` that keeps it out of its neighbors.

Lids sit inside the head and slide forward to close, so the eyes need no extra textures. The wok rises slightly as it tilts to stay clear of the paw. Use the same idea wherever a held object turns on a hand.

## Build and review

1. Give a creature one file in the `guests` folder with its model, coats and clips, and list it in [guests/index.mjs](guests/index.mjs). The first ten creatures sit in `founders` and the stoves that run themselves in `machines`, both in the same form. A coat named there belongs to that creature alone. Add a block to [blocks.mjs](blocks.mjs) or an item to [items.mjs](items.mjs). Draw an item as a 16 by 16 letter grid with a one-pixel dark outline and map each letter to a color from the ramps above. Set a creature's egg colors in [build.mjs](build.mjs). Mark a block `facing` to turn it toward the player or `axis` to align it with the clicked face. Place new members in [scene.mjs](scene.mjs).
2. Run `npm ci` at the repository root. Run `npm run build` and `npm test` in this folder. Pass product names to `node build.mjs`, `node render.mjs` or `node check.mjs` to build, render or check only those; the combined pack keeps the published files of all others. Use `--stills`, `--reels-only` or `--scene` for a single kind of output.
3. Run `node check-textures.mjs`, `node _motion/reels.mjs --check` and `node check-docs.mjs` from the repository root.
4. The tests compare the depth of every overlap with the resting pose and fail when two bones sink 1.8 units deeper. Step through each new clip at its widest pose as well.
