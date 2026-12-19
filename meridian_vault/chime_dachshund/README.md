# Chime Dachshund

A long dachshund with three brass bells on a rail along its back. It shakes them to call the archivists.

![Chime Dachshund 3d](previews/chime_dachshund-3d.png)

[Standalone add-on](chime_dachshund.mcaddon) · [Blockbench project](chime_dachshund.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:chime_dachshund ~ ~ ~`. This rig has 12 bones and 27 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.9 s

![chime_dachshund full animation reel](previews/chime_dachshund-all.gif)

idle → walk ×4 → ring → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chime_dachshund-idle.gif) · 3.6 s · loop | [Walk](previews/chime_dachshund-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![chime_dachshund idle](previews/chime_dachshund-idle.gif) | ![chime_dachshund walk](previews/chime_dachshund-walk.gif) |

| [Ring](previews/chime_dachshund-ring.gif) · 2.4 s · hold | [Hit](previews/chime_dachshund-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chime_dachshund ring](previews/chime_dachshund-ring.gif) | ![chime_dachshund hit](previews/chime_dachshund-hit.gif) |

[Death](previews/chime_dachshund-death.gif) · 2.2 s · hold

![chime_dachshund death](previews/chime_dachshund-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Chime Dachshund front](previews/chime_dachshund-front.png) | ![Chime Dachshund back](previews/chime_dachshund-back.png) | ![Chime Dachshund left](previews/chime_dachshund-left.png) |
| Right | Top | Bottom |
| ![Chime Dachshund right](previews/chime_dachshund-right.png) | ![Chime Dachshund top](previews/chime_dachshund-top.png) | ![Chime Dachshund bottom](previews/chime_dachshund-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](chime_dachshund.png) |
| --- | --- |
| ![Chime Dachshund texture](previews/chime_dachshund-texture.png) | ![Chime Dachshund icon](previews/chime_dachshund-icon.png) |

[Geometry](RP/models/entity/chime_dachshund.geo.json) · [Animation](RP/animations/chime_dachshund.animation.json) · [Emissive texture](RP/textures/entity/chime_dachshund.png) · [Behavior](BP/entities/chime_dachshund.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
