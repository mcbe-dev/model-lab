---
name: bedrock-art
description: Create and deliver Minecraft Bedrock models, textures, icons, flipbooks and animation previews in this Blockbench workspace.
---

Write documentation and commit messages in English. Read the repository instructions, product README and existing sources. Identify target version, graphics mode, display contexts and the parts that move.

1. Use the full product name in snake_case. Keep related products inside their collection directory and standalone products in `etc/<product>/`. Keep the latest editable sources, packs, checks and previews together. Remove obsolete versions and comparison images.
2. Inspect Blockbench through modelling-blockbench MCP. Distinguish saved files from unsaved tabs. Leave the user's tabs open. Handle MCP development and service management in a separate session.
3. Check silhouette, pivots and UVs. Compare embedded textures with exports. Verify pack IDs, paths and bone references. The two scripts under `etc/tide_lantern/` are specific to that lantern.
4. Save a three-quarter render of the textured model and front, back, left, right, top and bottom views in previews/. Enlarge textures and icons using nearest-neighbor sampling. For flipbooks and moving animations, verify GIF frame order, timing and playback.
5. Link the directory under its theme in the root README. Lead the product README with name, features, purpose and main image. Use relative paths to embed all previews. Include source files, usage and verification status.
6. Verify links and embed enlarged textures, textured renders, separate icons and applicable GIFs in chat for mobile readers. Distinguish offline checks from game tests.

For Void Hollow, follow the [collection guide](../../../void_hollow/GUIDE.md) for the shared palette, geometry, emission mask, eye drawings, combat cues and verification.

For particle artwork across all collections and standalone products, start with [PixelFX](https://github.com/patch-gg/pixelfx). Use locator-bound Bedrock particles for flames, sparks and similar effects. Keep physical housings and wicks in the model. Follow the [particle workflow](../bedrock-motion/SKILL.md) for custom flipbooks, licensing and previews.

Read the [style guide](../../../STYLE.md) before designing or improving a block, cosmetic, item or entity. It gives cube budgets, color ramps, face painting, motion ranges and a review list for Minecraft-compatible work.

## Production skills

Use the relevant procedures below for each stage of the product.

| Stage | Work |
| --- | --- |
| [Geometry and rigging](../bedrock-geometry/SKILL.md) | Plan the silhouette, convert coordinates, place pivots and check UVs and bounds. |
| [Pixel art and materials](../bedrock-paint/SKILL.md) | Build palettes, tile surfaces, draw icons and isolate PBR channels. |
| [Pack integration](../bedrock-integration/SKILL.md) | Connect blocks, display entities, held items, armor and render variants. |
| [Motion and effects](../bedrock-motion/SKILL.md) | Animate joints, drive MoLang states, attach particles and time flipbooks and GIFs. |
| [Review and delivery](../bedrock-delivery/SKILL.md) | Check exports, frame previews and separate offline results from game tests. |
