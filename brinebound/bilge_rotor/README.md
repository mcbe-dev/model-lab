# Bilge Rotor

A bilge pump that grew a rotor and climbed out of the hold. It hovers along the quay, peers through its one porthole and works its side handle to pump the puddles dry.

![Bilge Rotor 3d](previews/bilge_rotor-3d.png)

[Brinebound](../README.md) · [Standalone add-on](bilge_rotor.mcaddon) · [Blockbench project](bilge_rotor.bbmodel) · [PNG icon](bilge_rotor.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:bilge_rotor ~ ~ ~
/event entity @e[type=modelling:bilge_rotor,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1 blocks across and 1.7 blocks high. The `pump` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The rotor turns four times per idle loop and twice per one-second travel loop. The death clip starves the rotor, drops the pump onto a corner of its skirt, bounces it once and tips it onto the pressure tank, where the drooping blades prop it up and the hose dangles from the cylinder. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![bilge_rotor full animation reel](previews/bilge_rotor-all.gif)

idle → walk ×3 → pump → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bilge_rotor-idle.gif) · 2.6 s · loop | [Walk](previews/bilge_rotor-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![bilge_rotor idle](previews/bilge_rotor-idle.gif) | ![bilge_rotor walk](previews/bilge_rotor-walk.gif) |

| [Pump](previews/bilge_rotor-pump.gif) · 2 s · hold | [Hit](previews/bilge_rotor-hit.gif) · 0.6 s · hold |
|:---:|:---:|
| ![bilge_rotor pump](previews/bilge_rotor-pump.gif) | ![bilge_rotor hit](previews/bilge_rotor-hit.gif) |

[Death](previews/bilge_rotor-death.gif) · 2.4 s · hold

![bilge_rotor death](previews/bilge_rotor-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Bilge Rotor front](previews/bilge_rotor-front.png) | ![Bilge Rotor back](previews/bilge_rotor-back.png) | ![Bilge Rotor left](previews/bilge_rotor-left.png) |
| Right | Top | Bottom |
| ![Bilge Rotor right](previews/bilge_rotor-right.png) | ![Bilge Rotor top](previews/bilge_rotor-top.png) | ![Bilge Rotor bottom](previews/bilge_rotor-bottom.png) |

## Surface and silhouette

| Box UV · 96 × 124 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Bilge Rotor texture](previews/bilge_rotor-texture.png) | ![Bilge Rotor icon](previews/bilge_rotor-icon.png) |

The editable project contains 67 cubes. Inspect the [geometry](RP/models/entity/bilge_rotor.geo.json), [texture](RP/textures/entity/bilge_rotor.png), [clips](RP/animations/bilge_rotor.animation.json), [controller](RP/animation_controllers/bilge_rotor.json) and [behavior](BP/entities/bilge_rotor.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
