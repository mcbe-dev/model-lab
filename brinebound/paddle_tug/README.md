# Paddle Tug

A harbor tug that came ashore on its own paddle wheels. It rolls along the quay at a steady clip and gives a cheerful toot from its funnel whenever it passes another boat.

![Paddle Tug 3d](previews/paddle_tug-3d.png)

[Brinebound](../README.md) · [Standalone add-on](paddle_tug.mcaddon) · [Blockbench project](paddle_tug.bbmodel) · [PNG icon](paddle_tug.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:paddle_tug ~ ~ ~
/event entity @e[type=modelling:paddle_tug,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.2 blocks across and 1.8 blocks high. The `toot` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The hull rides on springs above two paddle wheels and two keel rollers. A paddle wheel makes one turn per travel loop and a keel roller three, so both rims keep the pace of the ground. The death clip sputters out one last weak toot and throws the starboard paddle wheel off its shaft. The wheel falls flat on the quay and the tug drops onto that paddle box, where it leans on its keel rollers while the other wheel spins down in the air. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![paddle_tug full animation reel](previews/paddle_tug-all.gif)

idle → walk ×2 → toot → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/paddle_tug-idle.gif) · 2.8 s · loop | [Walk](previews/paddle_tug-walk.gif) · 1.5 s · loop |
|:---:|:---:|
| ![paddle_tug idle](previews/paddle_tug-idle.gif) | ![paddle_tug walk](previews/paddle_tug-walk.gif) |

| [Toot](previews/paddle_tug-toot.gif) · 2.6 s · hold | [Hit](previews/paddle_tug-hit.gif) · 0.6 s · hold |
|:---:|:---:|
| ![paddle_tug toot](previews/paddle_tug-toot.gif) | ![paddle_tug hit](previews/paddle_tug-hit.gif) |

[Death](previews/paddle_tug-death.gif) · 2.8 s · hold

![paddle_tug death](previews/paddle_tug-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Paddle Tug front](previews/paddle_tug-front.png) | ![Paddle Tug back](previews/paddle_tug-back.png) | ![Paddle Tug left](previews/paddle_tug-left.png) |
| Right | Top | Bottom |
| ![Paddle Tug right](previews/paddle_tug-right.png) | ![Paddle Tug top](previews/paddle_tug-top.png) | ![Paddle Tug bottom](previews/paddle_tug-bottom.png) |

## Surface and silhouette

| Box UV · 176 × 76 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Paddle Tug texture](previews/paddle_tug-texture.png) | ![Paddle Tug icon](previews/paddle_tug-icon.png) |

The editable project contains 104 cubes. Inspect the [geometry](RP/models/entity/paddle_tug.geo.json), [texture](RP/textures/entity/paddle_tug.png), [clips](RP/animations/paddle_tug.animation.json), [controller](RP/animation_controllers/paddle_tug.json) and [behavior](BP/entities/paddle_tug.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
