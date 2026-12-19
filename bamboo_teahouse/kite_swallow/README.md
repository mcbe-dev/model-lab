# Kite Swallow

A swallow who learned to fly from the paper kites over the courtyard. It hovers on the wind with a red ribbon trailing from its tail.

![Kite Swallow 3d](previews/kite_swallow-3d.png)

[Standalone add-on](kite_swallow.mcaddon) · [Blockbench project](kite_swallow.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:kite_swallow ~ ~ ~`. This creature rig has 8 bones and 12 cubes. The entity has 8 health. It plays `loop` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.1 s

![kite_swallow full animation reel](previews/kite_swallow-all.gif)

idle → fly ×3 → loop → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kite_swallow-idle.gif) · 2.4 s · loop | [Fly](previews/kite_swallow-fly.gif) · 0.8 s · loop |
|:---:|:---:|
| ![kite_swallow idle](previews/kite_swallow-idle.gif) | ![kite_swallow fly](previews/kite_swallow-fly.gif) |

| [Loop](previews/kite_swallow-loop.gif) · 2.8 s · hold | [Hit](previews/kite_swallow-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![kite_swallow loop](previews/kite_swallow-loop.gif) | ![kite_swallow hit](previews/kite_swallow-hit.gif) |

[Death](previews/kite_swallow-death.gif) · 2.2 s · hold

![kite_swallow death](previews/kite_swallow-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kite Swallow front](previews/kite_swallow-front.png) | ![Kite Swallow back](previews/kite_swallow-back.png) | ![Kite Swallow left](previews/kite_swallow-left.png) |
| Right | Top | Bottom |
| ![Kite Swallow right](previews/kite_swallow-right.png) | ![Kite Swallow top](previews/kite_swallow-top.png) | ![Kite Swallow bottom](previews/kite_swallow-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kite_swallow.png) |
| --- | --- |
| ![Kite Swallow texture](previews/kite_swallow-texture.png) | ![Kite Swallow icon](previews/kite_swallow-icon.png) |

[Geometry](RP/models/entity/kite_swallow.geo.json) · [Animation](RP/animations/kite_swallow.animation.json) · [Emissive texture](RP/textures/entity/kite_swallow.png) · [Behavior](BP/entities/kite_swallow.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
