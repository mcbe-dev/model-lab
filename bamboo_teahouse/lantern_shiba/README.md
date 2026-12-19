# Lantern Shiba

A shiba who walks the night guests down the mountain path. The lantern on its harness swings a little behind every step, so the light never quite stays put.

![Lantern Shiba 3d](previews/lantern_shiba-3d.png)

[Standalone add-on](lantern_shiba.mcaddon) · [Blockbench project](lantern_shiba.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:lantern_shiba ~ ~ ~`. This creature rig has 12 bones and 27 cubes. The entity has 20 health. It plays `bow` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![lantern_shiba full animation reel](previews/lantern_shiba-all.gif)

idle → walk ×3 → bow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_shiba-idle.gif) · 3.6 s · loop | [Walk](previews/lantern_shiba-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![lantern_shiba idle](previews/lantern_shiba-idle.gif) | ![lantern_shiba walk](previews/lantern_shiba-walk.gif) |

| [Bow](previews/lantern_shiba-bow.gif) · 2.8 s · hold | [Hit](previews/lantern_shiba-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lantern_shiba bow](previews/lantern_shiba-bow.gif) | ![lantern_shiba hit](previews/lantern_shiba-hit.gif) |

[Death](previews/lantern_shiba-death.gif) · 2.4 s · hold

![lantern_shiba death](previews/lantern_shiba-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Shiba front](previews/lantern_shiba-front.png) | ![Lantern Shiba back](previews/lantern_shiba-back.png) | ![Lantern Shiba left](previews/lantern_shiba-left.png) |
| Right | Top | Bottom |
| ![Lantern Shiba right](previews/lantern_shiba-right.png) | ![Lantern Shiba top](previews/lantern_shiba-top.png) | ![Lantern Shiba bottom](previews/lantern_shiba-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_shiba.png) |
| --- | --- |
| ![Lantern Shiba texture](previews/lantern_shiba-texture.png) | ![Lantern Shiba icon](previews/lantern_shiba-icon.png) |

[Geometry](RP/models/entity/lantern_shiba.geo.json) · [Animation](RP/animations/lantern_shiba.animation.json) · [Emissive texture](RP/textures/entity/lantern_shiba.png) · [Behavior](BP/entities/lantern_shiba.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
