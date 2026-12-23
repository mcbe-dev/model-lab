# Penny Squid

The smallest courier wears a patinated thimble for a helmet and delivers one penny at a time. Its striped arms fan out and tuck under the visor for a jet hop.

![Penny Squid 3d](previews/penny_squid-3d.png)

[Brinebound](../README.md) · [Standalone add-on](penny_squid.mcaddon) · [Blockbench project](penny_squid.bbmodel) · [PNG icon](penny_squid.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:penny_squid ~ ~ ~
/event entity @e[type=modelling:penny_squid,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.66 blocks across and 1.5 blocks high. The `jet` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip sputters through half a jet, tips the squid over and rolls its thimble to a stop with the arms limp and the penny flat on the floor. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.1 s

![penny_squid full animation reel](previews/penny_squid-all.gif)

idle → walk ×2 → jet → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/penny_squid-idle.gif) · 3.6 s · loop | [Walk](previews/penny_squid-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![penny_squid idle](previews/penny_squid-idle.gif) | ![penny_squid walk](previews/penny_squid-walk.gif) |

| [Jet](previews/penny_squid-jet.gif) · 1.8 s · hold | [Hit](previews/penny_squid-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![penny_squid jet](previews/penny_squid-jet.gif) | ![penny_squid hit](previews/penny_squid-hit.gif) |

[Death](previews/penny_squid-death.gif) · 2.5 s · hold

![penny_squid death](previews/penny_squid-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Penny Squid front](previews/penny_squid-front.png) | ![Penny Squid back](previews/penny_squid-back.png) | ![Penny Squid left](previews/penny_squid-left.png) |
| Right | Top | Bottom |
| ![Penny Squid right](previews/penny_squid-right.png) | ![Penny Squid top](previews/penny_squid-top.png) | ![Penny Squid bottom](previews/penny_squid-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 108 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Penny Squid texture](previews/penny_squid-texture.png) | ![Penny Squid icon](previews/penny_squid-icon.png) |

The editable project contains 63 cubes. Inspect the [geometry](RP/models/entity/penny_squid.geo.json), [texture](RP/textures/entity/penny_squid.png), [clips](RP/animations/penny_squid.animation.json), [controller](RP/animation_controllers/penny_squid.json) and [behavior](BP/entities/penny_squid.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
