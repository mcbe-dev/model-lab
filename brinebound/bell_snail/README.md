# Bell Snail

A sea snail wears a bronze diving bell for a shell and keeps the lamps behind its portholes lit. When startled it pulls in and lets the bell drop, then checks the quay with one eye at a time.

![Bell Snail 3d](previews/bell_snail-3d.png)

[Brinebound](../README.md) · [Standalone add-on](bell_snail.mcaddon) · [Blockbench project](bell_snail.bbmodel) · [PNG icon](bell_snail.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:bell_snail ~ ~ ~
/event entity @e[type=modelling:bell_snail,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.95 blocks across and 1.15 blocks high. The `hide` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip sways twice, tips the diving bell off the back onto its side and lets the neck, the foot and both eyestalks sink limp onto the floor. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.5 s

![bell_snail full animation reel](previews/bell_snail-all.gif)

idle → walk ×2 → hide → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bell_snail-idle.gif) · 4 s · loop | [Walk](previews/bell_snail-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![bell_snail idle](previews/bell_snail-idle.gif) | ![bell_snail walk](previews/bell_snail-walk.gif) |

| [Hide](previews/bell_snail-hide.gif) · 2.4 s · hold | [Hit](previews/bell_snail-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bell_snail hide](previews/bell_snail-hide.gif) | ![bell_snail hit](previews/bell_snail-hit.gif) |

[Death](previews/bell_snail-death.gif) · 2.6 s · hold

![bell_snail death](previews/bell_snail-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Bell Snail front](previews/bell_snail-front.png) | ![Bell Snail back](previews/bell_snail-back.png) | ![Bell Snail left](previews/bell_snail-left.png) |
| Right | Top | Bottom |
| ![Bell Snail right](previews/bell_snail-right.png) | ![Bell Snail top](previews/bell_snail-top.png) | ![Bell Snail bottom](previews/bell_snail-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Bell Snail texture](previews/bell_snail-texture.png) | ![Bell Snail icon](previews/bell_snail-icon.png) |

The editable project contains 95 cubes. Inspect the [geometry](RP/models/entity/bell_snail.geo.json), [texture](RP/textures/entity/bell_snail.png), [clips](RP/animations/bell_snail.animation.json), [controller](RP/animation_controllers/bell_snail.json) and [behavior](BP/entities/bell_snail.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
