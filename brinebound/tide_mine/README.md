# Tide Mine

A grumpy old mine that snapped its mooring and still watches the channel through one barred eye. When its wheel winds up, eleven copper plungers punch out click by click.

![Tide Mine 3d](previews/tide_mine-3d.png)

[Brinebound](../README.md) · [Standalone add-on](tide_mine.mcaddon) · [Blockbench project](tide_mine.bbmodel) · [PNG icon](tide_mine.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:tide_mine ~ ~ ~
/event entity @e[type=modelling:tide_mine,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.2 blocks across and 2.5 blocks high. The `arm` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip lets the wheel run down and the plungers sag back, drops the mine onto the seabed with a heavy bounce, rolls it onto its side beside its piled chain and shuts the eye. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![tide_mine full animation reel](previews/tide_mine-all.gif)

idle → walk → arm → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tide_mine-idle.gif) · 3.6 s · loop | [Walk](previews/tide_mine-walk.gif) · 2.4 s · loop |
|:---:|:---:|
| ![tide_mine idle](previews/tide_mine-idle.gif) | ![tide_mine walk](previews/tide_mine-walk.gif) |

| [Arm](previews/tide_mine-arm.gif) · 2.3 s · hold | [Hit](previews/tide_mine-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![tide_mine arm](previews/tide_mine-arm.gif) | ![tide_mine hit](previews/tide_mine-hit.gif) |

[Death](previews/tide_mine-death.gif) · 2.6 s · hold

![tide_mine death](previews/tide_mine-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Tide Mine front](previews/tide_mine-front.png) | ![Tide Mine back](previews/tide_mine-back.png) | ![Tide Mine left](previews/tide_mine-left.png) |
| Right | Top | Bottom |
| ![Tide Mine right](previews/tide_mine-right.png) | ![Tide Mine top](previews/tide_mine-top.png) | ![Tide Mine bottom](previews/tide_mine-bottom.png) |

## Surface and silhouette

| Box UV · 208 × 136 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Tide Mine texture](previews/tide_mine-texture.png) | ![Tide Mine icon](previews/tide_mine-icon.png) |

The editable project contains 118 cubes. Inspect the [geometry](RP/models/entity/tide_mine.geo.json), [texture](RP/textures/entity/tide_mine.png), [clips](RP/animations/tide_mine.animation.json), [controller](RP/animation_controllers/tide_mine.json) and [behavior](BP/entities/tide_mine.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
