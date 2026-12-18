# Entity movement

Open a model for its movement previews and continuous reel.

| Model | Movement | Design |
| --- | --- | --- |
| [GitHub Octocat](../etc/github_octocat/) | Walk, run, jump | Both entity variants share an eight-arm wave. |
| [Moss Mage](../etc/moss_mage/) | Walk, run, jump | Diagonal paw pairs move independently of spell timing. Hit and death complete the reaction set. |
| [Rift Skitter](../void_hollow/rift_skitter/) | Walk, run, jump | The front and rear legs on one side step with the opposite middle leg. |
| [Hollow Sentinel](../void_hollow/hollow_sentinel/) | Walk, run | Heavy steps swing opposite the fists. The statue has no jump behavior. |
| [Gloom Moth](../void_hollow/gloom_moth/) | Fly | Faster wing beats distinguish travel from hovering. |
| [Rift Wyrm](../void_hollow/rift_wyrm/) | Fly | The wings beat while a wave travels along the tail. |
| [Eclipse Engine](../void_hollow/eclipse_engine/) | Fly | Twelve teeth orbit a suspended mechanical lens. |
| [Rift Wyrmling](../void_hollow/rift_wyrmling/) | Fly | Compact wings beat above the five tail segments. |
| [Eclipse Seed](../void_hollow/eclipse_seed/) | Fly | The small core hovers while twelve teeth orbit it. |
| [Void Watcher](../void_hollow/void_watcher/) | Glide | The core leads its four satellites. |
| [Duskcap Bun](../void_hollow/duskcap_bun/) | Walk, run, jump | Paired paws bound beneath a pair of twitching ears. |
| [Lantern Kit](../void_hollow/lantern_kit/) | Walk, run, jump | A swinging brush balances a pouncing gallop. |
| [Shardback](../void_hollow/shardback/) | Walk, run | Short diagonal steps support a heavy shell. |
| [Starfin](../void_hollow/starfin/) | Fly | A broad tail drives a slow swimming stroke. |
| [Moon Owlet](../void_hollow/moon_owlet/) | Fly | Quick wing beats follow the rise and fall of the body. |

[Tide Lantern](../etc/tide_lantern/) remains a stationary display with separate hand poses. Duskcap, Rift Cluster and Eye Reliquary are blocks.

## Playback

Ground movement starts above 0.08 m/s and stops below 0.04 m/s. Running begins at 3.8 m/s and returns to walking below 3.2 m/s. The separate thresholds keep small speed changes from repeatedly switching clips. A ground transition blends for 0.1 seconds. Airborne rigs hold their last tuck until landing or entering water. Physics supplies the height of a jump. The GIFs show the local poses on repeat.

Flight also responds to absolute vertical speed above 0.12 m/s. It returns to hover when horizontal speed drops below 0.04 m/s and vertical speed below 0.06 m/s. Flight transitions blend for 0.18 seconds. The thirteen Void Hollow rigs remain animation studies. Their movement clips respond to displacement and can be played directly in Blockbench. No pathfinding or attack AI was added.

## Death and summoning

Octocat and Moss Mage tip over at full size. Each Void Hollow creature uses a sequence of pixel drawings to close its central eye from above and below in straight horizontal rows. The pupil contracts during closure and expands on arrival. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. On death the markings flicker three times and fade before it sinks through a portal. The Watcher rolls onto its side before the core and four satellites drop below the surface. Use the modelling:death event to allow the full 2.4 seconds for regular creatures and 3.2 seconds for bosses and their young. Use a solid floor to hide the part of the body below the surface. See the [Void Hollow gallery](../void_hollow/) for each crossing.

## Continuous animation reels

![Void Watcher full reel](../void_hollow/void_watcher/previews/void_watcher-all.gif)

The [reel CLI](reels.mjs) renders every animated product with its own camera and pose sampler. Install dependencies with `npm ci` at the repository root. The [Watcher](../void_hollow/void_watcher/) also needs its verified offline particle cache. Run these commands from the repository root after rebuilding model exports.

