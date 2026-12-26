# Netherglow art guide

Use this guide for every new creature of the collection. The [Foxhound](foxhound/) is the worked example, and its source is [rigs/foxhound.mjs](rigs/foxhound.mjs).

## What ties the pack together

1. **Netherrack hide.** Crimson on the upper faces, magenta on the walls, in patches of one to three texels with a few dark scabs. Use `hide()`. Never leave a broad face in one tone.
2. **Charcoal markings.** Ears, eye mask, feet and nose are nearly black with a warm tint. They frame the glow.
3. **Glowstone.** Small pearl-like clusters of 2 to 5 texels set into the back, tail or brow. They never go out. Letters `w`, `y`, `p` and `q` in a map.
4. **A fire that shows the mood.** A mane or crest of flat tongues, a glowing carving or a whole burning limb. Tongues are one unit thick, half a unit off the body and white-hot at the loose end. The fire burns while awake and turns to ash while the creature rests or dies. Letters `a`, `o` and `e`, or `mane()`.
5. **Small flames that never die.** List their locators as `fires`. A solid tail or horn ends in a ragged, scorched rim, drawn with `torch()`.
6. **Bodies that turn into fire.** `blaze()` chars the hide, burns white in the middle and frays into holes. List such paints as `ragged`, put a `mane()` core inside the box and let a few loose sparks drift behind it.
7. **Blackstone.** `rock()` makes plates, caps and shells, `crust()` lets one material grow over another in patches.

Keep about two thirds of the body dark. The glow loses its effect when it covers more than a third.

## Palette

| Ramp | Use | Dark to light |
| --- | --- | --- |
| `hide` | Upper faces | `3d0711` `5c0a16` `7d0e1c` `9c1524` `b8222f` `d04048` |
| `flank` | Walls | `3a0716` `5a0a1f` `780d2b` `8f1236` `a51a4c` `b32a68` |
| `brow` | Top of head and muzzle | `5c0a16` `7d0f20` `9c1c2e` `b23044` `c3475a` `d66a74` |
| `char` | Markings, ears, feet | `0b0607` `150a0b` `210e10` `32141a` `48202a` `63303a` |
| `basalt` | Blackstone plates and shells | `1a141b` `292129` `3a303a` `4c414b` `61545f` `7a6b75` |
| `amber` | Soft flesh | `5e2f10` `87491a` `ae6a22` `cf8d30` `e5ae48` `f3cd72` |
| `tooth` | Bare teeth | `7a5a40` `a28260` `c4a67c` `dcc49a` `eedcb8` `faf0d6` |
| `stone` | Glowstone, eyes, teeth, tail | `c9702f` `f39a4a` `ffc06a` `fff07a` `ffff9a` `fffdd0` |
| `fire` | Mane and claws | `b5260f` `e24716` `ff6a24` `ff8f3c` `ffb760` `ffe08a` |

`stone`, `fire` and the first faded step of the mane glow in the dark. The ash step does not.

## Shape

- Build from a few big square boxes. One texel covers one unit, 16 to a block.
- The silhouette reads from one idea: a mane, four leaning slabs, a carved block, a box of teeth, a cube on burning limbs, a wheel with a snail inside.
- Eyes are two or three texels, white inside and amber outside, under a charcoal mask that runs around the corner.
- Exaggerate one burning feature. The Foxhound has its tail, as thick as a leg and a half.
- Animals stand wide and low, with the head forward. Pieces may hover, but each keeps its own beat. Name them in `adrift`, and give a floating creature its `hover` height and an empty `pace`.
- Floating creatures never step. A ghost moves in one slow, shallow wave that runs from joint to joint. Parts that circle forever go into `spin`, which runs beside the clips on `v.spin`, so a change of clip never winds them back.
- A creature that rolls, like the [Coil Hermit](coil_hermit/) in a hurry, turns on a bone named `orbit`, the only name a loop may turn a full circle under. The rest of the body hangs beside it and stays upright, so blends do not swing it through the floor. `sag` sets how far a blend may dip.

## Add a creature

1. Copy the closest file in [rigs](rigs/), change the boxes, paints, stance and clips, and add its numbers to [models.mjs](models.mjs).
2. Look at it. The sheets land in `/tmp/look/<id>`.

   ```sh
   node rig-look.mjs foxhound
   node rig-look.mjs foxhound walk run attack
   node rig-motion.mjs foxhound
   ```

3. Add it to [scene.mjs](scene.mjs), then run `npm run build` and `npm test`. The checks demand a clean `rig-motion.mjs` report.
4. Link it in the root README.

Every creature has nine clips: `idle`, `walk`, `run`, `attack`, `settle`, `sleep`, `wake`, `hit` and `death`. `settle` ends where `sleep` starts, `wake` starts there and ends in the standing pose. Eyelids are boxes named `fx_lid_left` and `fx_lid_right` that stay at scale 0 while the eyes are open. Creatures without eyes leave them out. Any other `fx_` bone, such as the lava lumps of the [Caldera Tortoise](caldera_tortoise/), appears within a clip and is gone again at both ends.

The sign rule and the pose functions are those of the [jointed guardians](../gilded_pyramid/GUIDE.md): the face looks toward −z, +x is the creature's own left, +x degrees lean the top forward and raise a tail.
