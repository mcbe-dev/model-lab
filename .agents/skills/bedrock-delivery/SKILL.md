---
name: bedrock-delivery
description: Validate Bedrock art exports and produce mobile-readable renders, galleries, previews and verification reports.
---

# Review and delivery

## Establish the source

Use bb_status to check the editor connection and bb_list to inventory saved projects. Inspect the selected source and verify its path before opening or editing. A saved file list cannot establish that all editor tabs are saved. Leave tabs open. If a requested edit depends on unsaved work, identify the correct tab before exporting. Keep MCP installation and service work separate.

## Verify the export

- Reopen the saved project. Check texture resolution, embedded images, cube dimensions, pivot hierarchy and animation names. If the PNG encoder changed, compare decoded RGBA pixels before diagnosing a mismatch.
- Parse JSON and check manifest dependencies, namespace IDs, geometry identifiers, asset path case, atlas keys, controller aliases, bones and locators. Check the full motion envelope. Look for accidental UV overlaps, inverted lettering, unpainted underside faces and alpha fringes.
- Run `node _build/game.mjs`. It checks bone names, the distance between parallel faces, the end of each one-shot clip and the blend setting of each controller state. Passing it does not replace the live test below.
- For Tide Lantern run `node etc/tide_lantern/check.mjs` and `node etc/tide_lantern/preview.mjs` from the root. The renderer expects axis-aligned boxes and uses pngjs from etc/github_octocat. It cannot evaluate arbitrary rotations, custom materials, transparency sorting or MoLang. Use a renderer that supports the product's actual geometry and motion for other projects.

## Compose the gallery

Set a neutral background and leave clear space around the extreme pose. Use a three-quarter view that exposes the main silhouette and important joints. Capture front, back, left, right, top and bottom orthographic views with consistent orientation. Confirm left and right against an asymmetric feature. Hide grids, selection outlines and transform handles. Keep the original pixel edges in enlarged textures and icons.

Save the images in previews/ using a shared stem and descriptive suffixes. Embed the hero first, then a compact grid of six views, a texture and icon row, and the GIF where applicable. Describe the function, dimensions, controls or commands, source path, limitations and verification status. For a texture-only product use the intended surface for the applied preview and label any demonstration fixture.

For a collection, keep the concept image at the top and call `collectionTable(members)` from `_motion/catalog.mjs`. Include every entity and block. Link the product name and embed the existing child directory's static render and full animation GIF. Repeat the static render path for products without a reel. Keep all image files in their original product directories. Keep one concept scene and a single table for all members. Do not generate cross-product montages, contact sheets or group animation GIFs.

### Complete motion reel

For every animated entity, render one continuous GIF in addition to the individual clips. Start with the summon clip when available and finish with death. Include every movement, attack, alternate stance, recovery and reaction. Sample the rig with a stable camera and blend poses at transitions. Check the playlist against both the editable project and exported animations, decode the GIF, and verify frame count and timing. Embed the reel and its playback order at the top of the animation gallery. Show fixed poses separately for stationary display products.

Use the [shared reel CLI](../../../_motion/README.md) from the repository root. Run `node _motion/reels.mjs` to regenerate all reels and refresh the galleries, or append a product name to select one renderer. Run `node _motion/reels.mjs --check` and `node check-docs.mjs` before delivery. For new rigs connect the product renderer to `renderReel` in `_motion/reel.mjs`. Reserve the space above the model for the current clip name at left, muted next name at right, local and total timers and progress bars. Keep the model in the lower viewport. Verify that short loops repeat without inserted blend frames, the amber pass count drops once per cycle to `x1`, and single-pass clips have no counter. Reuse `_motion/header.mjs` for focused multi-clip studies.

## Test and report

1. Load both packs in a clean test world. Record game build, platform, graphics mode, experiments and pack order. Check the first content log error after a fresh reload. Read every later error too: a rejected block geometry, particle or animation is missing in game while the previews still show it.
2. Compare the inventory, hotbar, character, hands, dropped item and frame where relevant. Check day and night, light and dark backgrounds, adjacent blocks and long distances. Repeat motion across several loops and interrupt it mid-state.
   - Put the creature beside its preview at the same angle. Confirm that every bone is drawn and that each limb leans the same way.
   - Look from 3, 24 and 45 blocks while the camera moves. Depth flicker appears at a distance and a single screenshot can miss it, so record video or compare several frames.
   - Slow a test copy of a clip or blend to inspect eyelid swaps, joints at both extremes and the return to idle.
3. Reproduce any defect with a single changing variable. Replace the texture with a diagnostic grid for UV issues, freeze the pose for clipping, force a single texture index for variant errors or remove optional maps for shading problems.
4. Run `node check-docs.mjs` at the root. Open the product README and inspect images at mobile width. Report exactly which offline checks and live tests ran. Include inline previews in the final response.
