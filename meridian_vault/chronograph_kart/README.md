# Chronograph Kart

A wind-up kart built around a pocket watch that lies open on the nose. Its bow is the bumper, a crown click starts the stopwatch hand, gears run along both flanks and a brass key winds the mainspring barrel behind the engine.

![Chronograph Kart 3d](previews/chronograph_kart-3d.png)

[Standalone add-on](chronograph_kart.mcaddon) · [Blockbench project](chronograph_kart.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:chronograph_kart ~ ~ ~`. This rig has 44 bones and 193 cubes.

Parts that turn without end keep one running angle in game: **hour** (0, 90, 180, 240, 300, 420°/s), **minute** (0, 180, 360, 480, 600, 720, 900, 1080°/s), **key** (0, 180, 360, 540, 720, 900, 1080°/s), **gear_r** (0, 90, 180, 240, 270, 280°/s), **gear_l** (0, 90, 180, 240, 270, 280°/s), **pinion_r** (0, 180, 360, 480, 540, 560°/s), **pinion_l** (0, 180, 360, 480, 540, 560°/s). Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

## Driving

Ride it like a horse and steer with the movement keys. The seat is the open cockpit behind the steering wheel. Drive, steering, drift and actions are described in the [collection notes](../#driving-the-racers). The **undefined** is the spinning part. It turns slowly at idle and races when the engine revs.

| Action | Event | Property value |
| --- | --- | --- |
| start | `modelling:start` | 1 |
| boost | `modelling:boost` | 2 |
| nitro | `modelling:nitro` | 3 |
| ramp | `modelling:ramp` | 4 |
| bump | `modelling:bump` | 5 |
| slip | `modelling:slip` | 6 |
| spin | `modelling:spin` | 7 |
| launch | `modelling:launch` | 8 |
| respawn | `modelling:respawn` | 9 |
| item | `modelling:item` | 10 |
| show off | `modelling:show_off` | 11 |
| finish | `modelling:finish` | 12 |

The booster and nitro canisters stow behind the bodywork until needed. Their exhaust uses teal and starlight-blue pixel particles with solid cores that fade near the end of each trail. The chassis stays still at rest and at steady speed. The item orb remains a moving part; tire dust, smoke and drift sparks use the built-in Bedrock particles. Offline tire previews use the vanilla atlas when cached and approximate particle motion. Steering, drift and drive previews show each layer on top of the forward drive. Booster, drift and item clips use a rear three-quarter view.

<!-- clips:start -->

## Animation gallery · 23 clips

### All animations · 44.4 s

![chronograph_kart full animation reel](previews/chronograph_kart-all.gif)

idle → walk → reverse → start → steer left → steer right → drift left → drift right → squat → dive → boost → nitro → ramp → bump → slip → spin → launch → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chronograph_kart-idle.gif) · 2 s · loop | [Walk](previews/chronograph_kart-walk.gif) · 2 s · loop |
|:---:|:---:|
| ![chronograph_kart idle](previews/chronograph_kart-idle.gif) | ![chronograph_kart walk](previews/chronograph_kart-walk.gif) |

| [Reverse](previews/chronograph_kart-reverse.gif) · 4 s · loop | [Start](previews/chronograph_kart-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![chronograph_kart reverse](previews/chronograph_kart-reverse.gif) | ![chronograph_kart start](previews/chronograph_kart-start.gif) |

| [Steer left](previews/chronograph_kart-steer_left.gif) · 0.5 s · hold | [Steer right](previews/chronograph_kart-steer_right.gif) · 0.5 s · hold |
|:---:|:---:|
| ![chronograph_kart steer_left](previews/chronograph_kart-steer_left.gif) | ![chronograph_kart steer_right](previews/chronograph_kart-steer_right.gif) |

| [Drift left](previews/chronograph_kart-drift_left.gif) · 3 s · hold | [Drift right](previews/chronograph_kart-drift_right.gif) · 3 s · hold |
|:---:|:---:|
| ![chronograph_kart drift_left](previews/chronograph_kart-drift_left.gif) | ![chronograph_kart drift_right](previews/chronograph_kart-drift_right.gif) |

| [Squat](previews/chronograph_kart-squat.gif) · 0.4 s · hold | [Dive](previews/chronograph_kart-dive.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chronograph_kart squat](previews/chronograph_kart-squat.gif) | ![chronograph_kart dive](previews/chronograph_kart-dive.gif) |

| [Boost](previews/chronograph_kart-boost.gif) · 1.6 s · hold | [Nitro](previews/chronograph_kart-nitro.gif) · 2.8 s · hold |
|:---:|:---:|
| ![chronograph_kart boost](previews/chronograph_kart-boost.gif) | ![chronograph_kart nitro](previews/chronograph_kart-nitro.gif) |

| [Ramp](previews/chronograph_kart-ramp.gif) · 1.6 s · hold | [Bump](previews/chronograph_kart-bump.gif) · 1.2 s · hold |
|:---:|:---:|
| ![chronograph_kart ramp](previews/chronograph_kart-ramp.gif) | ![chronograph_kart bump](previews/chronograph_kart-bump.gif) |

| [Slip](previews/chronograph_kart-slip.gif) · 1.6 s · hold | [Spin](previews/chronograph_kart-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![chronograph_kart slip](previews/chronograph_kart-slip.gif) | ![chronograph_kart spin](previews/chronograph_kart-spin.gif) |

| [Launch](previews/chronograph_kart-launch.gif) · 2 s · hold | [Respawn](previews/chronograph_kart-respawn.gif) · 1.6 s · hold |
|:---:|:---:|
| ![chronograph_kart launch](previews/chronograph_kart-launch.gif) | ![chronograph_kart respawn](previews/chronograph_kart-respawn.gif) |

| [Item](previews/chronograph_kart-item.gif) · 1.2 s · hold | [Show off](previews/chronograph_kart-show_off.gif) · 2.4 s · hold |
|:---:|:---:|
| ![chronograph_kart item](previews/chronograph_kart-item.gif) | ![chronograph_kart show_off](previews/chronograph_kart-show_off.gif) |

| [Finish](previews/chronograph_kart-finish.gif) · 2.4 s · hold | [Hit](previews/chronograph_kart-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![chronograph_kart finish](previews/chronograph_kart-finish.gif) | ![chronograph_kart hit](previews/chronograph_kart-hit.gif) |

[Death](previews/chronograph_kart-death.gif) · 2.2 s · hold

![chronograph_kart death](previews/chronograph_kart-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Chronograph Kart front](previews/chronograph_kart-front.png) | ![Chronograph Kart back](previews/chronograph_kart-back.png) | ![Chronograph Kart left](previews/chronograph_kart-left.png) |
| Right | Top | Bottom |
| ![Chronograph Kart right](previews/chronograph_kart-right.png) | ![Chronograph Kart top](previews/chronograph_kart-top.png) | ![Chronograph Kart bottom](previews/chronograph_kart-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](chronograph_kart.png) |
| --- | --- |
| ![Chronograph Kart texture](previews/chronograph_kart-texture.png) | ![Chronograph Kart icon](previews/chronograph_kart-icon.png) |

[Geometry](RP/models/entity/chronograph_kart.geo.json) · [Animation](RP/animations/chronograph_kart.animation.json) · [Emissive texture](RP/textures/entity/chronograph_kart.png) · [Behavior](BP/entities/chronograph_kart.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
