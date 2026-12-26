# Netherglow art guide

Use this guide for every new creature of the collection. The [Foxhound](foxhound/) is the worked example, and its source is [rigs/foxhound.mjs](rigs/foxhound.mjs).

## What ties the pack together

1. **Netherrack hide.** Crimson on the upper faces, magenta on the walls, in patches of one to three texels with a few dark scabs. Use `hide()`. Never leave a broad face in one tone.
2. **Charcoal markings.** Ears, eye mask, feet and nose are nearly black with a warm tint. They frame the glow.
3. **Glowstone.** Small pearl-like clusters of 2 to 5 texels set into the back, tail or brow. They never go out. Letters `w`, `y`, `p` and `q` in a map.
4. **A fire that shows the mood.** A mane, crest or fin of flat tongues, one unit thick, half a unit off the body, white-hot at the loose end. It burns while awake and turns to ash while the creature rests or dies. Letters `a`, `o` and `e`, or `mane()`.
5. **One flame that never dies.** A tail, horn or tongue ends in white fire with a ragged edge and a scorched rim. Use `torch()` and put the `tail_fire` locator there.
6. **Burning teeth and claws.** The last texel row of jaw and feet glows.

Keep about two thirds of the body dark. The glow loses its effect when it covers more than a third.

## Palette

| Ramp | Use | Dark to light |
| --- | --- | --- |
| `hide` | Upper faces | `3d0711` `5c0a16` `7d0e1c` `9c1524` `b8222f` `d04048` |
| `flank` | Walls | `3a0716` `5a0a1f` `780d2b` `8f1236` `a51a4c` `b32a68` |
| `brow` | Top of head and muzzle | `5c0a16` `7d0f20` `9c1c2e` `b23044` `c3475a` `d66a74` |
| `char` | Markings, ears, feet | `0b0607` `150a0b` `210e10` `32141a` `48202a` `63303a` |
| `stone` | Glowstone, eyes, teeth, tail | `c9702f` `f39a4a` `ffc06a` `fff07a` `ffff9a` `fffdd0` |
| `fire` | Mane and claws | `b5260f` `e24716` `ff6a24` `ff8f3c` `ffb760` `ffe08a` |

`stone`, `fire` and the first faded step of the mane glow in the dark. The ash step does not.

## Shape

- Build from a few big square boxes. One texel covers one unit, 16 to a block.
- The head is as wide as the body. Eyes are two texels, white inside and amber outside, under a charcoal mask that runs around the corner.
- Exaggerate one burning feature. The Foxhound has its tail, as thick as a leg and a half.
- Stand wide and low, with the head forward.

## Add a creature

1. Copy `rigs/foxhound.mjs`, change the boxes, paints, stance and clips, and add its numbers to [models.mjs](models.mjs).
2. Look at it. The sheets land in `/tmp/look/<id>`.

   ```sh
   node rig-look.mjs foxhound
   node rig-look.mjs foxhound walk run attack
   node rig-motion.mjs foxhound
   ```

3. Add it to [scene.mjs](scene.mjs), then run `npm run build` and `npm test`. The checks demand a clean `rig-motion.mjs` report.
4. Link it in the root README.

Every creature has nine clips: `idle`, `walk`, `run`, `attack`, `settle`, `sleep`, `wake`, `hit` and `death`. `settle` ends where `sleep` starts, `wake` starts there and ends in the standing pose. Eyelids are boxes named `fx_lid_left` and `fx_lid_right` that stay at scale 0 while the eyes are open.

The sign rule and the pose functions are those of the [jointed guardians](../gilded_pyramid/GUIDE.md): the face looks toward −z, +x is the creature's own left, +x degrees lean the top forward and raise a tail.
