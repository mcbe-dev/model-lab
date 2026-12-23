# Beacon Buoy

A channel buoy that slipped its mooring and took up hopping on a spring. It bounces along the harbor mouth, and its beacon spins up to flash a warning at anything that comes too close.

![Beacon Buoy 3d](previews/beacon_buoy-3d.png)

[Brinebound](../README.md) · [Standalone add-on](beacon_buoy.mcaddon) · [Blockbench project](beacon_buoy.bbmodel) · [PNG icon](beacon_buoy.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:beacon_buoy ~ ~ ~
/event entity @e[type=modelling:beacon_buoy,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 2 blocks high. The `flash` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The beacon turns once per idle loop. Each travel loop is one hop: the coils squeeze together on landing, stretch out in the air and always share the distance between the float and the foot. The death clip lets the lamp stutter to a stop. The spring buckles, the foot kicks out from under the float and the buoy topples onto its side, bounces once and rocks on its round hull while the slack spring sinks to the quay. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.25 s

![beacon_buoy full animation reel](previews/beacon_buoy-all.gif)

idle → walk ×2 → flash → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/beacon_buoy-idle.gif) · 3 s · loop | [Walk](previews/beacon_buoy-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![beacon_buoy idle](previews/beacon_buoy-idle.gif) | ![beacon_buoy walk](previews/beacon_buoy-walk.gif) |

| [Flash](previews/beacon_buoy-flash.gif) · 2.65 s · hold | [Hit](previews/beacon_buoy-hit.gif) · 0.7 s · hold |
|:---:|:---:|
| ![beacon_buoy flash](previews/beacon_buoy-flash.gif) | ![beacon_buoy hit](previews/beacon_buoy-hit.gif) |

[Death](previews/beacon_buoy-death.gif) · 2.8 s · hold

![beacon_buoy death](previews/beacon_buoy-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Beacon Buoy front](previews/beacon_buoy-front.png) | ![Beacon Buoy back](previews/beacon_buoy-back.png) | ![Beacon Buoy left](previews/beacon_buoy-left.png) |
| Right | Top | Bottom |
| ![Beacon Buoy right](previews/beacon_buoy-right.png) | ![Beacon Buoy top](previews/beacon_buoy-top.png) | ![Beacon Buoy bottom](previews/beacon_buoy-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 104 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Beacon Buoy texture](previews/beacon_buoy-texture.png) | ![Beacon Buoy icon](previews/beacon_buoy-icon.png) |

The editable project contains 77 cubes. Inspect the [geometry](RP/models/entity/beacon_buoy.geo.json), [texture](RP/textures/entity/beacon_buoy.png), [clips](RP/animations/beacon_buoy.animation.json), [controller](RP/animation_controllers/beacon_buoy.json) and [behavior](BP/entities/beacon_buoy.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
