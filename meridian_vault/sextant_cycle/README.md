# Sextant Cycle

A vault motorbike built around a navigator's sextant. The graduated arc cradles the engine, the index arm reads the speed and a brass telescope rides beside the tank. Its booster slides out of the tail cowl.

![Sextant Cycle 3d](previews/sextant_cycle-3d.png)

[Standalone add-on](sextant_cycle.mcaddon) · [Blockbench project](sextant_cycle.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:sextant_cycle ~ ~ ~`. This rig has 33 bones and 191 cubes.

Parts that turn without end keep one running angle in game: **gyro** (180, 360, 540, 720, 900, 1080, 1440°/s). Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

## Driving

Ride it like a horse and steer with the movement keys. The seat is the saddle behind the tank. Drive, steering, drift and actions are described in the [collection notes](../#driving-the-racers). The **gyro** is the spinning part. It turns slowly at idle and races when the engine revs.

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

![sextant_cycle full animation reel](previews/sextant_cycle-all.gif)

idle → walk → reverse → start → steer left → steer right → drift left → drift right → squat → dive → boost → nitro → ramp → bump → slip → spin → launch → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sextant_cycle-idle.gif) · 2 s · loop | [Walk](previews/sextant_cycle-walk.gif) · 2 s · loop |
|:---:|:---:|
| ![sextant_cycle idle](previews/sextant_cycle-idle.gif) | ![sextant_cycle walk](previews/sextant_cycle-walk.gif) |

| [Reverse](previews/sextant_cycle-reverse.gif) · 4 s · loop | [Start](previews/sextant_cycle-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![sextant_cycle reverse](previews/sextant_cycle-reverse.gif) | ![sextant_cycle start](previews/sextant_cycle-start.gif) |

| [Steer left](previews/sextant_cycle-steer_left.gif) · 0.5 s · hold | [Steer right](previews/sextant_cycle-steer_right.gif) · 0.5 s · hold |
|:---:|:---:|
| ![sextant_cycle steer_left](previews/sextant_cycle-steer_left.gif) | ![sextant_cycle steer_right](previews/sextant_cycle-steer_right.gif) |

| [Drift left](previews/sextant_cycle-drift_left.gif) · 3 s · hold | [Drift right](previews/sextant_cycle-drift_right.gif) · 3 s · hold |
|:---:|:---:|
| ![sextant_cycle drift_left](previews/sextant_cycle-drift_left.gif) | ![sextant_cycle drift_right](previews/sextant_cycle-drift_right.gif) |

| [Squat](previews/sextant_cycle-squat.gif) · 0.4 s · hold | [Dive](previews/sextant_cycle-dive.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sextant_cycle squat](previews/sextant_cycle-squat.gif) | ![sextant_cycle dive](previews/sextant_cycle-dive.gif) |

| [Boost](previews/sextant_cycle-boost.gif) · 1.6 s · hold | [Nitro](previews/sextant_cycle-nitro.gif) · 2.8 s · hold |
|:---:|:---:|
| ![sextant_cycle boost](previews/sextant_cycle-boost.gif) | ![sextant_cycle nitro](previews/sextant_cycle-nitro.gif) |

| [Ramp](previews/sextant_cycle-ramp.gif) · 1.6 s · hold | [Bump](previews/sextant_cycle-bump.gif) · 1.2 s · hold |
|:---:|:---:|
| ![sextant_cycle ramp](previews/sextant_cycle-ramp.gif) | ![sextant_cycle bump](previews/sextant_cycle-bump.gif) |

| [Slip](previews/sextant_cycle-slip.gif) · 1.6 s · hold | [Spin](previews/sextant_cycle-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![sextant_cycle slip](previews/sextant_cycle-slip.gif) | ![sextant_cycle spin](previews/sextant_cycle-spin.gif) |

| [Launch](previews/sextant_cycle-launch.gif) · 2 s · hold | [Respawn](previews/sextant_cycle-respawn.gif) · 1.6 s · hold |
|:---:|:---:|
| ![sextant_cycle launch](previews/sextant_cycle-launch.gif) | ![sextant_cycle respawn](previews/sextant_cycle-respawn.gif) |

| [Item](previews/sextant_cycle-item.gif) · 1.2 s · hold | [Show off](previews/sextant_cycle-show_off.gif) · 2.4 s · hold |
|:---:|:---:|
| ![sextant_cycle item](previews/sextant_cycle-item.gif) | ![sextant_cycle show_off](previews/sextant_cycle-show_off.gif) |

| [Finish](previews/sextant_cycle-finish.gif) · 2.4 s · hold | [Hit](previews/sextant_cycle-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sextant_cycle finish](previews/sextant_cycle-finish.gif) | ![sextant_cycle hit](previews/sextant_cycle-hit.gif) |

[Death](previews/sextant_cycle-death.gif) · 2.2 s · hold

![sextant_cycle death](previews/sextant_cycle-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sextant Cycle front](previews/sextant_cycle-front.png) | ![Sextant Cycle back](previews/sextant_cycle-back.png) | ![Sextant Cycle left](previews/sextant_cycle-left.png) |
| Right | Top | Bottom |
| ![Sextant Cycle right](previews/sextant_cycle-right.png) | ![Sextant Cycle top](previews/sextant_cycle-top.png) | ![Sextant Cycle bottom](previews/sextant_cycle-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](sextant_cycle.png) |
| --- | --- |
| ![Sextant Cycle texture](previews/sextant_cycle-texture.png) | ![Sextant Cycle icon](previews/sextant_cycle-icon.png) |

[Geometry](RP/models/entity/sextant_cycle.geo.json) · [Animation](RP/animations/sextant_cycle.animation.json) · [Emissive texture](RP/textures/entity/sextant_cycle.png) · [Behavior](BP/entities/sextant_cycle.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
