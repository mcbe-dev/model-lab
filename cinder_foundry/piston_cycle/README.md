# Piston Cycle

A racing cycle with a boiler for a tank and a piston that hammers the rear wheel round. The tail hides a thruster that the yard riders swear is not allowed.

![Piston Cycle 3d](previews/piston_cycle-3d.png)

[Standalone add-on](piston_cycle.mcaddon) · [Blockbench project](piston_cycle.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:piston_cycle ~ ~ ~`. This vehicle rig has 40 bones and 146 cubes. The entity has 30 health. It plays `showoff` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:piston_cycle,c=1] modelling:start
/event entity @e[type=modelling:piston_cycle,c=1] modelling:boost
/event entity @e[type=modelling:piston_cycle,c=1] modelling:nitro
/event entity @e[type=modelling:piston_cycle,c=1] modelling:item
/event entity @e[type=modelling:piston_cycle,c=1] modelling:spin
/event entity @e[type=modelling:piston_cycle,c=1] modelling:slip
/event entity @e[type=modelling:piston_cycle,c=1] modelling:bump
/event entity @e[type=modelling:piston_cycle,c=1] modelling:launch
/event entity @e[type=modelling:piston_cycle,c=1] modelling:respawn
/event entity @e[type=modelling:piston_cycle,c=1] modelling:finish
```

## Driving

Use the cycle to take its seat, then steer with the movement keys. It is a machine: every motion comes from the wheels, the springs, the steering linkage or a part that slides out of the body.

## Clip order

| Group | Clips | How they connect |
| --- | --- | --- |
| Base states | `idle`, `drive`, `reverse` | The main controller crossfades them over 0.25 s. Wheel spin lives in its own layer, so it never stops or winds back when the state changes. |
| Layers | `wheels`, `engine`, `steer_left`, `steer_right`, `drift_left`, `drift_right`, `drift_charge`, `accelerate`, `brake` | `wheels` follows the signed ground speed and wraps after every full turn. Steering and the drift charge fade in and out with smoothed weights. Drift blends over 0.3 s from its own controller. |
| Air | `airborne`, `land` | The springs extend in the air. `land` starts from that pose, compresses and settles back to `idle`. |
| Actions | `start`, `boost`, `nitro`, `item`, `showoff`, `spin`, `slip`, `bump`, `launch`, `respawn`, `finish` | Every action starts and ends in the base pose. Nitro begins with the same deploy as boost and adds its second stage. Spin and finish end on whole turns. Steering and drift stay on during start, boost, nitro and item. |
| Reactions | `hit`, `death` | Hit recoils and settles by 0.4 s. Death drops the engine on its springs and holds while the glow cools. |

```text
/event entity @e[type=modelling:piston_cycle,c=1] modelling:drift_left
/event entity @e[type=modelling:piston_cycle,c=1] modelling:drift_right
/event entity @e[type=modelling:piston_cycle,c=1] modelling:drift_end
```

The layer previews show each layer over `drive` as its weight rises and falls. The live seat height, steering sign and drive speeds are untested in game.

<!-- clips:start -->

## Animation gallery · 27 clips

### All animations · 58.4 s

![piston_cycle full animation reel](previews/piston_cycle-all.gif)

idle → drive ×3 → reverse ×3 → wheels ×3 → engine → steer left → steer right → drift left → drift right → drift charge → accelerate → brake → airborne → land → start → boost → nitro → item → showoff → spin → slip → bump → launch → respawn → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/piston_cycle-idle.gif) · 2 s · loop | [Drive](previews/piston_cycle-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![piston_cycle idle](previews/piston_cycle-idle.gif) | ![piston_cycle drive](previews/piston_cycle-drive.gif) |

| [Reverse](previews/piston_cycle-reverse.gif) · 1 s · loop | [Wheels](previews/piston_cycle-wheels.gif) · 1 s · loop |
|:---:|:---:|
| ![piston_cycle reverse](previews/piston_cycle-reverse.gif) | ![piston_cycle wheels](previews/piston_cycle-wheels.gif) |

| [Engine](previews/piston_cycle-engine.gif) · 2 s · loop | [Steer left](previews/piston_cycle-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![piston_cycle engine](previews/piston_cycle-engine.gif) | ![piston_cycle steer_left](previews/piston_cycle-steer_left.gif) |

| [Steer right](previews/piston_cycle-steer_right.gif) · 2 s · loop | [Drift left](previews/piston_cycle-drift_left.gif) · 3 s · loop |
|:---:|:---:|
| ![piston_cycle steer_right](previews/piston_cycle-steer_right.gif) | ![piston_cycle drift_left](previews/piston_cycle-drift_left.gif) |

| [Drift right](previews/piston_cycle-drift_right.gif) · 3 s · loop | [Drift charge](previews/piston_cycle-drift_charge.gif) · 3 s · hold |
|:---:|:---:|
| ![piston_cycle drift_right](previews/piston_cycle-drift_right.gif) | ![piston_cycle drift_charge](previews/piston_cycle-drift_charge.gif) |

| [Accelerate](previews/piston_cycle-accelerate.gif) · 2 s · loop | [Brake](previews/piston_cycle-brake.gif) · 2 s · loop |
|:---:|:---:|
| ![piston_cycle accelerate](previews/piston_cycle-accelerate.gif) | ![piston_cycle brake](previews/piston_cycle-brake.gif) |

| [Airborne](previews/piston_cycle-airborne.gif) · 1 s · hold | [Land](previews/piston_cycle-land.gif) · 0.6 s · hold |
|:---:|:---:|
| ![piston_cycle airborne](previews/piston_cycle-airborne.gif) | ![piston_cycle land](previews/piston_cycle-land.gif) |

| [Start](previews/piston_cycle-start.gif) · 3 s · hold | [Boost](previews/piston_cycle-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![piston_cycle start](previews/piston_cycle-start.gif) | ![piston_cycle boost](previews/piston_cycle-boost.gif) |

| [Nitro](previews/piston_cycle-nitro.gif) · 3 s · hold | [Item](previews/piston_cycle-item.gif) · 0.8 s · hold |
|:---:|:---:|
| ![piston_cycle nitro](previews/piston_cycle-nitro.gif) | ![piston_cycle item](previews/piston_cycle-item.gif) |

| [Showoff](previews/piston_cycle-showoff.gif) · 2.4 s · hold | [Spin](previews/piston_cycle-spin.gif) · 1.4 s · hold |
|:---:|:---:|
| ![piston_cycle showoff](previews/piston_cycle-showoff.gif) | ![piston_cycle spin](previews/piston_cycle-spin.gif) |

| [Slip](previews/piston_cycle-slip.gif) · 1.2 s · hold | [Bump](previews/piston_cycle-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![piston_cycle slip](previews/piston_cycle-slip.gif) | ![piston_cycle bump](previews/piston_cycle-bump.gif) |

| [Launch](previews/piston_cycle-launch.gif) · 1.8 s · hold | [Respawn](previews/piston_cycle-respawn.gif) · 1.6 s · hold |
|:---:|:---:|
| ![piston_cycle launch](previews/piston_cycle-launch.gif) | ![piston_cycle respawn](previews/piston_cycle-respawn.gif) |

| [Finish](previews/piston_cycle-finish.gif) · 2.4 s · hold | [Hit](previews/piston_cycle-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![piston_cycle finish](previews/piston_cycle-finish.gif) | ![piston_cycle hit](previews/piston_cycle-hit.gif) |

[Death](previews/piston_cycle-death.gif) · 2.2 s · hold

![piston_cycle death](previews/piston_cycle-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Piston Cycle front](previews/piston_cycle-front.png) | ![Piston Cycle back](previews/piston_cycle-back.png) | ![Piston Cycle left](previews/piston_cycle-left.png) |
| Right | Top | Bottom |
| ![Piston Cycle right](previews/piston_cycle-right.png) | ![Piston Cycle top](previews/piston_cycle-top.png) | ![Piston Cycle bottom](previews/piston_cycle-bottom.png) |

## Artwork

| Editor texture | [32 px icon](piston_cycle.png) |
| --- | --- |
| ![Piston Cycle texture](previews/piston_cycle-texture.png) | ![Piston Cycle icon](previews/piston_cycle-icon.png) |

[Geometry](RP/models/entity/piston_cycle.geo.json) · [Animation](RP/animations/piston_cycle.animation.json) · [Emissive texture](RP/textures/entity/piston_cycle.png) · [Behavior](BP/entities/piston_cycle.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
