# Galley Cat

A grey tabby keeps the galley free of mice in a sailor collar and a red neckerchief. When it wakes from a nap it stretches its front paws far forward with the tail held high.

![Galley Cat 3d](previews/galley_cat-3d.png)

[Brinebound](../README.md) · [Standalone add-on](galley_cat.mcaddon) · [Blockbench project](galley_cat.bbmodel) · [PNG icon](galley_cat.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:galley_cat ~ ~ ~
/event entity @e[type=modelling:galley_cat,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.6 blocks across and 0.9 blocks high. The `stretch` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip arches the back, lowers the cat onto its belly and curls the tail around its paws with the ears laid flat. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.75 s

![galley_cat full animation reel](previews/galley_cat-all.gif)

idle → walk ×3 → stretch → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/galley_cat-idle.gif) · 2.6 s · loop | [Walk](previews/galley_cat-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![galley_cat idle](previews/galley_cat-idle.gif) | ![galley_cat walk](previews/galley_cat-walk.gif) |

| [Stretch](previews/galley_cat-stretch.gif) · 1.6 s · hold | [Hit](previews/galley_cat-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![galley_cat stretch](previews/galley_cat-stretch.gif) | ![galley_cat hit](previews/galley_cat-hit.gif) |

[Death](previews/galley_cat-death.gif) · 2.2 s · hold

![galley_cat death](previews/galley_cat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Galley Cat front](previews/galley_cat-front.png) | ![Galley Cat back](previews/galley_cat-back.png) | ![Galley Cat left](previews/galley_cat-left.png) |
| Right | Top | Bottom |
| ![Galley Cat right](previews/galley_cat-right.png) | ![Galley Cat top](previews/galley_cat-top.png) | ![Galley Cat bottom](previews/galley_cat-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Galley Cat texture](previews/galley_cat-texture.png) | ![Galley Cat icon](previews/galley_cat-icon.png) |

The editable project contains 31 cubes. Inspect the [geometry](RP/models/entity/galley_cat.geo.json), [texture](RP/textures/entity/galley_cat.png), [clips](RP/animations/galley_cat.animation.json), [controller](RP/animation_controllers/galley_cat.json) and [behavior](BP/entities/galley_cat.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
