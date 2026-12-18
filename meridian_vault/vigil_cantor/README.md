# Vigil Cantor

A choir of blue flames keeps time in the unlit stacks. The cantor swings two censers beneath a double brass crown.

![Vigil Cantor 3d](previews/vigil_cantor-3d.png)

[Standalone add-on](vigil_cantor.mcaddon) · [Blockbench project](vigil_cantor.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:vigil_cantor ~ ~ ~`. This passive rig has 6 bones and 49 cubes.

The **crown** turns continuously around the Y axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. The full reel uses the same clock across clip boundaries.

<!-- clips:start -->

## Animation gallery · 4 clips

### All animations · 18.35 s

![vigil_cantor full animation reel](previews/vigil_cantor-all.gif)

idle → walk → chime → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/vigil_cantor-idle.gif) · 9.6 s · loop | [Walk](previews/vigil_cantor-walk.gif) · 6 s · loop |
|:---:|:---:|
| ![vigil_cantor idle](previews/vigil_cantor-idle.gif) | ![vigil_cantor walk](previews/vigil_cantor-walk.gif) |

| [Chime](previews/vigil_cantor-chime.gif) · 1.6 s · once | [Hit](previews/vigil_cantor-hit.gif) · 0.4 s · once |
|:---:|:---:|
| ![vigil_cantor chime](previews/vigil_cantor-chime.gif) | ![vigil_cantor hit](previews/vigil_cantor-hit.gif) |

<!-- clips:end -->

## Spirit fire

| Wick | Hanging embers |
| --- | --- |
| ![Vigil Cantor wick](previews/vigil_cantor-wick.gif) | ![Vigil Cantor ember](previews/vigil_cantor-ember.gif) |

The [wick](RP/particles/vault_wick.particle.json) and [ember](RP/particles/vault_ember.particle.json) billboards attach to three locators. The editor project contains the physical rig and locators. The resource pack supplies the fire. Offline previews sample the same two sprite sheets.

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Vigil Cantor front](previews/vigil_cantor-front.png) | ![Vigil Cantor back](previews/vigil_cantor-back.png) | ![Vigil Cantor left](previews/vigil_cantor-left.png) |
| Right | Top | Bottom |
| ![Vigil Cantor right](previews/vigil_cantor-right.png) | ![Vigil Cantor top](previews/vigil_cantor-top.png) | ![Vigil Cantor bottom](previews/vigil_cantor-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](vigil_cantor.png) |
| --- | --- |
| ![Vigil Cantor texture](previews/vigil_cantor-texture.png) | ![Vigil Cantor icon](previews/vigil_cantor-icon.png) |

[Geometry](RP/models/entity/vigil_cantor.geo.json) · [Animation](RP/animations/vigil_cantor.animation.json) · [Emissive texture](RP/textures/entity/vigil_cantor.png) · [Behavior](BP/entities/vigil_cantor.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
