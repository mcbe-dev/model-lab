# Candle Snail

A snail that carries a marked candle clock on its shell. It snuffs the flame when it rests and lights it again to wake.

![Candle Snail 3d](previews/candle_snail-3d.png)

[Standalone add-on](candle_snail.mcaddon) · [Blockbench project](candle_snail.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:candle_snail ~ ~ ~`. This rig has 25 bones and 57 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.3 s

![candle_snail full animation reel](previews/candle_snail-all.gif)

idle → walk ×2 → snuff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/candle_snail-idle.gif) · 4 s · loop | [Walk](previews/candle_snail-walk.gif) · 1.7 s · loop |
|:---:|:---:|
| ![candle_snail idle](previews/candle_snail-idle.gif) | ![candle_snail walk](previews/candle_snail-walk.gif) |

| [Snuff](previews/candle_snail-snuff.gif) · 3.2 s · hold | [Hit](previews/candle_snail-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![candle_snail snuff](previews/candle_snail-snuff.gif) | ![candle_snail hit](previews/candle_snail-hit.gif) |

[Death](previews/candle_snail-death.gif) · 2.4 s · hold

![candle_snail death](previews/candle_snail-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Candle Snail front](previews/candle_snail-front.png) | ![Candle Snail back](previews/candle_snail-back.png) | ![Candle Snail left](previews/candle_snail-left.png) |
| Right | Top | Bottom |
| ![Candle Snail right](previews/candle_snail-right.png) | ![Candle Snail top](previews/candle_snail-top.png) | ![Candle Snail bottom](previews/candle_snail-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](candle_snail.png) |
| --- | --- |
| ![Candle Snail texture](previews/candle_snail-texture.png) | ![Candle Snail icon](previews/candle_snail-icon.png) |

[Geometry](RP/models/entity/candle_snail.geo.json) · [Animation](RP/animations/candle_snail.animation.json) · [Emissive texture](RP/textures/entity/candle_snail.png) · [Behavior](BP/entities/candle_snail.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
