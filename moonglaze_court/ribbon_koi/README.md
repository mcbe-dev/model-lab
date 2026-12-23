# Ribbon Koi

A koi swims through moonlight as if it were water. Its two ribbons write the names of visitors above the pool.

![Ribbon Koi 3d](previews/ribbon_koi-3d.png)

[Standalone add-on](ribbon_koi.mcaddon) · [Blockbench project](ribbon_koi.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:ribbon_koi ~ ~ ~`. This creature rig has 35 bones and 71 cubes. The entity has 18 health. It plays `leap` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![ribbon_koi full animation reel](previews/ribbon_koi-all.gif)

idle → swim ×2 → leap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ribbon_koi-idle.gif) · 3.2 s · loop | [Swim](previews/ribbon_koi-swim.gif) · 1.6 s · loop |
|:---:|:---:|
| ![ribbon_koi idle](previews/ribbon_koi-idle.gif) | ![ribbon_koi swim](previews/ribbon_koi-swim.gif) |

| [Leap](previews/ribbon_koi-leap.gif) · 2.4 s · hold | [Hit](previews/ribbon_koi-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ribbon_koi leap](previews/ribbon_koi-leap.gif) | ![ribbon_koi hit](previews/ribbon_koi-hit.gif) |

[Death](previews/ribbon_koi-death.gif) · 2.6 s · hold

![ribbon_koi death](previews/ribbon_koi-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ribbon Koi front](previews/ribbon_koi-front.png) | ![Ribbon Koi back](previews/ribbon_koi-back.png) | ![Ribbon Koi left](previews/ribbon_koi-left.png) |
| Right | Top | Bottom |
| ![Ribbon Koi right](previews/ribbon_koi-right.png) | ![Ribbon Koi top](previews/ribbon_koi-top.png) | ![Ribbon Koi bottom](previews/ribbon_koi-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ribbon_koi.png) |
| --- | --- |
| ![Ribbon Koi texture](previews/ribbon_koi-texture.png) | ![Ribbon Koi icon](previews/ribbon_koi-icon.png) |

[Geometry](RP/models/entity/ribbon_koi.geo.json) · [Animation](RP/animations/ribbon_koi.animation.json) · [Emissive texture](RP/textures/entity/ribbon_koi.png) · [Behavior](BP/entities/ribbon_koi.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
