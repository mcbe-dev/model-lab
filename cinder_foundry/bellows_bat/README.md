# Bellows Bat

It roosts under the hottest flue and fans the coals with two riveted wings. The night crew calls it the draft.

![Bellows Bat 3d](previews/bellows_bat-3d.png)

[Standalone add-on](bellows_bat.mcaddon) · [Blockbench project](bellows_bat.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:bellows_bat ~ ~ ~`. This creature rig has 28 bones and 104 cubes. The entity has 24 health. It plays `fan` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.5 s

![bellows_bat full animation reel](previews/bellows_bat-all.gif)

idle → fly ×4 → fan → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bellows_bat-idle.gif) · 4 s · loop | [Fly](previews/bellows_bat-fly.gif) · 0.7 s · loop |
|:---:|:---:|
| ![bellows_bat idle](previews/bellows_bat-idle.gif) | ![bellows_bat fly](previews/bellows_bat-fly.gif) |

| [Fan](previews/bellows_bat-fan.gif) · 2.8 s · hold | [Hit](previews/bellows_bat-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bellows_bat fan](previews/bellows_bat-fan.gif) | ![bellows_bat hit](previews/bellows_bat-hit.gif) |

[Death](previews/bellows_bat-death.gif) · 2.6 s · hold

![bellows_bat death](previews/bellows_bat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Bellows Bat front](previews/bellows_bat-front.png) | ![Bellows Bat back](previews/bellows_bat-back.png) | ![Bellows Bat left](previews/bellows_bat-left.png) |
| Right | Top | Bottom |
| ![Bellows Bat right](previews/bellows_bat-right.png) | ![Bellows Bat top](previews/bellows_bat-top.png) | ![Bellows Bat bottom](previews/bellows_bat-bottom.png) |

## Artwork

| Editor texture | [32 px icon](bellows_bat.png) |
| --- | --- |
| ![Bellows Bat texture](previews/bellows_bat-texture.png) | ![Bellows Bat icon](previews/bellows_bat-icon.png) |

[Geometry](RP/models/entity/bellows_bat.geo.json) · [Animation](RP/animations/bellows_bat.animation.json) · [Emissive texture](RP/textures/entity/bellows_bat.png) · [Behavior](BP/entities/bellows_bat.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
