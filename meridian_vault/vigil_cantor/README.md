# Vigil Cantor

A choir of blue flames keeps time in the unlit stacks. The candle-headed cantor swings two censers beneath a turning crown of lights.

![Vigil Cantor 3d](previews/vigil_cantor-3d.png)

[Standalone add-on](vigil_cantor.mcaddon) · [Blockbench project](vigil_cantor.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:vigil_cantor ~ ~ ~`. This rig has 22 bones and 74 cubes.

The **crown** turns continuously around the Y axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. During death it slows at a constant rate and stops after 1.4 s. The full reel uses the same clock across clip boundaries.

## Attacks

The rotating clock alternates three patterns. A cast locks on the initial target position.

| Skill | Impact times | Damage per hit | Pattern |
| --- | --- | --- | --- |
| echo | 0.8 s, 1.5 s | 4 | Two delayed detonations strike the same targeted spot. |
| stasis | 1 s, 1.6 s, 2.2 s | 2 | A persistent field slows players for two seconds on each pulse. |
| cross | 1.2 s | 6 | Two perpendicular lines strike through the targeted position. |

[Server logic](BP/scripts/runtime.js) · [Attack areas](BP/scripts/spells.js)

Individual attack GIFs use a wider view with a sample target four blocks ahead. The full reel keeps a close view of the caster. A single animated ribbon follows each beam. The keeper fires from its chest gem. The ground stays clear during the windup.

## PixelFX attack textures

The previews below play at 20 fps. Each charge stretches to match its attack windup.

| Sheet | Animation |
| --- | --- |
| [ray](RP/textures/particle/vigil_cantor_ray.png) | ![ray](previews/vigil_cantor-fx-ray.gif) |
| [echo](RP/textures/particle/vigil_cantor_echo.png) | ![echo](previews/vigil_cantor-fx-echo.gif) |
| [orbit](RP/textures/particle/vigil_cantor_orbit.png) | ![orbit](previews/vigil_cantor-fx-orbit.gif) |
| [lance](RP/textures/particle/vigil_cantor_lance.png) | ![lance](previews/vigil_cantor-fx-lance.gif) |
| [stasis](RP/textures/particle/vigil_cantor_stasis.png) | ![stasis](previews/vigil_cantor-fx-stasis.gif) |
| [cross](RP/textures/particle/vigil_cantor_cross.png) | ![cross](previews/vigil_cantor-fx-cross.gif) |

<!-- clips:start -->

## Animation gallery · 8 clips

### All animations · 29.95 s

![vigil_cantor full animation reel](previews/vigil_cantor-all.gif)

idle → walk → chime → echo → stasis → cross → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/vigil_cantor-idle.gif) · 9.6 s · loop | [Walk](previews/vigil_cantor-walk.gif) · 6 s · loop |
|:---:|:---:|
| ![vigil_cantor idle](previews/vigil_cantor-idle.gif) | ![vigil_cantor walk](previews/vigil_cantor-walk.gif) |

| [Chime](previews/vigil_cantor-chime.gif) · 2.8 s · hold | [Echo](previews/vigil_cantor-echo.gif) · 2.3 s · hold |
|:---:|:---:|
| ![vigil_cantor chime](previews/vigil_cantor-chime.gif) | ![vigil_cantor echo](previews/vigil_cantor-echo.gif) |

| [Stasis](previews/vigil_cantor-stasis.gif) · 3 s · hold | [Cross](previews/vigil_cantor-cross.gif) · 2 s · hold |
|:---:|:---:|
| ![vigil_cantor stasis](previews/vigil_cantor-stasis.gif) | ![vigil_cantor cross](previews/vigil_cantor-cross.gif) |

| [Hit](previews/vigil_cantor-hit.gif) · 0.5 s · hold | [Death](previews/vigil_cantor-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![vigil_cantor hit](previews/vigil_cantor-hit.gif) | ![vigil_cantor death](previews/vigil_cantor-death.gif) |

<!-- clips:end -->

## Spirit fire

| Wick | Censer flames |
| --- | --- |
| ![Vigil Cantor wick](previews/vigil_cantor-wick.gif) | ![Vigil Cantor ember](previews/vigil_cantor-ember.gif) |

Three double-sided planes stand on the wick and on the coals of both censers. The [camera animation](RP/animations/vigil_cantor.animation.json) adjusts pitch and yaw relative to the entity. The [render controller](RP/render_controllers/vigil_cantor.json) selects one of twelve atlas frames per flame at 10 fps. Blockbench shows the first frame. Offline previews approximate the camera-facing orientation. Test the sides, overhead view and third-person camera in Bedrock.

The hands share the keeper's golden cast flare. Only the target receives the blue fire pillar.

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
