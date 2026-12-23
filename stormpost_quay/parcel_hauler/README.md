# Parcel Hauler

A parcel van cut down to a race kart. It is the heaviest machine on the grid, hauls a strapped airmail parcel behind its roll cage and shrugs off a bump that would spin the others. Its back doors hide a brass booster.

![Parcel Hauler 3d](previews/parcel_hauler-3d.png)

[Standalone add-on](parcel_hauler.mcaddon) · [Blockbench project](parcel_hauler.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:parcel_hauler ~ ~ ~`, then ride it with the interact button. This race kart rig has 26 bones and 162 cubes, and the vehicle has 60 health. It plays `idle`, `drive`, `reverse`, `air` and `land` from its own movement. The `wheels`, `throttle`, `steer`, `drift_left`, `drift_right` clips are layers: the wheels turn by distance, steering and throttle follow the turn rate and the change of speed, and each drift blends in by its drift stage.

## Commanded clips

These clips run from entity events. The drift events `drift_left`, `drift_right`, `drift_charge` and `drift_end` set the drift layer and its stage.

```text
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:start
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:boost
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:nitro
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:item
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:bump
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:spin
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:launch
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:respawn
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:finish
/event entity @e[type=modelling:parcel_hauler,c=1] modelling:showoff
```

<!-- clips:start -->

## Animation gallery · 22 clips

### All animations · 50.65 s

![parcel_hauler full animation reel](previews/parcel_hauler-all.gif)

idle → start → wheels → drive ×3 → throttle → steer → drift left → drift right → boost → nitro → item → air ×4 → land → bump → spin → launch → respawn → reverse ×2 → finish → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/parcel_hauler-idle.gif) · 2 s · loop | [Start](previews/parcel_hauler-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![parcel_hauler idle](previews/parcel_hauler-idle.gif) | ![parcel_hauler start](previews/parcel_hauler-start.gif) |

| [Wheels](previews/parcel_hauler-wheels.gif) · 2 s · loop | [Drive](previews/parcel_hauler-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![parcel_hauler wheels](previews/parcel_hauler-wheels.gif) | ![parcel_hauler drive](previews/parcel_hauler-drive.gif) |

| [Throttle](previews/parcel_hauler-throttle.gif) · 4 s · loop | [Steer](previews/parcel_hauler-steer.gif) · 4 s · loop |
|:---:|:---:|
| ![parcel_hauler throttle](previews/parcel_hauler-throttle.gif) | ![parcel_hauler steer](previews/parcel_hauler-steer.gif) |

| [Drift left](previews/parcel_hauler-drift_left.gif) · 3 s · loop | [Drift right](previews/parcel_hauler-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![parcel_hauler drift_left](previews/parcel_hauler-drift_left.gif) | ![parcel_hauler drift_right](previews/parcel_hauler-drift_right.gif) |

| [Boost](previews/parcel_hauler-boost.gif) · 1.6 s · hold | [Nitro](previews/parcel_hauler-nitro.gif) · 2.6 s · hold |
|:---:|:---:|
| ![parcel_hauler boost](previews/parcel_hauler-boost.gif) | ![parcel_hauler nitro](previews/parcel_hauler-nitro.gif) |

| [Item](previews/parcel_hauler-item.gif) · 1 s · hold | [Air](previews/parcel_hauler-air.gif) · 0.6 s · loop |
|:---:|:---:|
| ![parcel_hauler item](previews/parcel_hauler-item.gif) | ![parcel_hauler air](previews/parcel_hauler-air.gif) |

| [Land](previews/parcel_hauler-land.gif) · 0.6 s · hold | [Bump](previews/parcel_hauler-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![parcel_hauler land](previews/parcel_hauler-land.gif) | ![parcel_hauler bump](previews/parcel_hauler-bump.gif) |

| [Spin](previews/parcel_hauler-spin.gif) · 1.6 s · hold | [Launch](previews/parcel_hauler-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![parcel_hauler spin](previews/parcel_hauler-spin.gif) | ![parcel_hauler launch](previews/parcel_hauler-launch.gif) |

| [Respawn](previews/parcel_hauler-respawn.gif) · 1.6 s · hold | [Reverse](previews/parcel_hauler-reverse.gif) · 1.2 s · loop |
|:---:|:---:|
| ![parcel_hauler respawn](previews/parcel_hauler-respawn.gif) | ![parcel_hauler reverse](previews/parcel_hauler-reverse.gif) |

| [Finish](previews/parcel_hauler-finish.gif) · 2.4 s · hold | [Showoff](previews/parcel_hauler-showoff.gif) · 2.4 s · hold |
|:---:|:---:|
| ![parcel_hauler finish](previews/parcel_hauler-finish.gif) | ![parcel_hauler showoff](previews/parcel_hauler-showoff.gif) |

| [Hit](previews/parcel_hauler-hit.gif) · 0.4 s · hold | [Death](previews/parcel_hauler-death.gif) · 2.2 s · hold |
|:---:|:---:|
| ![parcel_hauler hit](previews/parcel_hauler-hit.gif) | ![parcel_hauler death](previews/parcel_hauler-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Parcel Hauler front](previews/parcel_hauler-front.png) | ![Parcel Hauler back](previews/parcel_hauler-back.png) | ![Parcel Hauler left](previews/parcel_hauler-left.png) |
| Right | Top | Bottom |
| ![Parcel Hauler right](previews/parcel_hauler-right.png) | ![Parcel Hauler top](previews/parcel_hauler-top.png) | ![Parcel Hauler bottom](previews/parcel_hauler-bottom.png) |

## Artwork

| Editor texture | [32 px icon](parcel_hauler.png) |
| --- | --- |
| ![Parcel Hauler texture](previews/parcel_hauler-texture.png) | ![Parcel Hauler icon](previews/parcel_hauler-icon.png) |

[Geometry](RP/models/entity/parcel_hauler.geo.json) · [Animation](RP/animations/parcel_hauler.animation.json) · [Emissive texture](RP/textures/entity/parcel_hauler.png) · [Behavior](BP/entities/parcel_hauler.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
