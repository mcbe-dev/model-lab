# Rose Medusa

A rose that breathes light. Two tiers of petals fold over a lemon lantern, and each strong pulse closes the bloom, shoots it upward and draws its eight beaded filaments in under the bell.

![Rose Medusa 3d](previews/rose_medusa-3d.png)

[Brinebound](../README.md) · [Standalone add-on](rose_medusa.mcaddon) · [Blockbench project](rose_medusa.bbmodel) · [PNG icon](rose_medusa.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:rose_medusa ~ ~ ~
/event entity @e[type=modelling:rose_medusa,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 2.2 blocks high. The `pulse` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip gives two weakening pulses before the bell loses its tension and sinks to the seabed, where the filaments splay flat and the billowing petals drop one after another over the lantern. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.1 s

![rose_medusa full animation reel](previews/rose_medusa-all.gif)

idle → walk ×2 → pulse → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rose_medusa-idle.gif) · 4 s · loop | [Walk](previews/rose_medusa-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![rose_medusa idle](previews/rose_medusa-idle.gif) | ![rose_medusa walk](previews/rose_medusa-walk.gif) |

| [Pulse](previews/rose_medusa-pulse.gif) · 2.1 s · hold | [Hit](previews/rose_medusa-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![rose_medusa pulse](previews/rose_medusa-pulse.gif) | ![rose_medusa hit](previews/rose_medusa-hit.gif) |

[Death](previews/rose_medusa-death.gif) · 2.4 s · hold

![rose_medusa death](previews/rose_medusa-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rose Medusa front](previews/rose_medusa-front.png) | ![Rose Medusa back](previews/rose_medusa-back.png) | ![Rose Medusa left](previews/rose_medusa-left.png) |
| Right | Top | Bottom |
| ![Rose Medusa right](previews/rose_medusa-right.png) | ![Rose Medusa top](previews/rose_medusa-top.png) | ![Rose Medusa bottom](previews/rose_medusa-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 56 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Rose Medusa texture](previews/rose_medusa-texture.png) | ![Rose Medusa icon](previews/rose_medusa-icon.png) |

The editable project contains 115 cubes. Inspect the [geometry](RP/models/entity/rose_medusa.geo.json), [texture](RP/textures/entity/rose_medusa.png), [clips](RP/animations/rose_medusa.animation.json), [controller](RP/animation_controllers/rose_medusa.json) and [behavior](BP/entities/rose_medusa.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
