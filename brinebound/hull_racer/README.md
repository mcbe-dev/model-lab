# Hull Racer

A lifeboat hull that the salvage crew cut down, bolted to four wheels and fitted with a booster from a wrecked torpedo. One porthole lamp leads the way and the deck hatches hide a nitro stage behind the seat.

![Hull Racer 3d](previews/hull_racer-3d.png)

[Brinebound](../README.md) · [Standalone add-on](hull_racer.mcaddon) · [Blockbench project](hull_racer.bbmodel) · [PNG icon](hull_racer.png)

## Driving

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:hull_racer ~ ~ ~
/event entity @e[type=modelling:hull_racer,c=1] modelling:start
/event entity @e[type=modelling:hull_racer,c=1] modelling:boost
/event entity @e[type=modelling:hull_racer,c=1] modelling:nitro
/event entity @e[type=modelling:hull_racer,c=1] modelling:spin
/event entity @e[type=modelling:hull_racer,c=1] modelling:slip
/event entity @e[type=modelling:hull_racer,c=1] modelling:bump
/event entity @e[type=modelling:hull_racer,c=1] modelling:respawn
/event entity @e[type=modelling:hull_racer,c=1] modelling:item
/event entity @e[type=modelling:hull_racer,c=1] modelling:show
/event entity @e[type=modelling:hull_racer,c=1] modelling:finish
/event entity @e[type=modelling:hull_racer,c=1] modelling:drift_left
/event entity @e[type=modelling:hull_racer,c=1] modelling:drift_end
/event entity @e[type=modelling:hull_racer,c=1] modelling:act_end
/event entity @e[type=modelling:hull_racer,c=1] modelling:death
```

Interact with the kart to take the seat, then steer it with the movement keys. The seat is empty in the model so the rider sits in the cab. The collision box measures 1.3 blocks across and 1.1 blocks high. The wheels make one turn per meter of rolling driven by the measured speed, so they never wind backwards between states.

A race script or command block plays each action with an event. The event sets the `modelling:act` property, and a timer clears it shortly before the clip ends. `modelling:start` keeps the pre-race rev running until `modelling:act_end`. A nitro sent during a boost waits until the boost has stowed, so the second stage always follows the first. The drift events set the `modelling:drift` property. Without them the kart still drifts on a hard turn above 6 blocks per second. All actions are visual only and do not change the speed.

## How the clips fit together

The base clips play one at a time from the state controller: **idle → start → drive → reverse**, the actions **boost → nitro → spin → slip → bump → airborne → land → respawn → item → show → finish**, then **hit** and **death**. Movement switches between idle, drive and reverse. Leaving the ground for 0.2 seconds plays airborne, and touchdown plays land. Damage plays hit. A fatal blow plays death, and the kart then despawns.

Layers are added on top of whichever base clip is playing:

- **roll** turns the wheels. The game advances it by the signed travel speed, so the wheels speed up, slow down and reverse with the kart and never wind backwards when a state changes.
- **rev** keeps the engine fan still at rest, then spins it with travel speed or an explicit boost, nitro, start or show action.
- **steer_left** and **steer_right** turn the front wheels and the steering wheel and lean the body to the outside. They fade in and out over 0.25 seconds.
- **drift_left** and **drift_right** swing the tail out and counter-steer the front wheels. They fade over 0.3 seconds.
- **drift_sparks** throws tire smoke and sparks. The sparks turn blue after 0.45 seconds, orange after 1.25 seconds and violet after 2.3 seconds, then the violet stage repeats its last 0.5 seconds for as long as the drift lasts. The sparks appear and vanish at once, so a fading drift never drags them back through the body.
- **accel** and **brake** settle the springs a degree or two under throttle or braking. The chassis is still in idle and at constant forward or reverse speed. It reacts only to changes such as steering, drifting, braking, acceleration or thrust. Idle has no exhaust loop.

Every base clip starts and ends on the resting pose, so the state controller blends between them in 0.2 seconds. Hidden parts are parked inside closed housings at rest: the booster and its nitro stage in the deck, the launcher in the bow, the finish mast in the seat back and every flame, smoke and spark cube in the deck. Boost opens the hatches before the booster reaches full extension, builds a single suspension load as the flame comes on, then unloads the springs as the booster retracts. Nitro extends the second stage and folds it back before stowing the main unit. The nozzle locators emit short world-space particle bursts. Hand-stepped 16×16 plume and 8×8 ember sprites keep the jagged pixel silhouettes crisp; partial alpha and the lifetime fade let the trail disperse behind the vehicle. The offline previews approximate the same nozzle positions, colors and particle timing. [clearance.mjs](../clearance.mjs) samples every base clip alone and under every layer and fails if two parts cut into each other or anything enters the rider's space.

<!-- clips:start -->

## Animation gallery · 26 clips

### All animations · 58.55 s

![hull_racer full animation reel](previews/hull_racer-all.gif)

idle → start → drive ×3 → reverse ×3 → roll → rev ×3 → steer left → steer right → drift left → drift right → drift sparks → accel → brake → boost → nitro → spin → slip → bump → airborne → land → respawn → item → show → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/hull_racer-idle.gif) · 2 s · loop | [Start](previews/hull_racer-start.gif) · 2 s · loop |
|:---:|:---:|
| ![hull_racer idle](previews/hull_racer-idle.gif) | ![hull_racer start](previews/hull_racer-start.gif) |

| [Drive](previews/hull_racer-drive.gif) · 1 s · loop | [Reverse](previews/hull_racer-reverse.gif) · 1 s · loop |
|:---:|:---:|
| ![hull_racer drive](previews/hull_racer-drive.gif) | ![hull_racer reverse](previews/hull_racer-reverse.gif) |

| [Roll](previews/hull_racer-roll.gif) · 2 s · loop | [Rev](previews/hull_racer-rev.gif) · 1 s · loop |
|:---:|:---:|
| ![hull_racer roll](previews/hull_racer-roll.gif) | ![hull_racer rev](previews/hull_racer-rev.gif) |

| [Steer left](previews/hull_racer-steer_left.gif) · 2 s · loop | [Steer right](previews/hull_racer-steer_right.gif) · 2 s · loop |
|:---:|:---:|
| ![hull_racer steer_left](previews/hull_racer-steer_left.gif) | ![hull_racer steer_right](previews/hull_racer-steer_right.gif) |

| [Drift left](previews/hull_racer-drift_left.gif) · 3 s · loop | [Drift right](previews/hull_racer-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![hull_racer drift_left](previews/hull_racer-drift_left.gif) | ![hull_racer drift_right](previews/hull_racer-drift_right.gif) |

| [Drift sparks](previews/hull_racer-drift_sparks.gif) · 3 s · hold | [Accel](previews/hull_racer-accel.gif) · 2 s · loop |
|:---:|:---:|
| ![hull_racer drift_sparks](previews/hull_racer-drift_sparks.gif) | ![hull_racer accel](previews/hull_racer-accel.gif) |

| [Brake](previews/hull_racer-brake.gif) · 2 s · loop | [Boost](previews/hull_racer-boost.gif) · 1.8 s · hold |
|:---:|:---:|
| ![hull_racer brake](previews/hull_racer-brake.gif) | ![hull_racer boost](previews/hull_racer-boost.gif) |

| [Nitro](previews/hull_racer-nitro.gif) · 3.2 s · hold | [Spin](previews/hull_racer-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![hull_racer nitro](previews/hull_racer-nitro.gif) | ![hull_racer spin](previews/hull_racer-spin.gif) |

| [Slip](previews/hull_racer-slip.gif) · 1.6 s · hold | [Bump](previews/hull_racer-bump.gif) · 1 s · hold |
|:---:|:---:|
| ![hull_racer slip](previews/hull_racer-slip.gif) | ![hull_racer bump](previews/hull_racer-bump.gif) |

| [Airborne](previews/hull_racer-airborne.gif) · 0.5 s · hold | [Land](previews/hull_racer-land.gif) · 0.8 s · hold |
|:---:|:---:|
| ![hull_racer airborne](previews/hull_racer-airborne.gif) | ![hull_racer land](previews/hull_racer-land.gif) |

| [Respawn](previews/hull_racer-respawn.gif) · 1.6 s · hold | [Item](previews/hull_racer-item.gif) · 1.4 s · hold |
|:---:|:---:|
| ![hull_racer respawn](previews/hull_racer-respawn.gif) | ![hull_racer item](previews/hull_racer-item.gif) |

| [Show](previews/hull_racer-show.gif) · 2.4 s · hold | [Finish](previews/hull_racer-finish.gif) · 2.6 s · hold |
|:---:|:---:|
| ![hull_racer show](previews/hull_racer-show.gif) | ![hull_racer finish](previews/hull_racer-finish.gif) |

| [Hit](previews/hull_racer-hit.gif) · 1.6 s · hold | [Death](previews/hull_racer-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![hull_racer hit](previews/hull_racer-hit.gif) | ![hull_racer death](previews/hull_racer-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Hull Racer front](previews/hull_racer-front.png) | ![Hull Racer back](previews/hull_racer-back.png) | ![Hull Racer left](previews/hull_racer-left.png) |
| Right | Top | Bottom |
| ![Hull Racer right](previews/hull_racer-right.png) | ![Hull Racer top](previews/hull_racer-top.png) | ![Hull Racer bottom](previews/hull_racer-bottom.png) |

## Surface and silhouette

| Box UV · 256 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Hull Racer texture](previews/hull_racer-texture.png) | ![Hull Racer icon](previews/hull_racer-icon.png) |

The editable project contains 160 cubes. Inspect the [geometry](RP/models/entity/hull_racer.geo.json), [texture](RP/textures/entity/hull_racer.png), [clips](RP/animations/hull_racer.animation.json), [controllers](RP/animation_controllers/hull_racer.json) and [behavior](BP/entities/hull_racer.json). The rider seat position and the turn, drift and speed thresholds are first estimates that still need a live world test.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
