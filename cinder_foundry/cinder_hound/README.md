# Cinder Hound

A night watch hound with a firebox in its chest and enamel ears that hang to its jaw. It walks the furnace line and shakes the soot off its coat at every corner.

![Cinder Hound 3d](previews/cinder_hound-3d.png)

[Standalone add-on](cinder_hound.mcaddon) · [Blockbench project](cinder_hound.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:cinder_hound ~ ~ ~`. This creature rig has 27 bones and 54 cubes. The entity has 30 health. It plays `shake` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.5 s

![cinder_hound full animation reel](previews/cinder_hound-all.gif)

idle → walk ×3 → shake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cinder_hound-idle.gif) · 4 s · loop | [Walk](previews/cinder_hound-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![cinder_hound idle](previews/cinder_hound-idle.gif) | ![cinder_hound walk](previews/cinder_hound-walk.gif) |

| [Shake](previews/cinder_hound-shake.gif) · 2.4 s · hold | [Hit](previews/cinder_hound-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![cinder_hound shake](previews/cinder_hound-shake.gif) | ![cinder_hound hit](previews/cinder_hound-hit.gif) |

[Death](previews/cinder_hound-death.gif) · 2.4 s · hold

![cinder_hound death](previews/cinder_hound-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Cinder Hound front](previews/cinder_hound-front.png) | ![Cinder Hound back](previews/cinder_hound-back.png) | ![Cinder Hound left](previews/cinder_hound-left.png) |
| Right | Top | Bottom |
| ![Cinder Hound right](previews/cinder_hound-right.png) | ![Cinder Hound top](previews/cinder_hound-top.png) | ![Cinder Hound bottom](previews/cinder_hound-bottom.png) |

## Artwork

| Editor texture | [32 px icon](cinder_hound.png) |
| --- | --- |
| ![Cinder Hound texture](previews/cinder_hound-texture.png) | ![Cinder Hound icon](previews/cinder_hound-icon.png) |

[Geometry](RP/models/entity/cinder_hound.geo.json) · [Animation](RP/animations/cinder_hound.animation.json) · [Emissive texture](RP/textures/entity/cinder_hound.png) · [Behavior](BP/entities/cinder_hound.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
