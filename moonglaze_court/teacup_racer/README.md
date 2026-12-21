# Teacup Racer

A racing teacup on a gilt saucer. The driver sits inside the cup, the saucer rim keeps the mud off the little wheels, and the lid knob on the tail spins whenever the kettle engine is warm.

![Teacup Racer 3d](previews/teacup_racer-3d.png)

[Standalone add-on](teacup_racer.mcaddon) · [Blockbench project](teacup_racer.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:teacup_racer ~ ~ ~`. This kart rig has 21 bones and 101 cubes. The entity has 40 health. It plays `showoff` every twelve seconds at rest.

## Driving

Use the kart to take its seat. Steering, leaning, drifting and drift sparks are layers that play over every driving state, and the wheels turn with the distance the kart rolls. The `boost` event slides the exhaust unit out of the tail. `nitro` opens the nitro pods inside it as a second stage. [Driving the karts](../README.md#driving-the-karts) lists every layer.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:teacup_racer,c=1] modelling:boost
/event entity @e[type=modelling:teacup_racer,c=1] modelling:nitro
/event entity @e[type=modelling:teacup_racer,c=1] modelling:spin
/event entity @e[type=modelling:teacup_racer,c=1] modelling:launch
/event entity @e[type=modelling:teacup_racer,c=1] modelling:slip
/event entity @e[type=modelling:teacup_racer,c=1] modelling:bump
/event entity @e[type=modelling:teacup_racer,c=1] modelling:respawn
/event entity @e[type=modelling:teacup_racer,c=1] modelling:rev
/event entity @e[type=modelling:teacup_racer,c=1] modelling:finish
/event entity @e[type=modelling:teacup_racer,c=1] modelling:item
```

<!-- clips:start -->

## Animation gallery · 24 clips

### All animations · 52.65 s

![teacup_racer full animation reel](previews/teacup_racer-all.gif)

idle → drive ×3 → reverse ×3 → airborne ×3 → land → wheels → steer → lean → drift left ×3 → drift right ×3 → sparks → boost → nitro → spin → launch → slip → bump → respawn → rev → finish → item → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/teacup_racer-idle.gif) · 2 s · loop | [Drive](previews/teacup_racer-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![teacup_racer idle](previews/teacup_racer-idle.gif) | ![teacup_racer drive](previews/teacup_racer-drive.gif) |

| [Reverse](previews/teacup_racer-reverse.gif) · 1 s · loop | [Airborne](previews/teacup_racer-airborne.gif) · 1 s · loop |
|:---:|:---:|
| ![teacup_racer reverse](previews/teacup_racer-reverse.gif) | ![teacup_racer airborne](previews/teacup_racer-airborne.gif) |

| [Land](previews/teacup_racer-land.gif) · 0.6 s · hold | [Wheels](previews/teacup_racer-wheels.gif) · 1 s · hold |
|:---:|:---:|
| ![teacup_racer land](previews/teacup_racer-land.gif) | ![teacup_racer wheels](previews/teacup_racer-wheels.gif) |

| [Steer](previews/teacup_racer-steer.gif) · 2 s · hold | [Lean](previews/teacup_racer-lean.gif) · 2 s · hold |
|:---:|:---:|
| ![teacup_racer steer](previews/teacup_racer-steer.gif) | ![teacup_racer lean](previews/teacup_racer-lean.gif) |

| [Drift left](previews/teacup_racer-drift_left.gif) · 1 s · loop | [Drift right](previews/teacup_racer-drift_right.gif) · 1 s · loop |
|:---:|:---:|
| ![teacup_racer drift_left](previews/teacup_racer-drift_left.gif) | ![teacup_racer drift_right](previews/teacup_racer-drift_right.gif) |

| [Sparks](previews/teacup_racer-sparks.gif) · 3 s · hold | [Boost](previews/teacup_racer-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![teacup_racer sparks](previews/teacup_racer-sparks.gif) | ![teacup_racer boost](previews/teacup_racer-boost.gif) |

| [Nitro](previews/teacup_racer-nitro.gif) · 3.2 s · hold | [Spin](previews/teacup_racer-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![teacup_racer nitro](previews/teacup_racer-nitro.gif) | ![teacup_racer spin](previews/teacup_racer-spin.gif) |

| [Launch](previews/teacup_racer-launch.gif) · 1.8 s · hold | [Slip](previews/teacup_racer-slip.gif) · 1.4 s · hold |
|:---:|:---:|
| ![teacup_racer launch](previews/teacup_racer-launch.gif) | ![teacup_racer slip](previews/teacup_racer-slip.gif) |

| [Bump](previews/teacup_racer-bump.gif) · 0.9 s · hold | [Respawn](previews/teacup_racer-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![teacup_racer bump](previews/teacup_racer-bump.gif) | ![teacup_racer respawn](previews/teacup_racer-respawn.gif) |

| [Rev](previews/teacup_racer-rev.gif) · 2 s · hold | [Finish](previews/teacup_racer-finish.gif) · 2.4 s · hold |
|:---:|:---:|
| ![teacup_racer rev](previews/teacup_racer-rev.gif) | ![teacup_racer finish](previews/teacup_racer-finish.gif) |

| [Item](previews/teacup_racer-item.gif) · 1.2 s · hold | [Showoff](previews/teacup_racer-showoff.gif) · 2.6 s · hold |
|:---:|:---:|
| ![teacup_racer item](previews/teacup_racer-item.gif) | ![teacup_racer showoff](previews/teacup_racer-showoff.gif) |

| [Hit](previews/teacup_racer-hit.gif) · 0.4 s · hold | [Death](previews/teacup_racer-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![teacup_racer hit](previews/teacup_racer-hit.gif) | ![teacup_racer death](previews/teacup_racer-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Teacup Racer front](previews/teacup_racer-front.png) | ![Teacup Racer back](previews/teacup_racer-back.png) | ![Teacup Racer left](previews/teacup_racer-left.png) |
| Right | Top | Bottom |
| ![Teacup Racer right](previews/teacup_racer-right.png) | ![Teacup Racer top](previews/teacup_racer-top.png) | ![Teacup Racer bottom](previews/teacup_racer-bottom.png) |

## Artwork

| Editor texture | [32 px icon](teacup_racer.png) |
| --- | --- |
| ![Teacup Racer texture](previews/teacup_racer-texture.png) | ![Teacup Racer icon](previews/teacup_racer-icon.png) |

[Geometry](RP/models/entity/teacup_racer.geo.json) · [Animation](RP/animations/teacup_racer.animation.json) · [Emissive texture](RP/textures/entity/teacup_racer.png) · [Behavior](BP/entities/teacup_racer.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
