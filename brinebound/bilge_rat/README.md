# Bilge Rat

A bilge rat hauls a corked message bottle strapped to its back. Its round pink ears swivel while it lifts its nose to sniff the salty air.

![Bilge Rat 3d](previews/bilge_rat-3d.png)

[Brinebound](../README.md) · [Standalone add-on](bilge_rat.mcaddon) · [Blockbench project](bilge_rat.bbmodel) · [PNG icon](bilge_rat.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:bilge_rat ~ ~ ~
/event entity @e[type=modelling:bilge_rat,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.6 blocks across and 0.7 blocks high. The `sniff` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip twitches the whiskers, curls the rat up with its nose on its paws and wraps the tail around the bottle. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.55 s

![bilge_rat full animation reel](previews/bilge_rat-all.gif)

idle → walk ×3 → sniff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bilge_rat-idle.gif) · 2.6 s · loop | [Walk](previews/bilge_rat-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![bilge_rat idle](previews/bilge_rat-idle.gif) | ![bilge_rat walk](previews/bilge_rat-walk.gif) |

| [Sniff](previews/bilge_rat-sniff.gif) · 1.6 s · hold | [Hit](previews/bilge_rat-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![bilge_rat sniff](previews/bilge_rat-sniff.gif) | ![bilge_rat hit](previews/bilge_rat-hit.gif) |

[Death](previews/bilge_rat-death.gif) · 2 s · hold

![bilge_rat death](previews/bilge_rat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Bilge Rat front](previews/bilge_rat-front.png) | ![Bilge Rat back](previews/bilge_rat-back.png) | ![Bilge Rat left](previews/bilge_rat-left.png) |
| Right | Top | Bottom |
| ![Bilge Rat right](previews/bilge_rat-right.png) | ![Bilge Rat top](previews/bilge_rat-top.png) | ![Bilge Rat bottom](previews/bilge_rat-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 32 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Bilge Rat texture](previews/bilge_rat-texture.png) | ![Bilge Rat icon](previews/bilge_rat-icon.png) |

The editable project contains 30 cubes. Inspect the [geometry](RP/models/entity/bilge_rat.geo.json), [texture](RP/textures/entity/bilge_rat.png), [clips](RP/animations/bilge_rat.animation.json), [controller](RP/animation_controllers/bilge_rat.json) and [behavior](BP/entities/bilge_rat.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
