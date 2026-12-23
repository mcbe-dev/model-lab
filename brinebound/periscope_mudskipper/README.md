# Periscope Mudskipper

A mudskipper keeps watch over the tide pool through two bronze periscopes that turn on their own. It rows ashore on its fins, and a good view is worth a high hop with the sail wide open.

![Periscope Mudskipper 3d](previews/periscope_mudskipper-3d.png)

[Brinebound](../README.md) · [Standalone add-on](periscope_mudskipper.mcaddon) · [Blockbench project](periscope_mudskipper.bbmodel) · [PNG icon](periscope_mudskipper.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:periscope_mudskipper ~ ~ ~
/event entity @e[type=modelling:periscope_mudskipper,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 1.05 blocks high. The `hop` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip gives two flops, each weaker than the last, then the mudskipper tips onto its side with its arms spread, the sail folds and the eyes close. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.95 s

![periscope_mudskipper full animation reel](previews/periscope_mudskipper-all.gif)

idle → walk ×3 → hop → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/periscope_mudskipper-idle.gif) · 4 s · loop | [Walk](previews/periscope_mudskipper-walk.gif) · 0.95 s · loop |
|:---:|:---:|
| ![periscope_mudskipper idle](previews/periscope_mudskipper-idle.gif) | ![periscope_mudskipper walk](previews/periscope_mudskipper-walk.gif) |

| [Hop](previews/periscope_mudskipper-hop.gif) · 2.4 s · hold | [Hit](previews/periscope_mudskipper-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![periscope_mudskipper hop](previews/periscope_mudskipper-hop.gif) | ![periscope_mudskipper hit](previews/periscope_mudskipper-hit.gif) |

[Death](previews/periscope_mudskipper-death.gif) · 2.4 s · hold

![periscope_mudskipper death](previews/periscope_mudskipper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Periscope Mudskipper front](previews/periscope_mudskipper-front.png) | ![Periscope Mudskipper back](previews/periscope_mudskipper-back.png) | ![Periscope Mudskipper left](previews/periscope_mudskipper-left.png) |
| Right | Top | Bottom |
| ![Periscope Mudskipper right](previews/periscope_mudskipper-right.png) | ![Periscope Mudskipper top](previews/periscope_mudskipper-top.png) | ![Periscope Mudskipper bottom](previews/periscope_mudskipper-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Periscope Mudskipper texture](previews/periscope_mudskipper-texture.png) | ![Periscope Mudskipper icon](previews/periscope_mudskipper-icon.png) |

The editable project contains 76 cubes. Inspect the [geometry](RP/models/entity/periscope_mudskipper.geo.json), [texture](RP/textures/entity/periscope_mudskipper.png), [clips](RP/animations/periscope_mudskipper.animation.json), [controller](RP/animation_controllers/periscope_mudskipper.json) and [behavior](BP/entities/periscope_mudskipper.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
