# Copilot Corgi

A corgi keeps the second seat warm on every flight. It has logged nine hundred hours and slept through most of them.

![Copilot Corgi 3d](previews/copilot_corgi-3d.png)

[Standalone add-on](copilot_corgi.mcaddon) · [Blockbench project](copilot_corgi.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:copilot_corgi ~ ~ ~`. This creature rig has 12 bones and 76 cubes. The entity has 20 health. It plays `play` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.3 s

![copilot_corgi full animation reel](previews/copilot_corgi-all.gif)

idle → run ×4 → play → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/copilot_corgi-idle.gif) · 2.4 s · loop | [Run](previews/copilot_corgi-run.gif) · 0.6 s · loop |
|:---:|:---:|
| ![copilot_corgi idle](previews/copilot_corgi-idle.gif) | ![copilot_corgi run](previews/copilot_corgi-run.gif) |

| [Play](previews/copilot_corgi-play.gif) · 2.4 s · once | [Hit](previews/copilot_corgi-hit.gif) · 0.4 s · once |
|:---:|:---:|
| ![copilot_corgi play](previews/copilot_corgi-play.gif) | ![copilot_corgi hit](previews/copilot_corgi-hit.gif) |

[Death](previews/copilot_corgi-death.gif) · 1.8 s · hold

![copilot_corgi death](previews/copilot_corgi-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Copilot Corgi front](previews/copilot_corgi-front.png) | ![Copilot Corgi back](previews/copilot_corgi-back.png) | ![Copilot Corgi left](previews/copilot_corgi-left.png) |
| Right | Top | Bottom |
| ![Copilot Corgi right](previews/copilot_corgi-right.png) | ![Copilot Corgi top](previews/copilot_corgi-top.png) | ![Copilot Corgi bottom](previews/copilot_corgi-bottom.png) |

## Artwork

| Editor texture | [32 px icon](copilot_corgi.png) |
| --- | --- |
| ![Copilot Corgi texture](previews/copilot_corgi-texture.png) | ![Copilot Corgi icon](previews/copilot_corgi-icon.png) |

[Geometry](RP/models/entity/copilot_corgi.geo.json) · [Animation](RP/animations/copilot_corgi.animation.json) · [Emissive texture](RP/textures/entity/copilot_corgi.png) · [Behavior](BP/entities/copilot_corgi.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
