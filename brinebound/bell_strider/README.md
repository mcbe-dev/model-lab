# Bell Strider

An old diving bell that grew two piston legs and walked out of the sea. It strides the wreck on long brass shins and vents a rush of bubbles from its crown when it stops to look around.

![Bell Strider 3d](previews/bell_strider-3d.png)

[Brinebound](../README.md) · [Standalone add-on](bell_strider.mcaddon) · [Blockbench project](bell_strider.bbmodel) · [PNG icon](bell_strider.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:bell_strider ~ ~ ~
/event entity @e[type=modelling:bell_strider,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1 blocks across and 2.5 blocks high. The `vent` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The legs carry the bell in a stiff two-beat stride. The death clip buckles both knees, sets the bell down on its skirt and tips it forward onto its porthole. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.95 s

![bell_strider full animation reel](previews/bell_strider-all.gif)

idle → walk ×3 → vent → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bell_strider-idle.gif) · 2.6 s · loop | [Walk](previews/bell_strider-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![bell_strider idle](previews/bell_strider-idle.gif) | ![bell_strider walk](previews/bell_strider-walk.gif) |

| [Vent](previews/bell_strider-vent.gif) · 1.6 s · hold | [Hit](previews/bell_strider-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![bell_strider vent](previews/bell_strider-vent.gif) | ![bell_strider hit](previews/bell_strider-hit.gif) |

[Death](previews/bell_strider-death.gif) · 2.4 s · hold

![bell_strider death](previews/bell_strider-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Bell Strider front](previews/bell_strider-front.png) | ![Bell Strider back](previews/bell_strider-back.png) | ![Bell Strider left](previews/bell_strider-left.png) |
| Right | Top | Bottom |
| ![Bell Strider right](previews/bell_strider-right.png) | ![Bell Strider top](previews/bell_strider-top.png) | ![Bell Strider bottom](previews/bell_strider-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Bell Strider texture](previews/bell_strider-texture.png) | ![Bell Strider icon](previews/bell_strider-icon.png) |

The editable project contains 38 cubes. Inspect the [geometry](RP/models/entity/bell_strider.geo.json), [texture](RP/textures/entity/bell_strider.png), [clips](RP/animations/bell_strider.animation.json), [controller](RP/animation_controllers/bell_strider.json) and [behavior](BP/entities/bell_strider.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
