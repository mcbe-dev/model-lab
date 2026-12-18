# Zenith Keeper

The keeper raises a forked astrolabe to reset the vault clock.

![Zenith Keeper 3d](previews/zenith_keeper-3d.png)

[Standalone add-on](zenith_keeper.mcaddon) · [Blockbench project](zenith_keeper.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:zenith_keeper ~ ~ ~`. This passive rig has 6 bones and 97 cubes.

The **orrery** turns continuously around the Z axis. The editor loops contain one full turn each. In Bedrock a persistent clock carries the angle through the gesture and hit response. Only the speed changes, from 37.5°/s at rest to 60°/s while moving and 75°/s during the gesture. The full reel uses the same clock across clip boundaries.

<!-- clips:start -->

## Animation gallery · 4 clips

### All animations · 18.35 s

![zenith_keeper full animation reel](previews/zenith_keeper-all.gif)

idle → walk → calibrate → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/zenith_keeper-idle.gif) · 9.6 s · loop | [Walk](previews/zenith_keeper-walk.gif) · 6 s · loop |
|:---:|:---:|
| ![zenith_keeper idle](previews/zenith_keeper-idle.gif) | ![zenith_keeper walk](previews/zenith_keeper-walk.gif) |

| [Calibrate](previews/zenith_keeper-calibrate.gif) · 1.6 s · once | [Hit](previews/zenith_keeper-hit.gif) · 0.4 s · once |
|:---:|:---:|
| ![zenith_keeper calibrate](previews/zenith_keeper-calibrate.gif) | ![zenith_keeper hit](previews/zenith_keeper-hit.gif) |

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
