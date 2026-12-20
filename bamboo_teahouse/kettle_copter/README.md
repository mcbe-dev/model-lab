# Kettle Copter

A cast-iron kettle that learned to fly from the bamboo dragonfly toys sold at the gate. It brings hot water to any table that waves, and its charcoal window glows brighter when the water is close to the boil.

![Kettle Copter 3d](previews/kettle_copter-3d.png)

[Standalone add-on](kettle_copter.mcaddon) · [Blockbench project](kettle_copter.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:kettle_copter ~ ~ ~`. This creature rig has 5 bones and 25 cubes. The entity has 20 health. It plays `pour` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![kettle_copter full animation reel](previews/kettle_copter-all.gif)

idle → fly ×3 → pour → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kettle_copter-idle.gif) · 2 s · loop | [Fly](previews/kettle_copter-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![kettle_copter idle](previews/kettle_copter-idle.gif) | ![kettle_copter fly](previews/kettle_copter-fly.gif) |

| [Pour](previews/kettle_copter-pour.gif) · 3 s · hold | [Hit](previews/kettle_copter-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![kettle_copter pour](previews/kettle_copter-pour.gif) | ![kettle_copter hit](previews/kettle_copter-hit.gif) |

[Death](previews/kettle_copter-death.gif) · 2.2 s · hold

![kettle_copter death](previews/kettle_copter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kettle Copter front](previews/kettle_copter-front.png) | ![Kettle Copter back](previews/kettle_copter-back.png) | ![Kettle Copter left](previews/kettle_copter-left.png) |
| Right | Top | Bottom |
| ![Kettle Copter right](previews/kettle_copter-right.png) | ![Kettle Copter top](previews/kettle_copter-top.png) | ![Kettle Copter bottom](previews/kettle_copter-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kettle_copter.png) |
| --- | --- |
| ![Kettle Copter texture](previews/kettle_copter-texture.png) | ![Kettle Copter icon](previews/kettle_copter-icon.png) |

[Geometry](RP/models/entity/kettle_copter.geo.json) · [Animation](RP/animations/kettle_copter.animation.json) · [Emissive texture](RP/textures/entity/kettle_copter.png) · [Behavior](BP/entities/kettle_copter.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
