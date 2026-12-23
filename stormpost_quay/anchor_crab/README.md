# Anchor Crab

A crab guards the spare anchor of the quay. It drops it on any airship that tries to leave without signing out.

![Anchor Crab 3d](previews/anchor_crab-3d.png)

[Standalone add-on](anchor_crab.mcaddon) · [Blockbench project](anchor_crab.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:anchor_crab ~ ~ ~`. This creature rig has 30 bones and 84 cubes. The entity has 18 health. It plays `heave` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.9 s

![anchor_crab full animation reel](previews/anchor_crab-all.gif)

idle → scuttle ×4 → heave → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/anchor_crab-idle.gif) · 3.6 s · loop | [Scuttle](previews/anchor_crab-scuttle.gif) · 0.6 s · loop |
|:---:|:---:|
| ![anchor_crab idle](previews/anchor_crab-idle.gif) | ![anchor_crab scuttle](previews/anchor_crab-scuttle.gif) |

| [Heave](previews/anchor_crab-heave.gif) · 3.8 s · hold | [Hit](previews/anchor_crab-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![anchor_crab heave](previews/anchor_crab-heave.gif) | ![anchor_crab hit](previews/anchor_crab-hit.gif) |

[Death](previews/anchor_crab-death.gif) · 1.8 s · hold

![anchor_crab death](previews/anchor_crab-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Anchor Crab front](previews/anchor_crab-front.png) | ![Anchor Crab back](previews/anchor_crab-back.png) | ![Anchor Crab left](previews/anchor_crab-left.png) |
| Right | Top | Bottom |
| ![Anchor Crab right](previews/anchor_crab-right.png) | ![Anchor Crab top](previews/anchor_crab-top.png) | ![Anchor Crab bottom](previews/anchor_crab-bottom.png) |

## Artwork

| Editor texture | [32 px icon](anchor_crab.png) |
| --- | --- |
| ![Anchor Crab texture](previews/anchor_crab-texture.png) | ![Anchor Crab icon](previews/anchor_crab-icon.png) |

[Geometry](RP/models/entity/anchor_crab.geo.json) · [Animation](RP/animations/anchor_crab.animation.json) · [Emissive texture](RP/textures/entity/anchor_crab.png) · [Behavior](BP/entities/anchor_crab.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
