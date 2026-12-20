# Franking Trike

A franking machine on three wheels. It rolls down the sorting line on its own inked drum and stamps every letter it passes over.

![Franking Trike 3d](previews/franking_trike-3d.png)

[Standalone add-on](franking_trike.mcaddon) · [Blockbench project](franking_trike.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:franking_trike ~ ~ ~`. This creature rig has 4 bones and 24 cubes. The entity has 30 health. It plays `frank` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.5 s

![franking_trike full animation reel](previews/franking_trike-all.gif)

idle → roll ×3 → frank → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/franking_trike-idle.gif) · 2.4 s · loop | [Roll](previews/franking_trike-roll.gif) · 0.8 s · loop |
|:---:|:---:|
| ![franking_trike idle](previews/franking_trike-idle.gif) | ![franking_trike roll](previews/franking_trike-roll.gif) |

| [Frank](previews/franking_trike-frank.gif) · 2.4 s · hold | [Hit](previews/franking_trike-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![franking_trike frank](previews/franking_trike-frank.gif) | ![franking_trike hit](previews/franking_trike-hit.gif) |

[Death](previews/franking_trike-death.gif) · 2 s · hold

![franking_trike death](previews/franking_trike-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Franking Trike front](previews/franking_trike-front.png) | ![Franking Trike back](previews/franking_trike-back.png) | ![Franking Trike left](previews/franking_trike-left.png) |
| Right | Top | Bottom |
| ![Franking Trike right](previews/franking_trike-right.png) | ![Franking Trike top](previews/franking_trike-top.png) | ![Franking Trike bottom](previews/franking_trike-bottom.png) |

## Artwork

| Editor texture | [32 px icon](franking_trike.png) |
| --- | --- |
| ![Franking Trike texture](previews/franking_trike-texture.png) | ![Franking Trike icon](previews/franking_trike-icon.png) |

[Geometry](RP/models/entity/franking_trike.geo.json) · [Animation](RP/animations/franking_trike.animation.json) · [Emissive texture](RP/textures/entity/franking_trike.png) · [Behavior](BP/entities/franking_trike.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
