# Gnomon Beetle

A brass beetle with a gnomon horn. It opens its wing cases to show the hour dial underneath.

![Gnomon Beetle 3d](previews/gnomon_beetle-3d.png)

[Standalone add-on](gnomon_beetle.mcaddon) · [Blockbench project](gnomon_beetle.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:gnomon_beetle ~ ~ ~`. This rig has 10 bones and 22 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![gnomon_beetle full animation reel](previews/gnomon_beetle-all.gif)

idle → walk ×3 → unfold → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/gnomon_beetle-idle.gif) · 3.2 s · loop | [Walk](previews/gnomon_beetle-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![gnomon_beetle idle](previews/gnomon_beetle-idle.gif) | ![gnomon_beetle walk](previews/gnomon_beetle-walk.gif) |

| [Unfold](previews/gnomon_beetle-unfold.gif) · 2.4 s · hold | [Hit](previews/gnomon_beetle-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![gnomon_beetle unfold](previews/gnomon_beetle-unfold.gif) | ![gnomon_beetle hit](previews/gnomon_beetle-hit.gif) |

[Death](previews/gnomon_beetle-death.gif) · 2 s · hold

![gnomon_beetle death](previews/gnomon_beetle-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Gnomon Beetle front](previews/gnomon_beetle-front.png) | ![Gnomon Beetle back](previews/gnomon_beetle-back.png) | ![Gnomon Beetle left](previews/gnomon_beetle-left.png) |
| Right | Top | Bottom |
| ![Gnomon Beetle right](previews/gnomon_beetle-right.png) | ![Gnomon Beetle top](previews/gnomon_beetle-top.png) | ![Gnomon Beetle bottom](previews/gnomon_beetle-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](gnomon_beetle.png) |
| --- | --- |
| ![Gnomon Beetle texture](previews/gnomon_beetle-texture.png) | ![Gnomon Beetle icon](previews/gnomon_beetle-icon.png) |

[Geometry](RP/models/entity/gnomon_beetle.geo.json) · [Animation](RP/animations/gnomon_beetle.animation.json) · [Emissive texture](RP/textures/entity/gnomon_beetle.png) · [Behavior](BP/entities/gnomon_beetle.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