| Command | Result |
| --- | --- |
| `node _motion/reels.mjs` | Render all full reels and refresh product galleries. |
| `node _motion/reels.mjs void_watcher` | Run only the selected renderer. Products sharing a renderer rebuild together. |
| `node _motion/reels.mjs --check` | Decode each frame and verify names, segment timing, progress bars, repeat mode, clip coverage and README embeds. |

The [playlist](reel.mjs) plays at 20 fps. Looping clips shorter than two seconds repeat for roughly 2.5 seconds. Divide 2.5 by the clip duration, round to the nearest whole pass and clamp the result to 2–5. A 0.5-second run plays five times and a 0.8-second walk plays three times. Longer loops, one-shot actions and held poses play once. A three-frame pose blend precedes each subsequent action. Repeated passes play back to back without a blend or pause. The final pose holds for six frames before the GIF repeats. These transitions are an offline review sequence. The in-game controllers remain event driven.

The [header](header.mjs) adds space above the camera. The bright name at left identifies the current clip. An amber counter beside the current name shows the passes left, including the one playing. It counts down from the initial value to `x1` and disappears for single-pass clips. The muted name at right shows the next clip, wrapping to the first on the last segment. The mint timer and bar span all passes and include the current segment's blend or hold. The second timer and segmented violet bar show the entire reel. Times are in seconds.

For a new rig, put `render.mjs` in its product directory or collection. Call `renderReel(gifenc, file, clips, sample, draw)` with the output path `previews/<id>-all.gif`, exported clips keyed by short name, a fresh pose for each `sample(key, seconds)` and an RGBA image from `draw(pose, key, seconds)`. Keep camera framing fixed and allow space for projectiles. Support the `--reels-only` renderer flag to skip unrelated stills and individual GIFs. For a focused multi-clip study, use `schedule` with the controller timeline and apply `header` to each frame before encoding.

## Product galleries

Run `node _motion/catalog.mjs` from the repository root after rebuilding the previews. It refreshes each marked gallery from the saved Blockbench timeline, including clip lengths and playback modes. Run `node void_hollow/docs.mjs` to refresh the collection as well. The root `node check-docs.mjs` check compares the galleries with the saved and exported clips.

## Model and animation optimization

After rebuilding products and before compressing PNGs, run `npm ci` once for the shared dependencies. Run `node optimize-models.mjs` at the repository root to preview changes to tracked files. Add `--write` to apply them. Run the product tests after optimization.

The optimizer compacts generated JSON, updates matching add-on entries and removes redundant interior keys from matching linear Blockbench and Bedrock tracks. It checks the original key times and interval midpoints within 1e-9 per component. It retains endpoints, expression tracks and designated beam and projectile keys. The optimizer also stores inactive Void Hollow effect scales as constant vectors and tightens six Brinebound visibility boxes using conservative joint radii. The only geometry removal is a reviewed cube inside Lantern Maw's opaque body. Keeping its atlas slot during painting preserves texture coordinates and element IDs.

## Lossless GIF compression

Install Gifsicle (tested with 1.93) on PATH or set `GIFSICLE` to its executable. Run `npm ci` for the shared GIF decoder. After rendering, run `node optimize-gif.mjs` at the repository root for all Git-tracked GIFs, or append individual repository-relative GIF paths. Stage new files first.

Gifsicle can combine consecutive identical frames by adding their delays. The optimizer checks dimensions, loop count and total duration, then compares composited RGBA pixels at every 50 ms tick. Both timelines must use positive delays divisible by 50 ms. It accepts only smaller results and skips transparent starting canvases and disposal modes requiring background or previous-frame restoration. Run `node _motion/reels.mjs --check` after compression.

## Verification

Keep [gaits.mjs](gaits.mjs) beside the product directories when rebuilding from source. The exported add-ons and Blockbench files are self-contained. After running `npm ci` at the root, run `node _motion/check.mjs` from the repository root. The checks evaluate exported movement transitions with simulated queries, compare clip metadata and verify loop endpoints. They do not emulate Bedrock physics. Run each product's own tests for pack and preview checks.
