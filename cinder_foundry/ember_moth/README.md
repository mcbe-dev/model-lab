# Ember Moth

It found the foundry by its glow and never left. The eye spots on its wings are hot enough to read by, and every beat shakes loose a few sparks.

![Ember Moth 3d](previews/ember_moth-3d.png)

[Standalone add-on](ember_moth.mcaddon) · [Blockbench project](ember_moth.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:ember_moth ~ ~ ~`. This creature rig has 11 bones and 21 cubes. The entity has 12 health. It plays `dust` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.1 s

![ember_moth full animation reel](previews/ember_moth-all.gif)

idle → fly ×4 → dust → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ember_moth-idle.gif) · 2 s · loop | [Fly](previews/ember_moth-fly.gif) · 0.6 s · loop |
|:---:|:---:|
| ![ember_moth idle](previews/ember_moth-idle.gif) | ![ember_moth fly](previews/ember_moth-fly.gif) |

| [Dust](previews/ember_moth-dust.gif) · 2.4 s · hold | [Hit](previews/ember_moth-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ember_moth dust](previews/ember_moth-dust.gif) | ![ember_moth hit](previews/ember_moth-hit.gif) |

[Death](previews/ember_moth-death.gif) · 2 s · hold

![ember_moth death](previews/ember_moth-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ember Moth front](previews/ember_moth-front.png) | ![Ember Moth back](previews/ember_moth-back.png) | ![Ember Moth left](previews/ember_moth-left.png) |
| Right | Top | Bottom |
| ![Ember Moth right](previews/ember_moth-right.png) | ![Ember Moth top](previews/ember_moth-top.png) | ![Ember Moth bottom](previews/ember_moth-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ember_moth.png) |
| --- | --- |
| ![Ember Moth texture](previews/ember_moth-texture.png) | ![Ember Moth icon](previews/ember_moth-icon.png) |

[Geometry](RP/models/entity/ember_moth.geo.json) · [Animation](RP/animations/ember_moth.animation.json) · [Emissive texture](RP/textures/entity/ember_moth.png) · [Behavior](BP/entities/ember_moth.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
