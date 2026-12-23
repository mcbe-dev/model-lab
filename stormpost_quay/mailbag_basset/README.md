# Mailbag Basset

A basset hound carries the heavy second-class bags. It walks slowly and has never lost a letter, because it can smell every address.

![Mailbag Basset 3d](previews/mailbag_basset-3d.png)

[Standalone add-on](mailbag_basset.mcaddon) · [Blockbench project](mailbag_basset.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:mailbag_basset ~ ~ ~`. This creature rig has 30 bones and 64 cubes. The entity has 22 health. It plays `sniff` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.7 s

![mailbag_basset full animation reel](previews/mailbag_basset-all.gif)

idle → waddle ×3 → sniff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/mailbag_basset-idle.gif) · 4 s · loop | [Waddle](previews/mailbag_basset-waddle.gif) · 0.9 s · loop |
|:---:|:---:|
| ![mailbag_basset idle](previews/mailbag_basset-idle.gif) | ![mailbag_basset waddle](previews/mailbag_basset-waddle.gif) |

| [Sniff](previews/mailbag_basset-sniff.gif) · 3.8 s · hold | [Hit](previews/mailbag_basset-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![mailbag_basset sniff](previews/mailbag_basset-sniff.gif) | ![mailbag_basset hit](previews/mailbag_basset-hit.gif) |

[Death](previews/mailbag_basset-death.gif) · 1.9 s · hold

![mailbag_basset death](previews/mailbag_basset-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Mailbag Basset front](previews/mailbag_basset-front.png) | ![Mailbag Basset back](previews/mailbag_basset-back.png) | ![Mailbag Basset left](previews/mailbag_basset-left.png) |
| Right | Top | Bottom |
| ![Mailbag Basset right](previews/mailbag_basset-right.png) | ![Mailbag Basset top](previews/mailbag_basset-top.png) | ![Mailbag Basset bottom](previews/mailbag_basset-bottom.png) |

## Artwork

| Editor texture | [32 px icon](mailbag_basset.png) |
| --- | --- |
| ![Mailbag Basset texture](previews/mailbag_basset-texture.png) | ![Mailbag Basset icon](previews/mailbag_basset-icon.png) |

[Geometry](RP/models/entity/mailbag_basset.geo.json) · [Animation](RP/animations/mailbag_basset.animation.json) · [Emissive texture](RP/textures/entity/mailbag_basset.png) · [Behavior](BP/entities/mailbag_basset.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
