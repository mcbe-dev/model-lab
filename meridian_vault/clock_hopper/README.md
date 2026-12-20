# Clock Hopper

A longcase clock that hops on one brass piston. It keeps the reading room on time and rings the hour by bouncing on the spot.

![Clock Hopper 3d](previews/clock_hopper-3d.png)

[Standalone add-on](clock_hopper.mcaddon) · [Blockbench project](clock_hopper.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:clock_hopper ~ ~ ~`. This rig has 6 bones and 18 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![clock_hopper full animation reel](previews/clock_hopper-all.gif)

idle → walk ×3 → chime → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/clock_hopper-idle.gif) · 3 s · loop | [Walk](previews/clock_hopper-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![clock_hopper idle](previews/clock_hopper-idle.gif) | ![clock_hopper walk](previews/clock_hopper-walk.gif) |

| [Chime](previews/clock_hopper-chime.gif) · 2.4 s · hold | [Hit](previews/clock_hopper-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![clock_hopper chime](previews/clock_hopper-chime.gif) | ![clock_hopper hit](previews/clock_hopper-hit.gif) |

[Death](previews/clock_hopper-death.gif) · 2.2 s · hold

![clock_hopper death](previews/clock_hopper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Clock Hopper front](previews/clock_hopper-front.png) | ![Clock Hopper back](previews/clock_hopper-back.png) | ![Clock Hopper left](previews/clock_hopper-left.png) |
| Right | Top | Bottom |
| ![Clock Hopper right](previews/clock_hopper-right.png) | ![Clock Hopper top](previews/clock_hopper-top.png) | ![Clock Hopper bottom](previews/clock_hopper-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](clock_hopper.png) |
| --- | --- |
| ![Clock Hopper texture](previews/clock_hopper-texture.png) | ![Clock Hopper icon](previews/clock_hopper-icon.png) |

[Geometry](RP/models/entity/clock_hopper.geo.json) · [Animation](RP/animations/clock_hopper.animation.json) · [Emissive texture](RP/textures/entity/clock_hopper.png) · [Behavior](BP/entities/clock_hopper.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
