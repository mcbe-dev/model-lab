# Bookend Bulldog

A stout bulldog with a brass bookend jaw. It braces against the end of a shelf so no volume falls.

![Bookend Bulldog 3d](previews/bookend_bulldog-3d.png)

[Standalone add-on](bookend_bulldog.mcaddon) · [Blockbench project](bookend_bulldog.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:bookend_bulldog ~ ~ ~`. This rig has 10 bones and 22 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![bookend_bulldog full animation reel](previews/bookend_bulldog-all.gif)

idle → walk ×3 → brace → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bookend_bulldog-idle.gif) · 3.6 s · loop | [Walk](previews/bookend_bulldog-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![bookend_bulldog idle](previews/bookend_bulldog-idle.gif) | ![bookend_bulldog walk](previews/bookend_bulldog-walk.gif) |

| [Brace](previews/bookend_bulldog-brace.gif) · 2.6 s · hold | [Hit](previews/bookend_bulldog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bookend_bulldog brace](previews/bookend_bulldog-brace.gif) | ![bookend_bulldog hit](previews/bookend_bulldog-hit.gif) |

[Death](previews/bookend_bulldog-death.gif) · 2.2 s · hold

![bookend_bulldog death](previews/bookend_bulldog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Bookend Bulldog front](previews/bookend_bulldog-front.png) | ![Bookend Bulldog back](previews/bookend_bulldog-back.png) | ![Bookend Bulldog left](previews/bookend_bulldog-left.png) |
| Right | Top | Bottom |
| ![Bookend Bulldog right](previews/bookend_bulldog-right.png) | ![Bookend Bulldog top](previews/bookend_bulldog-top.png) | ![Bookend Bulldog bottom](previews/bookend_bulldog-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](bookend_bulldog.png) |
| --- | --- |
| ![Bookend Bulldog texture](previews/bookend_bulldog-texture.png) | ![Bookend Bulldog icon](previews/bookend_bulldog-icon.png) |

[Geometry](RP/models/entity/bookend_bulldog.geo.json) · [Animation](RP/animations/bookend_bulldog.animation.json) · [Emissive texture](RP/textures/entity/bookend_bulldog.png) · [Behavior](BP/entities/bookend_bulldog.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
