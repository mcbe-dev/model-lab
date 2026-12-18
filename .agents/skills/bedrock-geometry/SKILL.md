---
name: bedrock-geometry
description: Build or debug Blockbench Bedrock geometry, rigs, pivots, locators, Box UV, per-face UV and culling.
---

# Geometry and rigs

Establish the intended view, size in blocks, contact plane and moving joints before adding detail. Use Bedrock Model for an entity or held prop and the Bedrock block format for a placed block. Save an editable project before exporting. Keep the geometry identifier stable through revisions.

## Build a working silhouette

1. Lay out a front and side silhouette at 16 units per block. Center a ground prop at X=Z=0 with its feet at Y=0. Check negative spaces at the intended viewing distance. A handle that closes visually at this size needs a wider opening.
2. Start with one cube per major mass. Add volume where an edge changes the silhouette, casts a visible step or must move. Paint shallow seams. Inspect coplanar faces at a grazing angle and remove hidden overlaps only after testing every pose.
3. Put rigid parts on a shared bone. Parent a hinge to its housing and its moving parts to the hinge. Place the pivot on the physical pin. Rotate through both limits and the midpoint, then return to rest. Put effect locators on the moving bone so their offsets follow it.
4. Use distinct bone names made of letters, digits and underscores. Bedrock 1.26.71.1 does not draw a bone whose name contains a hyphen, such as `wing_-1`, while Blockbench and the offline renderers show it. Build mirrored names with `side(s)` from `_build/sides.mjs`, which returns `right` or `left`. Mirror the shape first, then check asymmetric pixels, joint signs and left/right names separately. Keep grip or carrier transforms on a parent so that animating a child cannot move the entire prop.

## Keep faces apart

Faces that share a plane flicker in game, and a small gap only moves the flicker farther away. In Bedrock 1.26.71.1 parallel faces 0.04 model units apart break up from 32 blocks and faces 0.16 apart from 48 blocks. Keep visible parallel faces at least 0.24 apart at entity scale 1. Divide by the scale for a smaller entity, since the gap shrinks with it.

Call `separateFaces(id, bones)` from `_build/depth.mjs` after the cubes are placed and before painting. It adjusts `inflate` in steps of 0.24 and keeps the upper cube on top. Pass `{block: true}` for a placed block to stay inside the block's own extents. Do not add a tiny offset per cube by hand. Leave out effects and alternate drawings that are hidden at rest, and give a drawing that swaps in over another one its own clearance. `node _build/game.mjs` reports bone names and face pairs that break these rules.

Check joints at both extremes of the motion as well. Overlap the two sides of a hinge by enough volume that a wing or limb does not open a gap when it bends.

## Large creatures

Keep every corner of a placed block between -0.875 and 1.875 blocks from the block corner. That is -22 to 22 units on X and Z and -14 to 30 on Y in the model file. Bedrock 1.26.71.1 refuses the whole geometry beyond that, even for one cube.

Keep the block scale and pixel density consistent with the rest of the pack. Use tapered segments and a few purposeful rotations to follow a wing spar, jaw, horn or mechanical shell. Check the silhouette from the front, side and three-quarter view. Preserve broad readable surfaces between details. Avoid long runs of square steps that obscure the anatomy.

When comparing a boss with a juvenile, count the physical body separately from portals, projectiles and eye overlays. Measure the resting height from the rotated corners. Check the extremes of the flight cycle and preview the icon at native resolution.

## Trace an export

For an ordinary unrotated cube in the Blockbench Bedrock exporter, the editor X interval [2, 5] becomes an exported X origin of −5 with width 3. In general use minus the far X endpoint. A pivot is a point, so negate only its X coordinate. Preserve Y and Z. When using the exporter, let it do this conversion once. Reimport a textured asymmetric test piece before hand-editing rotated or mirrored cubes.

This geometry entry fits inside the `minecraft:geometry` array. The hinge rotates about the lower edge of the bar.

```json
{
  "description": {
    "identifier": "geometry.studio.arm",
    "texture_width": 32, "texture_height": 16,
    "visible_bounds_width": 2, "visible_bounds_height": 2,
    "visible_bounds_offset": [0, 0.5, 0]
  },
  "bones": [
    {"name":"base","pivot":[0,0,0],"cubes":[{"origin":[-3,0,-2],"size":[6,2,4],"uv":[0,0]}]},
    {"name":"hinge","parent":"base","pivot":[0,2,0],
     "locators":{"tip":[0,9,0]},
     "cubes":[{"origin":[-1,2,-1],"size":[2,7,2],"uv":[21,0]}]}
  ]
}
```

## UV and visibility checks

For a W×H×D box starting at (u,v), reserve 2(W+D) columns by H+D rows. The sample uses 20×6 and 8×9 islands. Test all endpoints against the declared canvas. Switch to per-face UV when a symbol needs independent orientation. Inspect both endpoints of signed UV sizes. Stamp a different temporary corner mark on each face, inspect all six views and remove the marks. Record intentional reuse before treating overlaps as defects.

For an entity, collect the minimum and maximum transformed corner positions across the motion, including intermediate poses. In model units, use the midpoint divided by 16 as an initial visible bounds offset. Divide the larger horizontal span and the vertical span by 16 for initial width and height. Add margin and test near frustum edges. Keep collision dimensions independent. If an entire limb vanishes in every view, first inspect parent names, visibility expressions and zero scale. If only a surface vanishes, check face selection and material culling.
