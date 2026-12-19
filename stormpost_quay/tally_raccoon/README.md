# Tally Raccoon

A raccoon counts every parcel twice and the stamps three times. It washes its paws before it signs anything.

![Tally Raccoon 3d](previews/tally_raccoon-3d.png)

[Standalone add-on](tally_raccoon.mcaddon) · [Blockbench project](tally_raccoon.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:tally_raccoon ~ ~ ~`. This creature rig has 10 bones and 35 cubes. The entity has 14 health. It plays `tally` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![tally_raccoon full animation reel](previews/tally_raccoon-all.gif)

idle → walk ×3 → tally → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tally_raccoon-idle.gif) · 2.8 s · loop | [Walk](previews/tally_raccoon-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![tally_raccoon idle](previews/tally_raccoon-idle.gif) | ![tally_raccoon walk](previews/tally_raccoon-walk.gif) |

| [Tally](previews/tally_raccoon-tally.gif) · 3.2 s · hold | [Hit](previews/tally_raccoon-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![tally_raccoon tally](previews/tally_raccoon-tally.gif) | ![tally_raccoon hit](previews/tally_raccoon-hit.gif) |

[Death](previews/tally_raccoon-death.gif) · 1.8 s · hold

![tally_raccoon death](previews/tally_raccoon-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tally Raccoon front](previews/tally_raccoon-front.png) | ![Tally Raccoon back](previews/tally_raccoon-back.png) | ![Tally Raccoon left](previews/tally_raccoon-left.png) |
| Right | Top | Bottom |
| ![Tally Raccoon right](previews/tally_raccoon-right.png) | ![Tally Raccoon top](previews/tally_raccoon-top.png) | ![Tally Raccoon bottom](previews/tally_raccoon-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tally_raccoon.png) |
| --- | --- |
| ![Tally Raccoon texture](previews/tally_raccoon-texture.png) | ![Tally Raccoon icon](previews/tally_raccoon-icon.png) |

[Geometry](RP/models/entity/tally_raccoon.geo.json) · [Animation](RP/animations/tally_raccoon.animation.json) · [Emissive texture](RP/textures/entity/tally_raccoon.png) · [Behavior](BP/entities/tally_raccoon.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
