# Airmail Glider

A mail tray with wings and a pusher propeller. It flies the short hops between the islands, lamp first, and loops once over the quay when the bag is light.

![Airmail Glider 3d](previews/airmail_glider-3d.png)

[Standalone add-on](airmail_glider.mcaddon) · [Blockbench project](airmail_glider.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:airmail_glider ~ ~ ~`. This creature rig has 11 bones and 68 cubes. The entity has 18 health. It plays `loop` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![airmail_glider full animation reel](previews/airmail_glider-all.gif)

idle → fly ×3 → loop → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/airmail_glider-idle.gif) · 2 s · loop | [Fly](previews/airmail_glider-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![airmail_glider idle](previews/airmail_glider-idle.gif) | ![airmail_glider fly](previews/airmail_glider-fly.gif) |

| [Loop](previews/airmail_glider-loop.gif) · 2.4 s · hold | [Hit](previews/airmail_glider-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![airmail_glider loop](previews/airmail_glider-loop.gif) | ![airmail_glider hit](previews/airmail_glider-hit.gif) |

[Death](previews/airmail_glider-death.gif) · 2 s · hold

![airmail_glider death](previews/airmail_glider-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Airmail Glider front](previews/airmail_glider-front.png) | ![Airmail Glider back](previews/airmail_glider-back.png) | ![Airmail Glider left](previews/airmail_glider-left.png) |
| Right | Top | Bottom |
| ![Airmail Glider right](previews/airmail_glider-right.png) | ![Airmail Glider top](previews/airmail_glider-top.png) | ![Airmail Glider bottom](previews/airmail_glider-bottom.png) |

## Artwork

| Editor texture | [32 px icon](airmail_glider.png) |
| --- | --- |
| ![Airmail Glider texture](previews/airmail_glider-texture.png) | ![Airmail Glider icon](previews/airmail_glider-icon.png) |

[Geometry](RP/models/entity/airmail_glider.geo.json) · [Animation](RP/animations/airmail_glider.animation.json) · [Emissive texture](RP/textures/entity/airmail_glider.png) · [Behavior](BP/entities/airmail_glider.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
