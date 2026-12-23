# Harbor Walrus

An old bull walrus rules the slipway with a mooring rope and a brass bell around its neck. Brass caps guard the tips of its long tusks, and when it rears up its bellow carries across the port.

![Harbor Walrus 3d](previews/harbor_walrus-3d.png)

[Brinebound](../README.md) · [Standalone add-on](harbor_walrus.mcaddon) · [Blockbench project](harbor_walrus.bbmodel) · [PNG icon](harbor_walrus.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:harbor_walrus ~ ~ ~
/event entity @e[type=modelling:harbor_walrus,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.6 blocks across and 1.4 blocks high. The `bellow` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip breathes out one last long sigh, lets the chest sag onto the slipway and rolls the head onto its cheek until the tusks lie flat on the planks. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![harbor_walrus full animation reel](previews/harbor_walrus-all.gif)

idle → walk ×2 → bellow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/harbor_walrus-idle.gif) · 4 s · loop | [Walk](previews/harbor_walrus-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![harbor_walrus idle](previews/harbor_walrus-idle.gif) | ![harbor_walrus walk](previews/harbor_walrus-walk.gif) |

| [Bellow](previews/harbor_walrus-bellow.gif) · 2.4 s · hold | [Hit](previews/harbor_walrus-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![harbor_walrus bellow](previews/harbor_walrus-bellow.gif) | ![harbor_walrus hit](previews/harbor_walrus-hit.gif) |

[Death](previews/harbor_walrus-death.gif) · 2.6 s · hold

![harbor_walrus death](previews/harbor_walrus-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Harbor Walrus front](previews/harbor_walrus-front.png) | ![Harbor Walrus back](previews/harbor_walrus-back.png) | ![Harbor Walrus left](previews/harbor_walrus-left.png) |
| Right | Top | Bottom |
| ![Harbor Walrus right](previews/harbor_walrus-right.png) | ![Harbor Walrus top](previews/harbor_walrus-top.png) | ![Harbor Walrus bottom](previews/harbor_walrus-bottom.png) |

## Surface and silhouette

| Box UV · 240 × 108 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Harbor Walrus texture](previews/harbor_walrus-texture.png) | ![Harbor Walrus icon](previews/harbor_walrus-icon.png) |

The editable project contains 93 cubes. Inspect the [geometry](RP/models/entity/harbor_walrus.geo.json), [texture](RP/textures/entity/harbor_walrus.png), [clips](RP/animations/harbor_walrus.animation.json), [controller](RP/animation_controllers/harbor_walrus.json) and [behavior](BP/entities/harbor_walrus.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
