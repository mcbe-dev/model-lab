# Telegraph Stilts

A telegraph cabinet on two piston legs. It walks the length of the quay reading the tape aloud, and taps out a reply before anyone has asked for one.

![Telegraph Stilts 3d](previews/telegraph_stilts-3d.png)

[Standalone add-on](telegraph_stilts.mcaddon) · [Blockbench project](telegraph_stilts.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:telegraph_stilts ~ ~ ~`. This creature rig has 17 bones and 62 cubes. The entity has 30 health. It plays `tap` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![telegraph_stilts full animation reel](previews/telegraph_stilts-all.gif)

idle → walk ×2 → tap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/telegraph_stilts-idle.gif) · 3 s · loop | [Walk](previews/telegraph_stilts-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![telegraph_stilts idle](previews/telegraph_stilts-idle.gif) | ![telegraph_stilts walk](previews/telegraph_stilts-walk.gif) |

| [Tap](previews/telegraph_stilts-tap.gif) · 2.6 s · hold | [Hit](previews/telegraph_stilts-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![telegraph_stilts tap](previews/telegraph_stilts-tap.gif) | ![telegraph_stilts hit](previews/telegraph_stilts-hit.gif) |

[Death](previews/telegraph_stilts-death.gif) · 2.2 s · hold

![telegraph_stilts death](previews/telegraph_stilts-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Telegraph Stilts front](previews/telegraph_stilts-front.png) | ![Telegraph Stilts back](previews/telegraph_stilts-back.png) | ![Telegraph Stilts left](previews/telegraph_stilts-left.png) |
| Right | Top | Bottom |
| ![Telegraph Stilts right](previews/telegraph_stilts-right.png) | ![Telegraph Stilts top](previews/telegraph_stilts-top.png) | ![Telegraph Stilts bottom](previews/telegraph_stilts-bottom.png) |

## Artwork

| Editor texture | [32 px icon](telegraph_stilts.png) |
| --- | --- |
| ![Telegraph Stilts texture](previews/telegraph_stilts-texture.png) | ![Telegraph Stilts icon](previews/telegraph_stilts-icon.png) |

[Geometry](RP/models/entity/telegraph_stilts.geo.json) · [Animation](RP/animations/telegraph_stilts.animation.json) · [Emissive texture](RP/textures/entity/telegraph_stilts.png) · [Behavior](BP/entities/telegraph_stilts.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
