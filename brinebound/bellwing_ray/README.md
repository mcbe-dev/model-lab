# Bellwing Ray

A manta ray glides over the wreck with a ship bell hanging from its tail. Its brass-edged wings beat down in one deep stroke and the bell tolls the hour.

![Bellwing Ray 3d](previews/bellwing_ray-3d.png)

[Brinebound](../README.md) · [Standalone add-on](bellwing_ray.mcaddon) · [Blockbench project](bellwing_ray.bbmodel) · [PNG icon](bellwing_ray.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:bellwing_ray ~ ~ ~
/event entity @e[type=modelling:bellwing_ray,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.6 blocks across and 1.8 blocks high. The `toll` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip falters through two weak, uneven wingbeats, stalls and glides down onto its belly. The wings drape over the seabed from root to tip while the bell lands on its lip and tips onto its side. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.55 s

![bellwing_ray full animation reel](previews/bellwing_ray-all.gif)

idle → walk ×2 → toll → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bellwing_ray-idle.gif) · 4 s · loop | [Walk](previews/bellwing_ray-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![bellwing_ray idle](previews/bellwing_ray-idle.gif) | ![bellwing_ray walk](previews/bellwing_ray-walk.gif) |

| [Toll](previews/bellwing_ray-toll.gif) · 2.4 s · hold | [Hit](previews/bellwing_ray-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![bellwing_ray toll](previews/bellwing_ray-toll.gif) | ![bellwing_ray hit](previews/bellwing_ray-hit.gif) |

[Death](previews/bellwing_ray-death.gif) · 2.6 s · hold

![bellwing_ray death](previews/bellwing_ray-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Bellwing Ray front](previews/bellwing_ray-front.png) | ![Bellwing Ray back](previews/bellwing_ray-back.png) | ![Bellwing Ray left](previews/bellwing_ray-left.png) |
| Right | Top | Bottom |
| ![Bellwing Ray right](previews/bellwing_ray-right.png) | ![Bellwing Ray top](previews/bellwing_ray-top.png) | ![Bellwing Ray bottom](previews/bellwing_ray-bottom.png) |

## Surface and silhouette

| Box UV · 256 × 92 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Bellwing Ray texture](previews/bellwing_ray-texture.png) | ![Bellwing Ray icon](previews/bellwing_ray-icon.png) |

The editable project contains 80 cubes. Inspect the [geometry](RP/models/entity/bellwing_ray.geo.json), [texture](RP/textures/entity/bellwing_ray.png), [clips](RP/animations/bellwing_ray.animation.json), [controller](RP/animation_controllers/bellwing_ray.json) and [behavior](BP/entities/bellwing_ray.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
