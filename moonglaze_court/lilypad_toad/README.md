# Lilypad Toad

A toad wears a lily pad for a hat and calls it an umbrella. It croaks once before rain and twice before guests.

![Lilypad Toad 3d](previews/lilypad_toad-3d.png)

[Standalone add-on](lilypad_toad.mcaddon) · [Blockbench project](lilypad_toad.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lilypad_toad ~ ~ ~`. This creature rig has 21 bones and 133 cubes. The entity has 16 health. It plays `croak` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.4 s

![lilypad_toad full animation reel](previews/lilypad_toad-all.gif)

idle → hop ×3 → croak → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lilypad_toad-idle.gif) · 3 s · loop | [Hop](previews/lilypad_toad-hop.gif) · 1 s · loop |
|:---:|:---:|
| ![lilypad_toad idle](previews/lilypad_toad-idle.gif) | ![lilypad_toad hop](previews/lilypad_toad-hop.gif) |

| [Croak](previews/lilypad_toad-croak.gif) · 2.4 s · hold | [Hit](previews/lilypad_toad-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lilypad_toad croak](previews/lilypad_toad-croak.gif) | ![lilypad_toad hit](previews/lilypad_toad-hit.gif) |

[Death](previews/lilypad_toad-death.gif) · 2.6 s · hold

![lilypad_toad death](previews/lilypad_toad-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lilypad Toad front](previews/lilypad_toad-front.png) | ![Lilypad Toad back](previews/lilypad_toad-back.png) | ![Lilypad Toad left](previews/lilypad_toad-left.png) |
| Right | Top | Bottom |
| ![Lilypad Toad right](previews/lilypad_toad-right.png) | ![Lilypad Toad top](previews/lilypad_toad-top.png) | ![Lilypad Toad bottom](previews/lilypad_toad-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lilypad_toad.png) |
| --- | --- |
| ![Lilypad Toad texture](previews/lilypad_toad-texture.png) | ![Lilypad Toad icon](previews/lilypad_toad-icon.png) |

[Geometry](RP/models/entity/lilypad_toad.geo.json) · [Animation](RP/animations/lilypad_toad.animation.json) · [Emissive texture](RP/textures/entity/lilypad_toad.png) · [Behavior](BP/entities/lilypad_toad.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
