# Lantern Jelly

A drifting lantern that lights the deep stacks. Four brass-beaded tendrils trail below its starglass core.

![Lantern Jelly 3d](previews/lantern_jelly-3d.png)

[Standalone add-on](lantern_jelly.mcaddon) · [Blockbench project](lantern_jelly.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:lantern_jelly ~ ~ ~`. This rig has 11 bones and 21 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![lantern_jelly full animation reel](previews/lantern_jelly-all.gif)

idle → walk ×2 → pulse → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_jelly-idle.gif) · 3.2 s · loop | [Walk](previews/lantern_jelly-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![lantern_jelly idle](previews/lantern_jelly-idle.gif) | ![lantern_jelly walk](previews/lantern_jelly-walk.gif) |

| [Pulse](previews/lantern_jelly-pulse.gif) · 2.4 s · hold | [Hit](previews/lantern_jelly-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lantern_jelly pulse](previews/lantern_jelly-pulse.gif) | ![lantern_jelly hit](previews/lantern_jelly-hit.gif) |

[Death](previews/lantern_jelly-death.gif) · 2.4 s · hold

![lantern_jelly death](previews/lantern_jelly-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Jelly front](previews/lantern_jelly-front.png) | ![Lantern Jelly back](previews/lantern_jelly-back.png) | ![Lantern Jelly left](previews/lantern_jelly-left.png) |
| Right | Top | Bottom |
| ![Lantern Jelly right](previews/lantern_jelly-right.png) | ![Lantern Jelly top](previews/lantern_jelly-top.png) | ![Lantern Jelly bottom](previews/lantern_jelly-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](lantern_jelly.png) |
| --- | --- |
| ![Lantern Jelly texture](previews/lantern_jelly-texture.png) | ![Lantern Jelly icon](previews/lantern_jelly-icon.png) |

[Geometry](RP/models/entity/lantern_jelly.geo.json) · [Animation](RP/animations/lantern_jelly.animation.json) · [Emissive texture](RP/textures/entity/lantern_jelly.png) · [Behavior](BP/entities/lantern_jelly.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
