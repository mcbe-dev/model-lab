# Noodle Dachshund

A dachshund long enough to carry a full bowl of noodles on its back without tipping it. The chopsticks rest on the rim in case anyone is hungry on the way.

![Noodle Dachshund 3d](previews/noodle_dachshund-3d.png)

[Standalone add-on](noodle_dachshund.mcaddon) · [Blockbench project](noodle_dachshund.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:noodle_dachshund ~ ~ ~`. This creature rig has 31 bones and 82 cubes. The entity has 14 health. It plays `sniff` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.1 s

![noodle_dachshund full animation reel](previews/noodle_dachshund-all.gif)

idle → walk ×5 → sniff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/noodle_dachshund-idle.gif) · 4.4 s · loop | [Walk](previews/noodle_dachshund-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![noodle_dachshund idle](previews/noodle_dachshund-idle.gif) | ![noodle_dachshund walk](previews/noodle_dachshund-walk.gif) |

| [Sniff](previews/noodle_dachshund-sniff.gif) · 4.2 s · hold | [Hit](previews/noodle_dachshund-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![noodle_dachshund sniff](previews/noodle_dachshund-sniff.gif) | ![noodle_dachshund hit](previews/noodle_dachshund-hit.gif) |

[Death](previews/noodle_dachshund-death.gif) · 2.6 s · hold

![noodle_dachshund death](previews/noodle_dachshund-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Noodle Dachshund front](previews/noodle_dachshund-front.png) | ![Noodle Dachshund back](previews/noodle_dachshund-back.png) | ![Noodle Dachshund left](previews/noodle_dachshund-left.png) |
| Right | Top | Bottom |
| ![Noodle Dachshund right](previews/noodle_dachshund-right.png) | ![Noodle Dachshund top](previews/noodle_dachshund-top.png) | ![Noodle Dachshund bottom](previews/noodle_dachshund-bottom.png) |

## Artwork

| Editor texture | [32 px icon](noodle_dachshund.png) |
| --- | --- |
| ![Noodle Dachshund texture](previews/noodle_dachshund-texture.png) | ![Noodle Dachshund icon](previews/noodle_dachshund-icon.png) |

[Geometry](RP/models/entity/noodle_dachshund.geo.json) · [Animation](RP/animations/noodle_dachshund.animation.json) · [Emissive texture](RP/textures/entity/noodle_dachshund.png) · [Behavior](BP/entities/noodle_dachshund.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
