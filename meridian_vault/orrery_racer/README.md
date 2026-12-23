# Orrery Racer

An open-wheel vault racer with a starlight headlamp in its nose. Behind the seat the engine turns a brass orrery: a sun, an inner planet on an arm and an outer planet that rides the great ring. Its booster hides inside the engine until a boost slides it out.

![Orrery Racer 3d](previews/orrery_racer-3d.png)

[Standalone add-on](orrery_racer.mcaddon) · [Blockbench project](orrery_racer.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:orrery_racer ~ ~ ~`. This rig has 38 bones and 189 cubes.

Parts that turn without end keep one running angle in game: **ring** (90, 180, 360, 675, 900, 1125°/s), **arm** (180, 360, 720, 1080, 1440, 1800°/s), **sun** (90, 180, 405, 540, 675°/s). Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

## Driving

Ride it like a horse and steer with the movement keys. The seat is the open cockpit behind the steering wheel. Drive, steering, drift and actions are described in the [collection notes](../#driving-the-racers). The **ring** is the spinning part. It turns slowly at idle and races when the engine revs.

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

![orrery_racer full animation reel](previews/orrery_racer-all.gif)

idle → walk → reverse → start → steer left → steer right → drift left → drift right → squat → dive → boost → nitro → ramp → bump → slip → spin → launch → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/orrery_racer-idle.gif) · 2 s · loop | [Walk](previews/orrery_racer-walk.gif) · 2 s · loop |
|:---:|:---:|
| ![orrery_racer idle](previews/orrery_racer-idle.gif) | ![orrery_racer walk](previews/orrery_racer-walk.gif) |

| [Reverse](previews/orrery_racer-reverse.gif) · 4 s · loop | [Start](previews/orrery_racer-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![orrery_racer reverse](previews/orrery_racer-reverse.gif) | ![orrery_racer start](previews/orrery_racer-start.gif) |

| [Steer left](previews/orrery_racer-steer_left.gif) · 0.5 s · hold | [Steer right](previews/orrery_racer-steer_right.gif) · 0.5 s · hold |
|:---:|:---:|
| ![orrery_racer steer_left](previews/orrery_racer-steer_left.gif) | ![orrery_racer steer_right](previews/orrery_racer-steer_right.gif) |

| [Drift left](previews/orrery_racer-drift_left.gif) · 3 s · hold | [Drift right](previews/orrery_racer-drift_right.gif) · 3 s · hold |
|:---:|:---:|
| ![orrery_racer drift_left](previews/orrery_racer-drift_left.gif) | ![orrery_racer drift_right](previews/orrery_racer-drift_right.gif) |

| [Squat](previews/orrery_racer-squat.gif) · 0.4 s · hold | [Dive](previews/orrery_racer-dive.gif) · 0.4 s · hold |
|:---:|:---:|
| ![orrery_racer squat](previews/orrery_racer-squat.gif) | ![orrery_racer dive](previews/orrery_racer-dive.gif) |

| [Boost](previews/orrery_racer-boost.gif) · 1.6 s · hold | [Nitro](previews/orrery_racer-nitro.gif) · 2.8 s · hold |
|:---:|:---:|
| ![orrery_racer boost](previews/orrery_racer-boost.gif) | ![orrery_racer nitro](previews/orrery_racer-nitro.gif) |

| [Ramp](previews/orrery_racer-ramp.gif) · 1.6 s · hold | [Bump](previews/orrery_racer-bump.gif) · 1.2 s · hold |
|:---:|:---:|
| ![orrery_racer ramp](previews/orrery_racer-ramp.gif) | ![orrery_racer bump](previews/orrery_racer-bump.gif) |

| [Slip](previews/orrery_racer-slip.gif) · 1.6 s · hold | [Spin](previews/orrery_racer-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![orrery_racer slip](previews/orrery_racer-slip.gif) | ![orrery_racer spin](previews/orrery_racer-spin.gif) |

| [Launch](previews/orrery_racer-launch.gif) · 2 s · hold | [Respawn](previews/orrery_racer-respawn.gif) · 1.6 s · hold |
|:---:|:---:|
| ![orrery_racer launch](previews/orrery_racer-launch.gif) | ![orrery_racer respawn](previews/orrery_racer-respawn.gif) |

| [Item](previews/orrery_racer-item.gif) · 1.2 s · hold | [Show off](previews/orrery_racer-show_off.gif) · 2.4 s · hold |
|:---:|:---:|
| ![orrery_racer item](previews/orrery_racer-item.gif) | ![orrery_racer show_off](previews/orrery_racer-show_off.gif) |

| [Finish](previews/orrery_racer-finish.gif) · 2.4 s · hold | [Hit](previews/orrery_racer-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![orrery_racer finish](previews/orrery_racer-finish.gif) | ![orrery_racer hit](previews/orrery_racer-hit.gif) |

[Death](previews/orrery_racer-death.gif) · 2.2 s · hold

![orrery_racer death](previews/orrery_racer-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Orrery Racer front](previews/orrery_racer-front.png) | ![Orrery Racer back](previews/orrery_racer-back.png) | ![Orrery Racer left](previews/orrery_racer-left.png) |
| Right | Top | Bottom |
| ![Orrery Racer right](previews/orrery_racer-right.png) | ![Orrery Racer top](previews/orrery_racer-top.png) | ![Orrery Racer bottom](previews/orrery_racer-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](orrery_racer.png) |
| --- | --- |
| ![Orrery Racer texture](previews/orrery_racer-texture.png) | ![Orrery Racer icon](previews/orrery_racer-icon.png) |

[Geometry](RP/models/entity/orrery_racer.geo.json) · [Animation](RP/animations/orrery_racer.animation.json) · [Emissive texture](RP/textures/entity/orrery_racer.png) · [Behavior](BP/entities/orrery_racer.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
