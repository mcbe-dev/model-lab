# Stilt Boiler

A boiler that walks the gantry on two long pistons. It blows its whistle at the start of every shift and nobody has found the valve to stop it.

![Stilt Boiler 3d](previews/stilt_boiler-3d.png)

[Standalone add-on](stilt_boiler.mcaddon) · [Blockbench project](stilt_boiler.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:stilt_boiler ~ ~ ~`. This creature rig has 16 bones and 73 cubes. The entity has 30 health. It plays `whistle` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![stilt_boiler full animation reel](previews/stilt_boiler-all.gif)

idle → walk ×2 → whistle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/stilt_boiler-idle.gif) · 3 s · loop | [Walk](previews/stilt_boiler-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![stilt_boiler idle](previews/stilt_boiler-idle.gif) | ![stilt_boiler walk](previews/stilt_boiler-walk.gif) |

| [Whistle](previews/stilt_boiler-whistle.gif) · 2.6 s · hold | [Hit](previews/stilt_boiler-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![stilt_boiler whistle](previews/stilt_boiler-whistle.gif) | ![stilt_boiler hit](previews/stilt_boiler-hit.gif) |

[Death](previews/stilt_boiler-death.gif) · 2.2 s · hold

![stilt_boiler death](previews/stilt_boiler-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Stilt Boiler front](previews/stilt_boiler-front.png) | ![Stilt Boiler back](previews/stilt_boiler-back.png) | ![Stilt Boiler left](previews/stilt_boiler-left.png) |
| Right | Top | Bottom |
| ![Stilt Boiler right](previews/stilt_boiler-right.png) | ![Stilt Boiler top](previews/stilt_boiler-top.png) | ![Stilt Boiler bottom](previews/stilt_boiler-bottom.png) |

## Artwork

| Editor texture | [32 px icon](stilt_boiler.png) |
| --- | --- |
| ![Stilt Boiler texture](previews/stilt_boiler-texture.png) | ![Stilt Boiler icon](previews/stilt_boiler-icon.png) |

[Geometry](RP/models/entity/stilt_boiler.geo.json) · [Animation](RP/animations/stilt_boiler.animation.json) · [Emissive texture](RP/textures/entity/stilt_boiler.png) · [Behavior](BP/entities/stilt_boiler.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
