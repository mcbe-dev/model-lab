# Entity movement

![Walk and flight loops](previews/movement.gif)

Read each row from left to right. The GIF covers 4.8 seconds at 20 frames per second. Open each gallery for individual runs, jumps, combat clips and side views.

| Model | Movement | Design |
| --- | --- | --- |
| [GitHub Octocat](../github_octocat/) | Walk, run, jump | Both entity variants share an eight-arm wave. |
| [Moss Mage](../moss_mage/) | Walk, run, jump | Diagonal paw pairs move independently of spell timing. Hit and death complete the reaction set. |
| [Rift Skitter](../void_hollow/rift_skitter/) | Walk, run, jump | The front and rear legs on one side step with the opposite middle leg. |
| [Hollow Sentinel](../void_hollow/hollow_sentinel/) | Walk, run | Heavy steps swing opposite the fists. The statue has no jump behavior. |
| [Gloom Moth](../void_hollow/gloom_moth/) | Fly | Faster wing beats distinguish travel from hovering. |
| [Void Watcher](../void_hollow/void_watcher/) | Glide | The core leads its four satellites. |

[Tide Lantern](../tide_lantern/) remains a stationary display with separate hand poses. Duskcap, Rift Cluster and Eye Reliquary are blocks.

## Playback

Ground movement starts above 0.08 m/s and stops below 0.04 m/s. Running begins at 3.8 m/s and returns to walking below 3.2 m/s. The separate thresholds keep small speed changes from repeatedly switching clips. A ground transition blends for 0.1 seconds. Airborne rigs hold their last tuck until landing or entering water. Physics supplies the height of a jump. The GIFs show the local poses on repeat.

Flight also responds to absolute vertical speed above 0.12 m/s. It returns to hover when horizontal speed drops below 0.04 m/s and vertical speed below 0.06 m/s. Flight transitions blend for 0.18 seconds. The four Void creatures remain animation studies. Their movement clips respond to displacement and can be played directly in Blockbench. No pathfinding or attack AI was added.

## Death and summoning

![Full-size falls and portal returns](previews/death.gif)

Octocat and Moss Mage tip over as rigid bodies. The Watcher loses its hovering support after the iris cracks. The same fracture sequence extinguishes the markings on the three other creatures. The three Void Hollow creatures pass below a rotating portal. Use a solid floor for the same occlusion as the preview. See [their joint animation](../void_hollow/previews/portals.gif) for the reverse crossing on summon.

## Review sheets

![Textured models](previews/3d.png)

![Enlarged pixel atlases](previews/texture.png)

![Separate icons](previews/icon.png)

## Continuous animation reels

![Void Watcher full reel](../void_hollow/void_watcher/previews/void_watcher-all.gif)

The [reel CLI](reels.mjs) renders every animated product with its own camera and pose sampler. Install dependencies with `npm ci` in each renderer directory. The [Watcher](../void_hollow/void_watcher/) also needs its verified offline particle cache. Run these commands from the repository root after rebuilding model exports.

| Command | Result |
| --- | --- |
| `node motion/reels.mjs` | Render all full reels and refresh product galleries. |
| `node motion/reels.mjs void_watcher` | Run only the selected renderer. Products sharing a renderer rebuild together. |
| `node motion/reels.mjs --check` | Decode each frame and verify names, segment timing, progress bars, repeat mode, clip coverage and README embeds. |

The [playlist](reel.mjs) plays at 20 fps. Looping clips shorter than two seconds repeat for roughly 2.5 seconds. Divide 2.5 by the clip duration, round to the nearest whole pass and clamp the result to 2–5. A 0.5-second run plays five times and a 0.8-second walk plays three times. Longer loops, one-shot actions and held poses play once. A three-frame pose blend precedes each subsequent action. Repeated passes play back to back without a blend or pause. The final pose holds for six frames before the GIF repeats. These transitions are an offline review sequence. The in-game controllers remain event driven.

The [header](header.mjs) adds space above the camera. The bright name at left identifies the current clip. An amber counter beside the current name shows the passes left, including the one playing. It counts down from the initial value to `x1` and disappears for single-pass clips. The muted name at right shows the next clip, wrapping to the first on the last segment. The mint timer and bar span all passes and include the current segment's blend or hold. The second timer and segmented violet bar show the entire reel. Times are in seconds.

For a new rig, put `render.mjs` in its product directory or collection. Call `renderReel(gifenc, file, clips, sample, draw)` with the output path `previews/<id>-all.gif`, exported clips keyed by short name, a fresh pose for each `sample(key, seconds)` and an RGBA image from `draw(pose, key, seconds)`. Keep camera framing fixed and allow space for projectiles. Support the `--reels-only` renderer flag to skip unrelated stills and individual GIFs. For a focused multi-clip study, use `schedule` with the controller timeline and apply `header` to each frame before encoding.

## Product galleries

Run `node motion/catalog.mjs` from the repository root after rebuilding the previews. It refreshes each marked gallery from the saved Blockbench timeline, including clip lengths and playback modes. Run `node void_hollow/docs.mjs` to refresh the collection as well. The root `node check-docs.mjs` check compares the galleries with the saved and exported clips.

## Verification

Keep [gaits.mjs](gaits.mjs) beside the product directories when rebuilding from source. The exported add-ons and Blockbench files are self-contained. After installing the dependencies in [GitHub Octocat](../github_octocat/), run `node motion/check.mjs` and `node motion/gallery.mjs` from the repository root. The checks evaluate exported movement transitions with simulated queries, compare clip metadata and verify loop endpoints. They do not emulate Bedrock physics. Run each product's own tests for pack and preview checks.
