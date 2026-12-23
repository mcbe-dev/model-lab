# Bellows Bulldog

A squat guard dog with a pair of forge bellows strapped to its ribs. When it huffs, the bellows fold and a blast of soot rolls out of its jowls.

![Bellows Bulldog 3d](previews/bellows_bulldog-3d.png)

[Standalone add-on](bellows_bulldog.mcaddon) · [Blockbench project](bellows_bulldog.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:bellows_bulldog ~ ~ ~`. This creature rig has 40 bones and 74 cubes. The entity has 36 health. It plays `huff` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.4 s

![bellows_bulldog full animation reel](previews/bellows_bulldog-all.gif)

idle → walk ×3 → huff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bellows_bulldog-idle.gif) · 4 s · loop | [Walk](previews/bellows_bulldog-walk.gif) · 0.9 s · loop |
|:---:|:---:|
| ![bellows_bulldog idle](previews/bellows_bulldog-idle.gif) | ![bellows_bulldog walk](previews/bellows_bulldog-walk.gif) |

| [Huff](previews/bellows_bulldog-huff.gif) · 2.8 s · hold | [Hit](previews/bellows_bulldog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bellows_bulldog huff](previews/bellows_bulldog-huff.gif) | ![bellows_bulldog hit](previews/bellows_bulldog-hit.gif) |

[Death](previews/bellows_bulldog-death.gif) · 2.6 s · hold

![bellows_bulldog death](previews/bellows_bulldog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Bellows Bulldog front](previews/bellows_bulldog-front.png) | ![Bellows Bulldog back](previews/bellows_bulldog-back.png) | ![Bellows Bulldog left](previews/bellows_bulldog-left.png) |
| Right | Top | Bottom |
| ![Bellows Bulldog right](previews/bellows_bulldog-right.png) | ![Bellows Bulldog top](previews/bellows_bulldog-top.png) | ![Bellows Bulldog bottom](previews/bellows_bulldog-bottom.png) |

## Artwork

| Editor texture | [32 px icon](bellows_bulldog.png) |
| --- | --- |
| ![Bellows Bulldog texture](previews/bellows_bulldog-texture.png) | ![Bellows Bulldog icon](previews/bellows_bulldog-icon.png) |

[Geometry](RP/models/entity/bellows_bulldog.geo.json) · [Animation](RP/animations/bellows_bulldog.animation.json) · [Emissive texture](RP/textures/entity/bellows_bulldog.png) · [Behavior](BP/entities/bellows_bulldog.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
