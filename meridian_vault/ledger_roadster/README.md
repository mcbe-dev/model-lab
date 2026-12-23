# Ledger Roadster

A long-nosed vault roadster bound like a book. Two ledgers form its hood, the top one opens on its spine, a fan turns in the open radiator below a compass needle and the booster waits behind the gates of a strapped ledger case.

![Ledger Roadster 3d](previews/ledger_roadster-3d.png)

[Standalone add-on](ledger_roadster.mcaddon) · [Blockbench project](ledger_roadster.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:ledger_roadster ~ ~ ~`. This rig has 37 bones and 172 cubes.

Parts that turn without end keep one running angle in game: **fan** (180, 360, 540, 720, 900, 1080, 1440°/s). Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

## Driving

Ride it like a horse and steer with the movement keys. The seat is the open cockpit behind the steering wheel. Drive, steering, drift and actions are described in the [collection notes](../#driving-the-racers). The **compass** is the spinning part. It turns slowly at idle and races when the engine revs.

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

![ledger_roadster full animation reel](previews/ledger_roadster-all.gif)

idle → walk → reverse → start → steer left → steer right → drift left → drift right → squat → dive → boost → nitro → ramp → bump → slip → spin → launch → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ledger_roadster-idle.gif) · 2 s · loop | [Walk](previews/ledger_roadster-walk.gif) · 2 s · loop |
|:---:|:---:|
| ![ledger_roadster idle](previews/ledger_roadster-idle.gif) | ![ledger_roadster walk](previews/ledger_roadster-walk.gif) |

| [Reverse](previews/ledger_roadster-reverse.gif) · 4 s · loop | [Start](previews/ledger_roadster-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![ledger_roadster reverse](previews/ledger_roadster-reverse.gif) | ![ledger_roadster start](previews/ledger_roadster-start.gif) |

| [Steer left](previews/ledger_roadster-steer_left.gif) · 0.5 s · hold | [Steer right](previews/ledger_roadster-steer_right.gif) · 0.5 s · hold |
|:---:|:---:|
| ![ledger_roadster steer_left](previews/ledger_roadster-steer_left.gif) | ![ledger_roadster steer_right](previews/ledger_roadster-steer_right.gif) |

| [Drift left](previews/ledger_roadster-drift_left.gif) · 3 s · hold | [Drift right](previews/ledger_roadster-drift_right.gif) · 3 s · hold |
|:---:|:---:|
| ![ledger_roadster drift_left](previews/ledger_roadster-drift_left.gif) | ![ledger_roadster drift_right](previews/ledger_roadster-drift_right.gif) |

| [Squat](previews/ledger_roadster-squat.gif) · 0.4 s · hold | [Dive](previews/ledger_roadster-dive.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ledger_roadster squat](previews/ledger_roadster-squat.gif) | ![ledger_roadster dive](previews/ledger_roadster-dive.gif) |

| [Boost](previews/ledger_roadster-boost.gif) · 1.6 s · hold | [Nitro](previews/ledger_roadster-nitro.gif) · 2.8 s · hold |
|:---:|:---:|
| ![ledger_roadster boost](previews/ledger_roadster-boost.gif) | ![ledger_roadster nitro](previews/ledger_roadster-nitro.gif) |

| [Ramp](previews/ledger_roadster-ramp.gif) · 1.6 s · hold | [Bump](previews/ledger_roadster-bump.gif) · 1.2 s · hold |
|:---:|:---:|
| ![ledger_roadster ramp](previews/ledger_roadster-ramp.gif) | ![ledger_roadster bump](previews/ledger_roadster-bump.gif) |

| [Slip](previews/ledger_roadster-slip.gif) · 1.6 s · hold | [Spin](previews/ledger_roadster-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![ledger_roadster slip](previews/ledger_roadster-slip.gif) | ![ledger_roadster spin](previews/ledger_roadster-spin.gif) |

| [Launch](previews/ledger_roadster-launch.gif) · 2 s · hold | [Respawn](previews/ledger_roadster-respawn.gif) · 1.6 s · hold |
|:---:|:---:|
| ![ledger_roadster launch](previews/ledger_roadster-launch.gif) | ![ledger_roadster respawn](previews/ledger_roadster-respawn.gif) |

| [Item](previews/ledger_roadster-item.gif) · 1.2 s · hold | [Show off](previews/ledger_roadster-show_off.gif) · 2.4 s · hold |
|:---:|:---:|
| ![ledger_roadster item](previews/ledger_roadster-item.gif) | ![ledger_roadster show_off](previews/ledger_roadster-show_off.gif) |

| [Finish](previews/ledger_roadster-finish.gif) · 2.4 s · hold | [Hit](previews/ledger_roadster-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ledger_roadster finish](previews/ledger_roadster-finish.gif) | ![ledger_roadster hit](previews/ledger_roadster-hit.gif) |

[Death](previews/ledger_roadster-death.gif) · 2.2 s · hold

![ledger_roadster death](previews/ledger_roadster-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ledger Roadster front](previews/ledger_roadster-front.png) | ![Ledger Roadster back](previews/ledger_roadster-back.png) | ![Ledger Roadster left](previews/ledger_roadster-left.png) |
| Right | Top | Bottom |
| ![Ledger Roadster right](previews/ledger_roadster-right.png) | ![Ledger Roadster top](previews/ledger_roadster-top.png) | ![Ledger Roadster bottom](previews/ledger_roadster-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](ledger_roadster.png) |
| --- | --- |
| ![Ledger Roadster texture](previews/ledger_roadster-texture.png) | ![Ledger Roadster icon](previews/ledger_roadster-icon.png) |

[Geometry](RP/models/entity/ledger_roadster.geo.json) · [Animation](RP/animations/ledger_roadster.animation.json) · [Emissive texture](RP/textures/entity/ledger_roadster.png) · [Behavior](BP/entities/ledger_roadster.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
