# Crescent Cycle

A racing motorcycle whose fairing is a crescent moon with the headlamp cradled between its horns. It leans on a gilt kickstand while it waits and folds the stand away the moment its rider pulls off.

![Crescent Cycle 3d](previews/crescent_cycle-3d.png)

[Standalone add-on](crescent_cycle.mcaddon) · [Blockbench project](crescent_cycle.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:crescent_cycle ~ ~ ~`. This kart rig has 21 bones and 114 cubes. The entity has 35 health. It plays `showoff` every twelve seconds at rest.

## Driving

Use the kart to take its saddle. Steering, leaning, drifting and drift sparks are layers that play over every driving state, and the wheels turn with the distance the kart rolls. The `boost` event slides the exhaust unit out of the tail. `nitro` opens the nitro pods inside it as a second stage. [Driving the karts](../README.md#driving-the-karts) lists every layer.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:boost
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:nitro
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:spin
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:launch
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:slip
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:bump
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:respawn
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:rev
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:finish
/event entity @e[type=modelling:crescent_cycle,c=1] modelling:item
```

<!-- clips:start -->

## Animation gallery · 24 clips

### All animations · 54.25 s

![crescent_cycle full animation reel](previews/crescent_cycle-all.gif)

idle → drive ×3 → reverse ×3 → airborne ×3 → land → wheels → steer → lean → drift left ×3 → drift right ×3 → sparks → boost → nitro → spin → launch → slip → bump → respawn → rev → finish → item → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/crescent_cycle-idle.gif) · 2 s · loop | [Drive](previews/crescent_cycle-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![crescent_cycle idle](previews/crescent_cycle-idle.gif) | ![crescent_cycle drive](previews/crescent_cycle-drive.gif) |

| [Reverse](previews/crescent_cycle-reverse.gif) · 1 s · loop | [Airborne](previews/crescent_cycle-airborne.gif) · 1 s · loop |
|:---:|:---:|
| ![crescent_cycle reverse](previews/crescent_cycle-reverse.gif) | ![crescent_cycle airborne](previews/crescent_cycle-airborne.gif) |

| [Land](previews/crescent_cycle-land.gif) · 0.6 s · hold | [Wheels](previews/crescent_cycle-wheels.gif) · 1 s · hold |
|:---:|:---:|
| ![crescent_cycle land](previews/crescent_cycle-land.gif) | ![crescent_cycle wheels](previews/crescent_cycle-wheels.gif) |

| [Steer](previews/crescent_cycle-steer.gif) · 2 s · hold | [Lean](previews/crescent_cycle-lean.gif) · 2 s · hold |
|:---:|:---:|
| ![crescent_cycle steer](previews/crescent_cycle-steer.gif) | ![crescent_cycle lean](previews/crescent_cycle-lean.gif) |

| [Drift left](previews/crescent_cycle-drift_left.gif) · 1 s · loop | [Drift right](previews/crescent_cycle-drift_right.gif) · 1 s · loop |
|:---:|:---:|
| ![crescent_cycle drift_left](previews/crescent_cycle-drift_left.gif) | ![crescent_cycle drift_right](previews/crescent_cycle-drift_right.gif) |

| [Sparks](previews/crescent_cycle-sparks.gif) · 3 s · hold | [Boost](previews/crescent_cycle-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![crescent_cycle sparks](previews/crescent_cycle-sparks.gif) | ![crescent_cycle boost](previews/crescent_cycle-boost.gif) |

| [Nitro](previews/crescent_cycle-nitro.gif) · 3.2 s · hold | [Spin](previews/crescent_cycle-spin.gif) · 1.8 s · hold |
|:---:|:---:|
| ![crescent_cycle nitro](previews/crescent_cycle-nitro.gif) | ![crescent_cycle spin](previews/crescent_cycle-spin.gif) |

| [Launch](previews/crescent_cycle-launch.gif) · 1.8 s · hold | [Slip](previews/crescent_cycle-slip.gif) · 1.4 s · hold |
|:---:|:---:|
| ![crescent_cycle launch](previews/crescent_cycle-launch.gif) | ![crescent_cycle slip](previews/crescent_cycle-slip.gif) |

| [Bump](previews/crescent_cycle-bump.gif) · 0.9 s · hold | [Respawn](previews/crescent_cycle-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![crescent_cycle bump](previews/crescent_cycle-bump.gif) | ![crescent_cycle respawn](previews/crescent_cycle-respawn.gif) |

| [Rev](previews/crescent_cycle-rev.gif) · 2 s · hold | [Finish](previews/crescent_cycle-finish.gif) · 3 s · hold |
|:---:|:---:|
| ![crescent_cycle rev](previews/crescent_cycle-rev.gif) | ![crescent_cycle finish](previews/crescent_cycle-finish.gif) |

| [Item](previews/crescent_cycle-item.gif) · 1.4 s · hold | [Showoff](previews/crescent_cycle-showoff.gif) · 3 s · hold |
|:---:|:---:|
| ![crescent_cycle item](previews/crescent_cycle-item.gif) | ![crescent_cycle showoff](previews/crescent_cycle-showoff.gif) |

| [Hit](previews/crescent_cycle-hit.gif) · 0.4 s · hold | [Death](previews/crescent_cycle-death.gif) · 2.6 s · hold |
|:---:|:---:|
| ![crescent_cycle hit](previews/crescent_cycle-hit.gif) | ![crescent_cycle death](previews/crescent_cycle-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Crescent Cycle front](previews/crescent_cycle-front.png) | ![Crescent Cycle back](previews/crescent_cycle-back.png) | ![Crescent Cycle left](previews/crescent_cycle-left.png) |
| Right | Top | Bottom |
| ![Crescent Cycle right](previews/crescent_cycle-right.png) | ![Crescent Cycle top](previews/crescent_cycle-top.png) | ![Crescent Cycle bottom](previews/crescent_cycle-bottom.png) |

## Artwork

| Editor texture | [32 px icon](crescent_cycle.png) |
| --- | --- |
| ![Crescent Cycle texture](previews/crescent_cycle-texture.png) | ![Crescent Cycle icon](previews/crescent_cycle-icon.png) |

[Geometry](RP/models/entity/crescent_cycle.geo.json) · [Animation](RP/animations/crescent_cycle.animation.json) · [Emissive texture](RP/textures/entity/crescent_cycle.png) · [Behavior](BP/entities/crescent_cycle.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
