# Zenith Keeper

An independent astrolabe floats beside the keeper and channels its attacks.

![Zenith Keeper 3d](previews/zenith_keeper-3d.png)

[Standalone add-on](zenith_keeper.mcaddon) · [Blockbench project](zenith_keeper.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:zenith_keeper ~ ~ ~`. This rig has 24 bones and 105 cubes.

The **orrery** turns continuously around the Z axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. During death it slows at a constant rate and stops after 1.4 s. The full reel uses the same clock across clip boundaries.

## Attacks

The astrolabe staff floats beside the keeper, which takes it in hand to aim the lance or to strike the floor for a pulse. The keeper alternates ranged casts and favors a pulse when threatened within three blocks.

| Skill | Impact times | Damage per hit | Pattern |
| --- | --- | --- | --- |
| lance | 1.1 s | 7 | A straight beam strikes a lane up to ten blocks away. |
| pulse | 0.9 s | 5 | A staff slam hits a three-block circle around the keeper. |
| trident | 1.2 s | 5 | Three rays diverge at 28 degrees. Overlapping lanes hit once. |

[Server logic](BP/scripts/runtime.js) · [Attack areas](BP/scripts/spells.js)

Individual attack GIFs use a wider view with a sample target four blocks ahead. The full reel keeps a close view of the caster. A single animated ribbon follows each beam. The keeper fires from its chest gem. The ground stays clear during the windup.

## PixelFX attack textures

The previews below play at 20 fps. Each charge stretches to match its attack windup.

| Sheet | Animation |
| --- | --- |
| [ray](RP/textures/particle/zenith_keeper_ray.png) | ![ray](previews/zenith_keeper-fx-ray.gif) |
| [fork](RP/textures/particle/zenith_keeper_fork.png) | ![fork](previews/zenith_keeper-fx-fork.gif) |
| [lance](RP/textures/particle/zenith_keeper_lance.png) | ![lance](previews/zenith_keeper-fx-lance.gif) |
| [focus](RP/textures/particle/zenith_keeper_focus.png) | ![focus](previews/zenith_keeper-fx-focus.gif) |
| [pulse](RP/textures/particle/zenith_keeper_pulse.png) | ![pulse](previews/zenith_keeper-fx-pulse.gif) |
| [trident](RP/textures/particle/zenith_keeper_trident.png) | ![trident](previews/zenith_keeper-fx-trident.gif) |

<!-- clips:start -->

## Animation gallery · 8 clips

### All animations · 28.45 s

![zenith_keeper full animation reel](previews/zenith_keeper-all.gif)

idle → walk → calibrate → lance → pulse → trident → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/zenith_keeper-idle.gif) · 9.6 s · loop | [Walk](previews/zenith_keeper-walk.gif) · 6 s · loop |
|:---:|:---:|
| ![zenith_keeper idle](previews/zenith_keeper-idle.gif) | ![zenith_keeper walk](previews/zenith_keeper-walk.gif) |

| [Calibrate](previews/zenith_keeper-calibrate.gif) · 3 s · hold | [Lance](previews/zenith_keeper-lance.gif) · 1.9 s · hold |
|:---:|:---:|
| ![zenith_keeper calibrate](previews/zenith_keeper-calibrate.gif) | ![zenith_keeper lance](previews/zenith_keeper-lance.gif) |

| [Pulse](previews/zenith_keeper-pulse.gif) · 1.7 s · hold | [Trident](previews/zenith_keeper-trident.gif) · 2 s · hold |
|:---:|:---:|
| ![zenith_keeper pulse](previews/zenith_keeper-pulse.gif) | ![zenith_keeper trident](previews/zenith_keeper-trident.gif) |

| [Hit](previews/zenith_keeper-hit.gif) · 0.5 s · hold | [Death](previews/zenith_keeper-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![zenith_keeper hit](previews/zenith_keeper-hit.gif) | ![zenith_keeper death](previews/zenith_keeper-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Zenith Keeper front](previews/zenith_keeper-front.png) | ![Zenith Keeper back](previews/zenith_keeper-back.png) | ![Zenith Keeper left](previews/zenith_keeper-left.png) |
| Right | Top | Bottom |
| ![Zenith Keeper right](previews/zenith_keeper-right.png) | ![Zenith Keeper top](previews/zenith_keeper-top.png) | ![Zenith Keeper bottom](previews/zenith_keeper-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](zenith_keeper.png) |
| --- | --- |
| ![Zenith Keeper texture](previews/zenith_keeper-texture.png) | ![Zenith Keeper icon](previews/zenith_keeper-icon.png) |

[Geometry](RP/models/entity/zenith_keeper.geo.json) · [Animation](RP/animations/zenith_keeper.animation.json) · [Emissive texture](RP/textures/entity/zenith_keeper.png) · [Behavior](BP/entities/zenith_keeper.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
