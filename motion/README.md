# Entity movement

![Walk and flight loops](previews/movement.gif)

Read each row from left to right. The GIF covers 4.8 seconds at 20 frames per second. Open each gallery for individual runs, jumps, combat clips and side views.

| Model | Movement | Design |
| --- | --- | --- |
| [GitHub Octocat](../github_octocat/) | Walk, run, jump | Both entity variants share an eight-arm wave. |
| [Moss Mage](../moss_mage/) | Walk, run, jump | Diagonal paw pairs move independently of spell timing. Hit and death complete the reaction set. |
| [Rift Skitter](../rift_skitter/) | Walk, run, jump | The front and rear legs on one side step with the opposite middle leg. |
| [Hollow Sentinel](../hollow_sentinel/) | Walk, run | Heavy steps swing opposite the fists. The statue has no jump behavior. |
| [Gloom Moth](../gloom_moth/) | Fly | Faster wing beats distinguish travel from hovering. |
| [Void Watcher](../void_watcher/) | Glide | The core leads its four satellites. |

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

## Product galleries

Run `node motion/catalog.mjs` from the repository root after rebuilding the previews. It refreshes each marked gallery from the saved Blockbench timeline, including clip lengths and playback modes. Run `node void_hollow/docs.mjs` to refresh the collection as well. The root `node check-docs.mjs` check compares the galleries with the saved and exported clips.

## Verification

Keep [gaits.mjs](gaits.mjs) beside the product directories when rebuilding from source. The exported add-ons and Blockbench files are self-contained. After installing the dependencies in [GitHub Octocat](../github_octocat/), run `node motion/check.mjs` and `node motion/gallery.mjs` from the repository root. The checks evaluate exported movement transitions with simulated queries, compare clip metadata and verify loop endpoints. They do not emulate Bedrock physics. Run each product's own tests for pack and preview checks.
