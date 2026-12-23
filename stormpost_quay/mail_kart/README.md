# Mail Kart

A pillar box rebuilt as a race kart. The lamp in front of its steering wheel lights the track, the mail flap on its tail throws parcels backwards, and a brass booster waits behind the rear shutter.

![Mail Kart 3d](previews/mail_kart-3d.png)

[Standalone add-on](mail_kart.mcaddon) · [Blockbench project](mail_kart.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:mail_kart ~ ~ ~`, then ride it with the interact button. This race kart rig has 22 bones and 126 cubes, and the vehicle has 40 health. It plays `idle`, `drive`, `reverse`, `air` and `land` from its own movement. The `wheels`, `throttle`, `steer`, `drift_left`, `drift_right` clips are layers: the wheels turn by distance, steering and throttle follow the turn rate and the change of speed, and each drift blends in by its drift stage.

## Commanded clips

These clips run from entity events. The drift events `drift_left`, `drift_right`, `drift_charge` and `drift_end` set the drift layer and its stage.

```text
/event entity @e[type=modelling:mail_kart,c=1] modelling:start
/event entity @e[type=modelling:mail_kart,c=1] modelling:boost
/event entity @e[type=modelling:mail_kart,c=1] modelling:nitro
/event entity @e[type=modelling:mail_kart,c=1] modelling:item
/event entity @e[type=modelling:mail_kart,c=1] modelling:bump
/event entity @e[type=modelling:mail_kart,c=1] modelling:spin
/event entity @e[type=modelling:mail_kart,c=1] modelling:launch
/event entity @e[type=modelling:mail_kart,c=1] modelling:respawn
/event entity @e[type=modelling:mail_kart,c=1] modelling:finish
/event entity @e[type=modelling:mail_kart,c=1] modelling:showoff
```

<!-- clips:start -->

## Animation gallery · 22 clips

### All animations · 50.65 s

![mail_kart full animation reel](previews/mail_kart-all.gif)

idle → start → wheels → drive ×3 → throttle → steer → drift left → drift right → boost → nitro → item → air ×4 → land → bump → spin → launch → respawn → reverse ×2 → finish → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/mail_kart-idle.gif) · 2 s · loop | [Start](previews/mail_kart-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![mail_kart idle](previews/mail_kart-idle.gif) | ![mail_kart start](previews/mail_kart-start.gif) |

| [Wheels](previews/mail_kart-wheels.gif) · 2 s · loop | [Drive](previews/mail_kart-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![mail_kart wheels](previews/mail_kart-wheels.gif) | ![mail_kart drive](previews/mail_kart-drive.gif) |

| [Throttle](previews/mail_kart-throttle.gif) · 4 s · loop | [Steer](previews/mail_kart-steer.gif) · 4 s · loop |
|:---:|:---:|
| ![mail_kart throttle](previews/mail_kart-throttle.gif) | ![mail_kart steer](previews/mail_kart-steer.gif) |

| [Drift left](previews/mail_kart-drift_left.gif) · 3 s · loop | [Drift right](previews/mail_kart-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![mail_kart drift_left](previews/mail_kart-drift_left.gif) | ![mail_kart drift_right](previews/mail_kart-drift_right.gif) |

| [Boost](previews/mail_kart-boost.gif) · 1.6 s · hold | [Nitro](previews/mail_kart-nitro.gif) · 2.6 s · hold |
|:---:|:---:|
| ![mail_kart boost](previews/mail_kart-boost.gif) | ![mail_kart nitro](previews/mail_kart-nitro.gif) |

| [Item](previews/mail_kart-item.gif) · 1 s · hold | [Air](previews/mail_kart-air.gif) · 0.6 s · loop |
|:---:|:---:|
| ![mail_kart item](previews/mail_kart-item.gif) | ![mail_kart air](previews/mail_kart-air.gif) |

| [Land](previews/mail_kart-land.gif) · 0.6 s · hold | [Bump](previews/mail_kart-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![mail_kart land](previews/mail_kart-land.gif) | ![mail_kart bump](previews/mail_kart-bump.gif) |

| [Spin](previews/mail_kart-spin.gif) · 1.6 s · hold | [Launch](previews/mail_kart-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![mail_kart spin](previews/mail_kart-spin.gif) | ![mail_kart launch](previews/mail_kart-launch.gif) |

| [Respawn](previews/mail_kart-respawn.gif) · 1.6 s · hold | [Reverse](previews/mail_kart-reverse.gif) · 1.2 s · loop |
|:---:|:---:|
| ![mail_kart respawn](previews/mail_kart-respawn.gif) | ![mail_kart reverse](previews/mail_kart-reverse.gif) |

| [Finish](previews/mail_kart-finish.gif) · 2.4 s · hold | [Showoff](previews/mail_kart-showoff.gif) · 2.4 s · hold |
|:---:|:---:|
| ![mail_kart finish](previews/mail_kart-finish.gif) | ![mail_kart showoff](previews/mail_kart-showoff.gif) |

| [Hit](previews/mail_kart-hit.gif) · 0.4 s · hold | [Death](previews/mail_kart-death.gif) · 2.2 s · hold |
|:---:|:---:|
| ![mail_kart hit](previews/mail_kart-hit.gif) | ![mail_kart death](previews/mail_kart-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Mail Kart front](previews/mail_kart-front.png) | ![Mail Kart back](previews/mail_kart-back.png) | ![Mail Kart left](previews/mail_kart-left.png) |
| Right | Top | Bottom |
| ![Mail Kart right](previews/mail_kart-right.png) | ![Mail Kart top](previews/mail_kart-top.png) | ![Mail Kart bottom](previews/mail_kart-bottom.png) |

## Artwork

| Editor texture | [32 px icon](mail_kart.png) |
| --- | --- |
| ![Mail Kart texture](previews/mail_kart-texture.png) | ![Mail Kart icon](previews/mail_kart-icon.png) |

[Geometry](RP/models/entity/mail_kart.geo.json) · [Animation](RP/animations/mail_kart.animation.json) · [Emissive texture](RP/textures/entity/mail_kart.png) · [Behavior](BP/entities/mail_kart.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
