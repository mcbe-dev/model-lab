# Sextant Corgi

A low corgi that carries a brass sextant on its saddle. It sits back and sights the lamps to tell the hour.

![Sextant Corgi 3d](previews/sextant_corgi-3d.png)

[Standalone add-on](sextant_corgi.mcaddon) · [Blockbench project](sextant_corgi.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:sextant_corgi ~ ~ ~`. This rig has 11 bones and 27 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.1 s

![sextant_corgi full animation reel](previews/sextant_corgi-all.gif)

idle → walk ×4 → sight → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sextant_corgi-idle.gif) · 3.2 s · loop | [Walk](previews/sextant_corgi-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![sextant_corgi idle](previews/sextant_corgi-idle.gif) | ![sextant_corgi walk](previews/sextant_corgi-walk.gif) |

| [Sight](previews/sextant_corgi-sight.gif) · 2.6 s · hold | [Hit](previews/sextant_corgi-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sextant_corgi sight](previews/sextant_corgi-sight.gif) | ![sextant_corgi hit](previews/sextant_corgi-hit.gif) |

[Death](previews/sextant_corgi-death.gif) · 2.2 s · hold

![sextant_corgi death](previews/sextant_corgi-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sextant Corgi front](previews/sextant_corgi-front.png) | ![Sextant Corgi back](previews/sextant_corgi-back.png) | ![Sextant Corgi left](previews/sextant_corgi-left.png) |
| Right | Top | Bottom |
| ![Sextant Corgi right](previews/sextant_corgi-right.png) | ![Sextant Corgi top](previews/sextant_corgi-top.png) | ![Sextant Corgi bottom](previews/sextant_corgi-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](sextant_corgi.png) |
| --- | --- |
| ![Sextant Corgi texture](previews/sextant_corgi-texture.png) | ![Sextant Corgi icon](previews/sextant_corgi-icon.png) |

[Geometry](RP/models/entity/sextant_corgi.geo.json) · [Animation](RP/animations/sextant_corgi.animation.json) · [Emissive texture](RP/textures/entity/sextant_corgi.png) · [Behavior](BP/entities/sextant_corgi.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
