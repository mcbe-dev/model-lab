# Keel Turtle

An old sea turtle wears an overturned dinghy as its shell. A brass keel runs down the spine and lamplit portholes glow on both flanks. When startled it tucks its head and flippers beneath the planks, drops the hull and peeks out from under the bow.

![Keel Turtle 3d](previews/keel_turtle-3d.png)

[Brinebound](../README.md) · [Standalone add-on](keel_turtle.mcaddon) · [Blockbench project](keel_turtle.bbmodel) · [PNG icon](keel_turtle.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:keel_turtle ~ ~ ~
/event entity @e[type=modelling:keel_turtle,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1.4 blocks across and 1.1 blocks high. The `tuck` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip raises the head for a last breath, lets the neck sink until one cheek rests on the seabed, spreads the flippers flat and settles the hull to one side. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.8 s

![keel_turtle full animation reel](previews/keel_turtle-all.gif)

idle → walk ×2 → tuck → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/keel_turtle-idle.gif) · 3.6 s · loop | [Walk](previews/keel_turtle-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![keel_turtle idle](previews/keel_turtle-idle.gif) | ![keel_turtle walk](previews/keel_turtle-walk.gif) |

| [Tuck](previews/keel_turtle-tuck.gif) · 2.6 s · hold | [Hit](previews/keel_turtle-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![keel_turtle tuck](previews/keel_turtle-tuck.gif) | ![keel_turtle hit](previews/keel_turtle-hit.gif) |

[Death](previews/keel_turtle-death.gif) · 2.4 s · hold

![keel_turtle death](previews/keel_turtle-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Keel Turtle front](previews/keel_turtle-front.png) | ![Keel Turtle back](previews/keel_turtle-back.png) | ![Keel Turtle left](previews/keel_turtle-left.png) |
| Right | Top | Bottom |
| ![Keel Turtle right](previews/keel_turtle-right.png) | ![Keel Turtle top](previews/keel_turtle-top.png) | ![Keel Turtle bottom](previews/keel_turtle-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 116 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Keel Turtle texture](previews/keel_turtle-texture.png) | ![Keel Turtle icon](previews/keel_turtle-icon.png) |

The editable project contains 110 cubes. Inspect the [geometry](RP/models/entity/keel_turtle.geo.json), [texture](RP/textures/entity/keel_turtle.png), [clips](RP/animations/keel_turtle.animation.json), [controller](RP/animation_controllers/keel_turtle.json) and [behavior](BP/entities/keel_turtle.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
