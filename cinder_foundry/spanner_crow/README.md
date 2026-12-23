# Spanner Crow

A crow that steals wrenches from the tool rack and hides them in the stack. It struts back with one in its beak and taps it on every bolt it passes.

![Spanner Crow 3d](previews/spanner_crow-3d.png)

[Standalone add-on](spanner_crow.mcaddon) · [Blockbench project](spanner_crow.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:spanner_crow ~ ~ ~`. This creature rig has 28 bones and 69 cubes. The entity has 12 health. It plays `tap` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.5 s

![spanner_crow full animation reel](previews/spanner_crow-all.gif)

idle → walk ×4 → tap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/spanner_crow-idle.gif) · 4 s · loop | [Walk](previews/spanner_crow-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![spanner_crow idle](previews/spanner_crow-idle.gif) | ![spanner_crow walk](previews/spanner_crow-walk.gif) |

| [Tap](previews/spanner_crow-tap.gif) · 3.1 s · hold | [Hit](previews/spanner_crow-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![spanner_crow tap](previews/spanner_crow-tap.gif) | ![spanner_crow hit](previews/spanner_crow-hit.gif) |

[Death](previews/spanner_crow-death.gif) · 2.3 s · hold

![spanner_crow death](previews/spanner_crow-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Spanner Crow front](previews/spanner_crow-front.png) | ![Spanner Crow back](previews/spanner_crow-back.png) | ![Spanner Crow left](previews/spanner_crow-left.png) |
| Right | Top | Bottom |
| ![Spanner Crow right](previews/spanner_crow-right.png) | ![Spanner Crow top](previews/spanner_crow-top.png) | ![Spanner Crow bottom](previews/spanner_crow-bottom.png) |

## Artwork

| Editor texture | [32 px icon](spanner_crow.png) |
| --- | --- |
| ![Spanner Crow texture](previews/spanner_crow-texture.png) | ![Spanner Crow icon](previews/spanner_crow-icon.png) |

[Geometry](RP/models/entity/spanner_crow.geo.json) · [Animation](RP/animations/spanner_crow.animation.json) · [Emissive texture](RP/textures/entity/spanner_crow.png) · [Behavior](BP/entities/spanner_crow.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
