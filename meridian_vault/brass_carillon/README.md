# Brass Carillon

A walking pipe organ strikes its temple bell with alternating mallets. The ivory pipes rise in a travelling chord. The posts and the roof stay fixed to the case. Each mallet swings on a jointed arm and meets the lip of the bell on the beat. Every strike starts a chord that runs along the pipes.

![Brass Carillon 3d](previews/brass_carillon-3d.png)

[Standalone add-on](brass_carillon.mcaddon) · [Blockbench project](brass_carillon.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:brass_carillon ~ ~ ~`. This rig has 36 bones and 95 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14 s

![brass_carillon full animation reel](previews/brass_carillon-all.gif)

idle → walk ×3 → toll → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/brass_carillon-idle.gif) · 4.8 s · loop | [Walk](previews/brass_carillon-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![brass_carillon idle](previews/brass_carillon-idle.gif) | ![brass_carillon walk](previews/brass_carillon-walk.gif) |

| [Toll](previews/brass_carillon-toll.gif) · 3 s · hold | [Hit](previews/brass_carillon-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![brass_carillon toll](previews/brass_carillon-toll.gif) | ![brass_carillon hit](previews/brass_carillon-hit.gif) |

[Death](previews/brass_carillon-death.gif) · 2.4 s · hold

![brass_carillon death](previews/brass_carillon-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Brass Carillon front](previews/brass_carillon-front.png) | ![Brass Carillon back](previews/brass_carillon-back.png) | ![Brass Carillon left](previews/brass_carillon-left.png) |
| Right | Top | Bottom |
| ![Brass Carillon right](previews/brass_carillon-right.png) | ![Brass Carillon top](previews/brass_carillon-top.png) | ![Brass Carillon bottom](previews/brass_carillon-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](brass_carillon.png) |
| --- | --- |
| ![Brass Carillon texture](previews/brass_carillon-texture.png) | ![Brass Carillon icon](previews/brass_carillon-icon.png) |

[Geometry](RP/models/entity/brass_carillon.geo.json) · [Animation](RP/animations/brass_carillon.animation.json) · [Emissive texture](RP/textures/entity/brass_carillon.png) · [Behavior](BP/entities/brass_carillon.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
