# Dispatch Bike

A dispatch rider's motorbike with a mailbag on each side. It leans hard into the bends, parks on a side stand, and its tail opens on a booster when the rider needs the road clear.

![Dispatch Bike 3d](previews/dispatch_bike-3d.png)

[Standalone add-on](dispatch_bike.mcaddon) · [Blockbench project](dispatch_bike.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:dispatch_bike ~ ~ ~`, then ride it with the interact button. This motorbike rig has 20 bones and 160 cubes, and the vehicle has 32 health. It plays `idle`, `drive`, `reverse`, `air` and `land` from its own movement. The `wheels`, `throttle`, `steer`, `drift_left`, `drift_right` clips are layers: the wheels turn by distance, steering and throttle follow the turn rate and the change of speed, and each drift blends in by its drift stage.

## Commanded clips

These clips run from entity events. The drift events `drift_left`, `drift_right`, `drift_charge` and `drift_end` set the drift layer and its stage.

```text
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:start
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:boost
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:nitro
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:item
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:bump
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:spin
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:launch
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:respawn
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:finish
/event entity @e[type=modelling:dispatch_bike,c=1] modelling:showoff
```

<!-- clips:start -->

## Animation gallery · 22 clips

### All animations · 50.65 s

![dispatch_bike full animation reel](previews/dispatch_bike-all.gif)

idle → start → wheels → drive ×3 → throttle → steer → drift left → drift right → boost → nitro → item → air ×4 → land → bump → spin → launch → respawn → reverse ×2 → finish → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/dispatch_bike-idle.gif) · 2 s · loop | [Start](previews/dispatch_bike-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![dispatch_bike idle](previews/dispatch_bike-idle.gif) | ![dispatch_bike start](previews/dispatch_bike-start.gif) |

| [Wheels](previews/dispatch_bike-wheels.gif) · 2 s · loop | [Drive](previews/dispatch_bike-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![dispatch_bike wheels](previews/dispatch_bike-wheels.gif) | ![dispatch_bike drive](previews/dispatch_bike-drive.gif) |

| [Throttle](previews/dispatch_bike-throttle.gif) · 4 s · loop | [Steer](previews/dispatch_bike-steer.gif) · 4 s · loop |
|:---:|:---:|
| ![dispatch_bike throttle](previews/dispatch_bike-throttle.gif) | ![dispatch_bike steer](previews/dispatch_bike-steer.gif) |

| [Drift left](previews/dispatch_bike-drift_left.gif) · 3 s · loop | [Drift right](previews/dispatch_bike-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![dispatch_bike drift_left](previews/dispatch_bike-drift_left.gif) | ![dispatch_bike drift_right](previews/dispatch_bike-drift_right.gif) |

| [Boost](previews/dispatch_bike-boost.gif) · 1.6 s · hold | [Nitro](previews/dispatch_bike-nitro.gif) · 2.6 s · hold |
|:---:|:---:|
| ![dispatch_bike boost](previews/dispatch_bike-boost.gif) | ![dispatch_bike nitro](previews/dispatch_bike-nitro.gif) |

| [Item](previews/dispatch_bike-item.gif) · 1 s · hold | [Air](previews/dispatch_bike-air.gif) · 0.6 s · loop |
|:---:|:---:|
| ![dispatch_bike item](previews/dispatch_bike-item.gif) | ![dispatch_bike air](previews/dispatch_bike-air.gif) |

| [Land](previews/dispatch_bike-land.gif) · 0.6 s · hold | [Bump](previews/dispatch_bike-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![dispatch_bike land](previews/dispatch_bike-land.gif) | ![dispatch_bike bump](previews/dispatch_bike-bump.gif) |

| [Spin](previews/dispatch_bike-spin.gif) · 1.6 s · hold | [Launch](previews/dispatch_bike-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![dispatch_bike spin](previews/dispatch_bike-spin.gif) | ![dispatch_bike launch](previews/dispatch_bike-launch.gif) |

| [Respawn](previews/dispatch_bike-respawn.gif) · 1.6 s · hold | [Reverse](previews/dispatch_bike-reverse.gif) · 1.2 s · loop |
|:---:|:---:|
| ![dispatch_bike respawn](previews/dispatch_bike-respawn.gif) | ![dispatch_bike reverse](previews/dispatch_bike-reverse.gif) |

| [Finish](previews/dispatch_bike-finish.gif) · 2.4 s · hold | [Showoff](previews/dispatch_bike-showoff.gif) · 2.4 s · hold |
|:---:|:---:|
| ![dispatch_bike finish](previews/dispatch_bike-finish.gif) | ![dispatch_bike showoff](previews/dispatch_bike-showoff.gif) |

| [Hit](previews/dispatch_bike-hit.gif) · 0.4 s · hold | [Death](previews/dispatch_bike-death.gif) · 2.2 s · hold |
|:---:|:---:|
| ![dispatch_bike hit](previews/dispatch_bike-hit.gif) | ![dispatch_bike death](previews/dispatch_bike-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Dispatch Bike front](previews/dispatch_bike-front.png) | ![Dispatch Bike back](previews/dispatch_bike-back.png) | ![Dispatch Bike left](previews/dispatch_bike-left.png) |
| Right | Top | Bottom |
| ![Dispatch Bike right](previews/dispatch_bike-right.png) | ![Dispatch Bike top](previews/dispatch_bike-top.png) | ![Dispatch Bike bottom](previews/dispatch_bike-bottom.png) |

## Artwork

| Editor texture | [32 px icon](dispatch_bike.png) |
| --- | --- |
| ![Dispatch Bike texture](previews/dispatch_bike-texture.png) | ![Dispatch Bike icon](previews/dispatch_bike-icon.png) |

[Geometry](RP/models/entity/dispatch_bike.geo.json) · [Animation](RP/animations/dispatch_bike.animation.json) · [Emissive texture](RP/textures/entity/dispatch_bike.png) · [Behavior](BP/entities/dispatch_bike.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
