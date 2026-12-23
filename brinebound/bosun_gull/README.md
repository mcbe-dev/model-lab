# Bosun Gull

A herring gull serves as the crew's bosun in a navy cap, with a brass pipe on a cord around its neck. It struts the deck with a thrusting head and throws its hooked bill open to call the watch.

![Bosun Gull 3d](previews/bosun_gull-3d.png)

[Brinebound](../README.md) · [Standalone add-on](bosun_gull.mcaddon) · [Blockbench project](bosun_gull.bbmodel) · [PNG icon](bosun_gull.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:bosun_gull ~ ~ ~
/event entity @e[type=modelling:bosun_gull,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.8 blocks across and 1.6 blocks high. The `call` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip reels with drooping wings, folds the legs and sinks the gull onto its breast with its head on the planks and the cap slipping over one eye. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![bosun_gull full animation reel](previews/bosun_gull-all.gif)

idle → walk ×4 → call → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bosun_gull-idle.gif) · 4 s · loop | [Walk](previews/bosun_gull-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![bosun_gull idle](previews/bosun_gull-idle.gif) | ![bosun_gull walk](previews/bosun_gull-walk.gif) |

| [Call](previews/bosun_gull-call.gif) · 2.4 s · hold | [Hit](previews/bosun_gull-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bosun_gull call](previews/bosun_gull-call.gif) | ![bosun_gull hit](previews/bosun_gull-hit.gif) |

[Death](previews/bosun_gull-death.gif) · 2.4 s · hold

![bosun_gull death](previews/bosun_gull-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Bosun Gull front](previews/bosun_gull-front.png) | ![Bosun Gull back](previews/bosun_gull-back.png) | ![Bosun Gull left](previews/bosun_gull-left.png) |
| Right | Top | Bottom |
| ![Bosun Gull right](previews/bosun_gull-right.png) | ![Bosun Gull top](previews/bosun_gull-top.png) | ![Bosun Gull bottom](previews/bosun_gull-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 92 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Bosun Gull texture](previews/bosun_gull-texture.png) | ![Bosun Gull icon](previews/bosun_gull-icon.png) |

The editable project contains 77 cubes. Inspect the [geometry](RP/models/entity/bosun_gull.geo.json), [texture](RP/textures/entity/bosun_gull.png), [clips](RP/animations/bosun_gull.animation.json), [controller](RP/animation_controllers/bosun_gull.json) and [behavior](BP/entities/bosun_gull.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
