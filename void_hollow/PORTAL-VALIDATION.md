# Void Hollow portal validation

Measured on Minecraft for Windows 1.26.71.1 with Bedrock MCP and local Chrome. The [build guide](GUIDE.md) explains the two folded time maps and the three drawing passes.

The silhouette scores below predate integration with the general RenderDragon controller runner. The integration reran screen and export checks for all 39 rigs using the new runner.

## Protocol

- Use an AI-free actor with a held animation and a matching mask clock. Keep the energy level and turn off particle events for silhouette comparison. Use one third scale on Eclipse Seed and Rift Wyrmling. Keep the original controller as a control.
- Capture front, side, rear, 30 and 60 degrees above and below, and a close view from under the plane. Use a 60 degree vertical field of view and a 640 × 352 capture. Aim 0.01 blocks above the floor. Use 5 blocks of distance, or 9.75 for adult bosses. The close camera is 0.7 blocks below the floor and 2.19 blocks forward.
- Hold summon at the start, halfway and the end. Hold death at the start, 60 percent, 2.1 seconds and the end. Gloom Toad instead uses 0.625 and 1.525 seconds for its middle poses. Earlier hidden-sheet endpoints were reused only when the endpoint transforms matched. Replace all eight views of a pose when a capture includes an idle prompt.
- Compare the two middle poses against the same camera and energy stage in Chrome. Use the regular WebGL canvas, a four-sample target and a separate mathematical plane applied to the body only. The plane is a test reference. It never replaces the mask in the viewer.
- Count foreground samples against lime concrete. Mode 1 uses green below 1.25 times red or 1.2 times blue. Mode 2 uses nonzero blue because reflected light makes some parts green, and all empty endpoints have zero blue. Chrome uses nonblack samples. IoU divides intersection area by union area. The score includes portal effects and excludes particles. It cannot establish color fidelity.

## Results

Each graphics mode covers 39 actors, seven held poses and eight cameras. The 624 matched samples per mode cover two poses per actor. The 97 percent target is a goal for individual views. A high median alone does not establish that every view passed.

| Comparison | Median IoU | Samples at or above 97% | Lowest IoU |
| --- | ---: | ---: | --- |
| Standard vs WebGL | 98.01% | 374 / 624 | 66.47% (prism_beetle-s1-back) |
| Vibrant Visuals vs WebGL | 97.02% | 319 / 624 | 68.88% (prism_beetle-s1-back) |
| Standard vs plane | 97.96% | 380 / 624 | 60.33% (prism_beetle-s1-side) |
| Vibrant Visuals vs plane | 96.96% | 305 / 624 | 64.44% (prism_beetle-s1-side) |
| WebGL vs plane | 99.97% | 516 / 624 | 81.66% (lantern_kit-s1-side) |

Each row below reports the median over 16 views.

| Actor | Standard vs web | Vibrant Visuals vs web | Standard vs plane | Web vs plane |
| --- | ---: | ---: | ---: | ---: |
| basalt_crab | 97.66% | 96.90% | 97.43% | 99.64% |
| basalt_hound | 97.56% | 96.76% | 97.55% | 99.99% |
| crater_pug | 97.71% | 96.75% | 97.69% | 99.98% |
| crystal_dragonfly | 97.70% | 96.82% | 97.70% | 100.00% |
| crystal_snail | 97.00% | 96.01% | 97.00% | 99.99% |
| dusk_dachshund | 97.63% | 97.06% | 97.70% | 100.00% |
| duskcap_bun | 97.89% | 97.16% | 97.89% | 99.99% |
| duskmoss_mower | 97.41% | 96.69% | 96.63% | 98.74% |
| eclipse_lynx | 97.76% | 96.83% | 97.76% | 99.99% |
| geode_auger | 97.59% | 97.05% | 97.59% | 99.99% |
| geode_corgi | 97.56% | 96.71% | 97.56% | 100.00% |
| gloom_moth | 98.48% | 97.54% | 98.48% | 99.99% |
| gloom_toad | 97.54% | 96.41% | 97.53% | 99.98% |
| gyre_top | 98.25% | 97.38% | 98.25% | 99.98% |
| halo_beacon | 98.16% | 97.24% | 98.10% | 99.89% |
| hollow_bat | 98.22% | 97.21% | 98.22% | 100.00% |
| hollow_sentinel | 98.37% | 98.05% | 98.09% | 99.06% |
| lamp_unicycle | 98.22% | 97.41% | 98.22% | 99.98% |
| lantern_kit | 97.94% | 97.13% | 97.65% | 99.20% |
| lens_copter | 98.35% | 97.36% | 98.31% | 99.96% |
| moon_owlet | 98.57% | 97.54% | 98.56% | 100.00% |
| moss_ram | 97.88% | 97.02% | 98.19% | 99.98% |
| prism_beetle | 97.03% | 96.58% | 96.80% | 99.80% |
| quill_hedgehog | 97.02% | 96.22% | 97.11% | 99.95% |
| rift_heron | 98.08% | 97.15% | 97.94% | 99.96% |
| rift_newt | 97.76% | 97.03% | 97.83% | 99.98% |
| rift_skitter | 97.44% | 96.73% | 97.34% | 99.76% |
| shard_crow | 97.62% | 96.60% | 97.63% | 99.94% |
| shard_stag | 98.04% | 97.24% | 98.03% | 100.00% |
| shardback | 97.58% | 96.74% | 97.58% | 99.99% |
| star_jelly | 97.43% | 96.47% | 97.43% | 100.00% |
| starfin | 98.05% | 97.41% | 98.05% | 99.98% |
| veil_ray | 98.46% | 97.25% | 98.46% | 100.00% |
| void_mole | 97.22% | 96.36% | 97.20% | 99.98% |
| void_watcher | 97.13% | 97.83% | 97.16% | 99.89% |
| eclipse_engine | 99.11% | 98.54% | 99.08% | 99.98% |
| eclipse_seed | 97.36% | 96.93% | 97.35% | 99.98% |
| rift_wyrm | 99.34% | 98.82% | 99.34% | 100.00% |
| rift_wyrmling | 98.61% | 97.57% | 98.61% | 100.00% |

## Limits

The restarted client returned zero matching lines from its session content log through Bedrock MCP. In Chrome, Gloom Toad closed on the final exported death GIF frame. The automated per-model comparisons read the canvas and multisampled target before encoding. They do not compare every encoded GIF pixel to a game capture.

Both modes showed an empty silhouette at summon start and the held death endpoint. A held endpoint does not test actual removal. The live trials used the shipped behavior components, damage during summon and the death event. Timings are relative to command submission. These discrete captures cannot rule out a one-frame flash or confirm identical knockback on every actor.

The two maps encode one crossing per texel. Rotation, repeated crossings and time quantization still leave visible errors. In 55 of 351 horizontal standard captures at mid-summon, mid-death and 2.1 seconds, foreground extended past a two-row tolerance. The furthest was ten rows below center on Gyre Top. Edge-on portal sheets also change coverage with antialiasing. Camera alignment, color segmentation and downsampling contribute to the differences.

Overlap checks used Gloom Toad, another actor and glass. They do not establish noninterference for every other actor, particle and material. Chrome verifies draw order for cutout, blended and additive sprites. It does not validate the game shader. Mobile, console, ray tracing and GPU memory use were not measured.
