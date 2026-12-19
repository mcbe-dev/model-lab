# Comet Moth

A pale moth that sheds glowing dust along the vault ceiling. Its jade tail marks where it has been.

![Comet Moth 3d](previews/comet_moth-3d.png)

[Standalone add-on](comet_moth.mcaddon) · [Blockbench project](comet_moth.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:comet_moth ~ ~ ~`. This rig has 7 bones and 18 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![comet_moth full animation reel](previews/comet_moth-all.gif)

idle → walk ×3 → dust → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/comet_moth-idle.gif) · 3.2 s · loop | [Walk](previews/comet_moth-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![comet_moth idle](previews/comet_moth-idle.gif) | ![comet_moth walk](previews/comet_moth-walk.gif) |

| [Dust](previews/comet_moth-dust.gif) · 2.4 s · hold | [Hit](previews/comet_moth-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![comet_moth dust](previews/comet_moth-dust.gif) | ![comet_moth hit](previews/comet_moth-hit.gif) |

[Death](previews/comet_moth-death.gif) · 2.4 s · hold

![comet_moth death](previews/comet_moth-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Comet Moth front](previews/comet_moth-front.png) | ![Comet Moth back](previews/comet_moth-back.png) | ![Comet Moth left](previews/comet_moth-left.png) |
| Right | Top | Bottom |
| ![Comet Moth right](previews/comet_moth-right.png) | ![Comet Moth top](previews/comet_moth-top.png) | ![Comet Moth bottom](previews/comet_moth-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](comet_moth.png) |
| --- | --- |
| ![Comet Moth texture](previews/comet_moth-texture.png) | ![Comet Moth icon](previews/comet_moth-icon.png) |

[Geometry](RP/models/entity/comet_moth.geo.json) · [Animation](RP/animations/comet_moth.animation.json) · [Emissive texture](RP/textures/entity/comet_moth.png) · [Behavior](BP/entities/comet_moth.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
