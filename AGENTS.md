# Model Lab modeling and texture delivery

## Language and shared resources

Write all documentation and commit messages in English, including titles and body text. Keep shared guides at the repository root and project skills under `.agents/skills/`. Follow the [Bedrock art workflow](.agents/skills/bedrock-art/SKILL.md).

## Product directories

- Use the full product name in snake_case. Place members of a pack in subdirectories of the collection, such as `void_hollow/void_watcher/`. Place standalone products under `etc/<product>/`. Prefix shared tool directories with an underscore, as in `_motion/`. Keep only current sources, exports and previews. Remove obsolete versions and comparison images.
- Lead each collection README with its concept image and a table of every entity and block. Use the columns Name, Static image and Full animation GIF. Link each name to the product and embed its existing previews by relative path. When no reel exists, reuse the same static image in both columns. Do not copy preview files into the collection. Keep one concept scene and a single table for all members. Do not generate cross-product montages, contact sheets or group animation GIFs.
- Group product links by theme in the root README. Embed each theme’s existing scene by relative path and reuse existing product previews for Etc. Introduce the product in its own README.md and use relative paths to embed the previews.
- Include a textured 3D render, directional views, an enlarged texture and a separate icon when available. Include a playable GIF for each flipbook or moving animation. For every animated entity, also render a continuous full-motion GIF that plays every exported clip, including reactions and alternate states. Embed it above the individual clips in the product README with the playback order. Use the [reel tool](_motion/README.md) to reserve a header above the model with the current name on the left, muted next name on the right, elapsed times and progress bars. Repeat short looping clips for 2–5 passes in full reels. Show the remaining passes in amber beside the current name, including the active pass, down to `x1`. Omit the counter for single-pass clips. Keep focused transition studies separate. Static display entities show their fixed poses.

## Independent production workflow

Use the collection scripts for geometry, textures, animation and pack exports. Inspect and capture the result in [Model Lab](https://mcbe-dev.github.io/model-lab/). Read and write .bbmodel files directly for interchange. Do not require a desktop editor, its plugins, a bridge, an editor session or an external checkout. Preserve user edits before regenerating files.

Run `npm ci` at the repository root. Run `npm run samples` only to enable the pinned vanilla particle atlas in offline collection renders. Without it the renderers generate local particle shapes. See the [project guide](README.md) for build and verification commands.

## In-game measurements

- Use Bedrock MCP for all Minecraft navigation, input and captures. Check its state first. The game may already be in front. Never take the user's mouse or keyboard, move the desktop cursor or force focus. Use virtual gamepad input and pause if independent control is unavailable.
- Send every game command through Bedrock MCP `send_chat` with a leading slash. Never open the chat screen, type into chat or use the `chat` tool.
- Use dedicated AI-free entities in an isolated world. Fix position, facing and camera, disable automatic clip selection, and trigger one named clip at a time. Verify that the actor stays fixed without repeated teleports. Compare a stationary baseline and matched animation ticks with Model Lab and its exported GIF.
- Keep production assets unchanged during measurements. Record simulated inputs and distinguish isolated playback from production controller and AI behavior.

## Chat previews

Whenever you create or modify models or textures, embed the enlarged texture and a 3D render of the textured model in the final reply. Include a separate icon preview when available so mobile readers can review everything directly in chat.
