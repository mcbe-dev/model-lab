# Brass Ibis

A wading ibis on brass legs that sounds the floor for hidden drawers with its curved beak.

![Brass Ibis 3d](previews/brass_ibis-3d.png)

[Standalone add-on](brass_ibis.mcaddon) · [Blockbench project](brass_ibis.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:brass_ibis ~ ~ ~`. This rig has 8 bones and 16 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![brass_ibis full animation reel](previews/brass_ibis-all.gif)

idle → walk ×2 → probe → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/brass_ibis-idle.gif) · 3.6 s · loop | [Walk](previews/brass_ibis-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![brass_ibis idle](previews/brass_ibis-idle.gif) | ![brass_ibis walk](previews/brass_ibis-walk.gif) |

| [Probe](previews/brass_ibis-probe.gif) · 2.6 s · hold | [Hit](previews/brass_ibis-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![brass_ibis probe](previews/brass_ibis-probe.gif) | ![brass_ibis hit](previews/brass_ibis-hit.gif) |

[Death](previews/brass_ibis-death.gif) · 2.4 s · hold

![brass_ibis death](previews/brass_ibis-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Brass Ibis front](previews/brass_ibis-front.png) | ![Brass Ibis back](previews/brass_ibis-back.png) | ![Brass Ibis left](previews/brass_ibis-left.png) |
| Right | Top | Bottom |
| ![Brass Ibis right](previews/brass_ibis-right.png) | ![Brass Ibis top](previews/brass_ibis-top.png) | ![Brass Ibis bottom](previews/brass_ibis-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](brass_ibis.png) |
| --- | --- |
| ![Brass Ibis texture](previews/brass_ibis-texture.png) | ![Brass Ibis icon](previews/brass_ibis-icon.png) |

[Geometry](RP/models/entity/brass_ibis.geo.json) · [Animation](RP/animations/brass_ibis.animation.json) · [Emissive texture](RP/textures/entity/brass_ibis.png) · [Behavior](BP/entities/brass_ibis.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
