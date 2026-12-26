# Golem art guide

Use this guide for every new golem of the collection. The [Furnace Golem](furnace_golem/) is a good first read, and its source is [rigs/furnace_golem.mjs](rigs/furnace_golem.mjs).

## The plan every golem shares

1. **One block.** The body is a single box of 14 units. No head, no legs, no waist.
2. **An eye slot.** Two lit eyes, five by three texels, sit in a band around the body. They run on around the corner.
3. **A square nose** of 4 by 6 by 3 units over the middle of the slot.
4. **Two loose arms.** Each is one box with one cuff. They keep a gap to the body, and nothing visible holds them.
5. **One topper.** It is the only part with an outline of its own, and it has one habit that shows in idle.

The simple shape is the point of the pack. Say the theme with color, pattern and topper. Anything beyond that needs a good reason, such as the snow on the Glacier Golem.

## Surface

- One texel covers one unit, 16 to a block.
- Split the body into a crown plate above the slot and a darker base below it. `shell()` does this and takes a `deco` function for the pattern.
- Broad faces are panels, never flat fields: a lit upper edge, a shaded foot, worn patches and one short bright stroke. Use `plate()`.
- Take the ramps from the paint file of the home collection, so the golem fits in next to its creatures.
- Give the arms a color that contrasts with the body.
- On a pale face, pass `liner` to draw a dark line above and below the eyes.
- Everything that glows goes through `lit()`. It dims by itself while the golem is powered down.

## Movement

The nine clips are shared: `idle`, `walk`, `run`, `attack`, `settle`, `sleep`, `wake`, `hit` and `death`. A golem picks one of two styles.

| Style | For | Movement |
| --- | --- | --- |
| `stomp` | Stone, iron, pottery, baskets | Stands on its base and swings between its fists |
| `float` | Crystals, clockwork, ice, fire, rotors | Hovers and lets the arms trail |

The `topper` function of a golem moves its topper in each clip. Spinners live in bones named `wheel_`, turn by `turns()` and finish whole turns. Shutters are boxes named `fx_lid_left` and `fx_lid_right` that stay at scale 0 while the eyes are open.

## Add a golem

1. Copy a file in [rigs](rigs/) with the style you need. Change the ramps, the pattern, the topper and `theme`, then add its numbers to [models.mjs](models.mjs).
2. Look at it. The sheets land in `/tmp/look/<id>`.

   ```sh
   node rig-look.mjs furnace_golem
   node rig-look.mjs furnace_golem walk attack death
   node rig-motion.mjs furnace_golem
   ```

3. Add it to [scene.mjs](scene.mjs), then run `npm run build` and `npm test`. The checks demand a clean `rig-motion.mjs` report. Arms and the parts listed in `loose` may leave the body.
4. Link it in the root README.

The sign rule and the pose functions are those of the [jointed guardians](../gilded_pyramid/GUIDE.md): the face looks toward −z, +x is the golem's own left, +x degrees lean the top forward.
