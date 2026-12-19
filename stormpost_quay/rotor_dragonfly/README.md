# Rotor Dragonfly

A dragonfly fitted itself with a nose propeller and now outruns the express. It carries urgent telegrams only.

![Rotor Dragonfly 3d](previews/rotor_dragonfly-3d.png)

[Standalone add-on](rotor_dragonfly.mcaddon) · [Blockbench project](rotor_dragonfly.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:rotor_dragonfly ~ ~ ~`. This creature rig has 9 bones and 44 cubes. The entity has 8 health. It plays `dart` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.1 s

![rotor_dragonfly full animation reel](previews/rotor_dragonfly-all.gif)

idle ×2 → cruise ×3 → dart → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rotor_dragonfly-idle.gif) · 1.6 s · loop | [Cruise](previews/rotor_dragonfly-cruise.gif) · 0.8 s · loop |
|:---:|:---:|
| ![rotor_dragonfly idle](previews/rotor_dragonfly-idle.gif) | ![rotor_dragonfly cruise](previews/rotor_dragonfly-cruise.gif) |

| [Dart](previews/rotor_dragonfly-dart.gif) · 2.4 s · hold | [Hit](previews/rotor_dragonfly-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![rotor_dragonfly dart](previews/rotor_dragonfly-dart.gif) | ![rotor_dragonfly hit](previews/rotor_dragonfly-hit.gif) |

[Death](previews/rotor_dragonfly-death.gif) · 1.8 s · hold

![rotor_dragonfly death](previews/rotor_dragonfly-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Rotor Dragonfly front](previews/rotor_dragonfly-front.png) | ![Rotor Dragonfly back](previews/rotor_dragonfly-back.png) | ![Rotor Dragonfly left](previews/rotor_dragonfly-left.png) |
| Right | Top | Bottom |
| ![Rotor Dragonfly right](previews/rotor_dragonfly-right.png) | ![Rotor Dragonfly top](previews/rotor_dragonfly-top.png) | ![Rotor Dragonfly bottom](previews/rotor_dragonfly-bottom.png) |

## Artwork

| Editor texture | [32 px icon](rotor_dragonfly.png) |
| --- | --- |
| ![Rotor Dragonfly texture](previews/rotor_dragonfly-texture.png) | ![Rotor Dragonfly icon](previews/rotor_dragonfly-icon.png) |

[Geometry](RP/models/entity/rotor_dragonfly.geo.json) · [Animation](RP/animations/rotor_dragonfly.animation.json) · [Emissive texture](RP/textures/entity/rotor_dragonfly.png) · [Behavior](BP/entities/rotor_dragonfly.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
