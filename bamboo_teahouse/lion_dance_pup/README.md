# Lion Dance Pup

A puppy who found the lion dance head after the new year parade and never gave it back. It shakes the mane, snaps the jaw and expects applause.

![Lion Dance Pup 3d](previews/lion_dance_pup-3d.png)

[Standalone add-on](lion_dance_pup.mcaddon) · [Blockbench project](lion_dance_pup.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:lion_dance_pup ~ ~ ~`. This juvenile rig has 10 bones and 22 cubes. The entity has 12 health. It plays `shake` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![lion_dance_pup full animation reel](previews/lion_dance_pup-all.gif)

idle → walk ×4 → shake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lion_dance_pup-idle.gif) · 3 s · loop | [Walk](previews/lion_dance_pup-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![lion_dance_pup idle](previews/lion_dance_pup-idle.gif) | ![lion_dance_pup walk](previews/lion_dance_pup-walk.gif) |

| [Shake](previews/lion_dance_pup-shake.gif) · 2.8 s · hold | [Hit](previews/lion_dance_pup-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lion_dance_pup shake](previews/lion_dance_pup-shake.gif) | ![lion_dance_pup hit](previews/lion_dance_pup-hit.gif) |

[Death](previews/lion_dance_pup-death.gif) · 2.2 s · hold

![lion_dance_pup death](previews/lion_dance_pup-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lion Dance Pup front](previews/lion_dance_pup-front.png) | ![Lion Dance Pup back](previews/lion_dance_pup-back.png) | ![Lion Dance Pup left](previews/lion_dance_pup-left.png) |
| Right | Top | Bottom |
| ![Lion Dance Pup right](previews/lion_dance_pup-right.png) | ![Lion Dance Pup top](previews/lion_dance_pup-top.png) | ![Lion Dance Pup bottom](previews/lion_dance_pup-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lion_dance_pup.png) |
| --- | --- |
| ![Lion Dance Pup texture](previews/lion_dance_pup-texture.png) | ![Lion Dance Pup icon](previews/lion_dance_pup-icon.png) |

[Geometry](RP/models/entity/lion_dance_pup.geo.json) · [Animation](RP/animations/lion_dance_pup.animation.json) · [Emissive texture](RP/textures/entity/lion_dance_pup.png) · [Behavior](BP/entities/lion_dance_pup.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
