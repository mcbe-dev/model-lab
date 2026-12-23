# Bathy Buggy

A dune buggy built from the lower half of a retired bathysphere. The driver sits inside the ball behind its big window. It rides high on four balloon tires, breathes through two snorkel stacks and keeps its booster in the engine housing behind the seat.

![Bathy Buggy 3d](previews/bathy_buggy-3d.png)

[Brinebound](../README.md) · [Standalone add-on](bathy_buggy.mcaddon) · [Blockbench project](bathy_buggy.bbmodel) · [PNG icon](bathy_buggy.png)

## Driving

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:bathy_buggy ~ ~ ~
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:start
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:boost
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:nitro
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:spin
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:slip
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:bump
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:respawn
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:item
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:show
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:finish
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:drift_left
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:drift_end
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:act_end
/event entity @e[type=modelling:bathy_buggy,c=1] modelling:death
```

Interact with the kart to take the seat, then steer it with the movement keys. The seat is empty in the model so the rider sits in the cab. The collision box measures 1.3 blocks across and 1.1 blocks high. The balloon tires turn once per 1.96 meters, driven by the measured speed.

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

### All animations · 59.55 s

![bathy_buggy full animation reel](previews/bathy_buggy-all.gif)

idle → start → drive ×3 → reverse ×3 → roll ×3 → rev ×3 → steer left → steer right → drift left → drift right → drift sparks → accel → brake → boost → nitro → spin → slip → bump → airborne → land → respawn → item → show → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bathy_buggy-idle.gif) · 2 s · loop | [Start](previews/bathy_buggy-start.gif) · 2 s · loop |
|:---:|:---:|
| ![bathy_buggy idle](previews/bathy_buggy-idle.gif) | ![bathy_buggy start](previews/bathy_buggy-start.gif) |

| [Drive](previews/bathy_buggy-drive.gif) · 1 s · loop | [Reverse](previews/bathy_buggy-reverse.gif) · 1 s · loop |
|:---:|:---:|
| ![bathy_buggy drive](previews/bathy_buggy-drive.gif) | ![bathy_buggy reverse](previews/bathy_buggy-reverse.gif) |

| [Roll](previews/bathy_buggy-roll.gif) · 1 s · loop | [Rev](previews/bathy_buggy-rev.gif) · 1 s · loop |
|:---:|:---:|
| ![bathy_buggy roll](previews/bathy_buggy-roll.gif) | ![bathy_buggy rev](previews/bathy_buggy-rev.gif) |

| [Steer left](previews/bathy_buggy-steer_left.gif) · 2 s · loop | [Steer right](previews/bathy_buggy-steer_right.gif) · 2 s · loop |
|:---:|:---:|
| ![bathy_buggy steer_left](previews/bathy_buggy-steer_left.gif) | ![bathy_buggy steer_right](previews/bathy_buggy-steer_right.gif) |

| [Drift left](previews/bathy_buggy-drift_left.gif) · 3 s · loop | [Drift right](previews/bathy_buggy-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![bathy_buggy drift_left](previews/bathy_buggy-drift_left.gif) | ![bathy_buggy drift_right](previews/bathy_buggy-drift_right.gif) |

| [Drift sparks](previews/bathy_buggy-drift_sparks.gif) · 3 s · hold | [Accel](previews/bathy_buggy-accel.gif) · 2 s · loop |
|:---:|:---:|
| ![bathy_buggy drift_sparks](previews/bathy_buggy-drift_sparks.gif) | ![bathy_buggy accel](previews/bathy_buggy-accel.gif) |

| [Brake](previews/bathy_buggy-brake.gif) · 2 s · loop | [Boost](previews/bathy_buggy-boost.gif) · 1.8 s · hold |
|:---:|:---:|
| ![bathy_buggy brake](previews/bathy_buggy-brake.gif) | ![bathy_buggy boost](previews/bathy_buggy-boost.gif) |

| [Nitro](previews/bathy_buggy-nitro.gif) · 3.2 s · hold | [Spin](previews/bathy_buggy-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![bathy_buggy nitro](previews/bathy_buggy-nitro.gif) | ![bathy_buggy spin](previews/bathy_buggy-spin.gif) |

| [Slip](previews/bathy_buggy-slip.gif) · 1.6 s · hold | [Bump](previews/bathy_buggy-bump.gif) · 1 s · hold |
|:---:|:---:|
| ![bathy_buggy slip](previews/bathy_buggy-slip.gif) | ![bathy_buggy bump](previews/bathy_buggy-bump.gif) |

| [Airborne](previews/bathy_buggy-airborne.gif) · 0.5 s · hold | [Land](previews/bathy_buggy-land.gif) · 0.8 s · hold |
|:---:|:---:|
| ![bathy_buggy airborne](previews/bathy_buggy-airborne.gif) | ![bathy_buggy land](previews/bathy_buggy-land.gif) |

| [Respawn](previews/bathy_buggy-respawn.gif) · 1.6 s · hold | [Item](previews/bathy_buggy-item.gif) · 1.4 s · hold |
|:---:|:---:|
| ![bathy_buggy respawn](previews/bathy_buggy-respawn.gif) | ![bathy_buggy item](previews/bathy_buggy-item.gif) |

| [Show](previews/bathy_buggy-show.gif) · 2.4 s · hold | [Finish](previews/bathy_buggy-finish.gif) · 2.6 s · hold |
|:---:|:---:|
| ![bathy_buggy show](previews/bathy_buggy-show.gif) | ![bathy_buggy finish](previews/bathy_buggy-finish.gif) |

| [Hit](previews/bathy_buggy-hit.gif) · 1.6 s · hold | [Death](previews/bathy_buggy-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![bathy_buggy hit](previews/bathy_buggy-hit.gif) | ![bathy_buggy death](previews/bathy_buggy-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Bathy Buggy front](previews/bathy_buggy-front.png) | ![Bathy Buggy back](previews/bathy_buggy-back.png) | ![Bathy Buggy left](previews/bathy_buggy-left.png) |
| Right | Top | Bottom |
| ![Bathy Buggy right](previews/bathy_buggy-right.png) | ![Bathy Buggy top](previews/bathy_buggy-top.png) | ![Bathy Buggy bottom](previews/bathy_buggy-bottom.png) |

## Surface and silhouette

| Box UV · 208 × 68 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Bathy Buggy texture](previews/bathy_buggy-texture.png) | ![Bathy Buggy icon](previews/bathy_buggy-icon.png) |

The editable project contains 212 cubes. Inspect the [geometry](RP/models/entity/bathy_buggy.geo.json), [texture](RP/textures/entity/bathy_buggy.png), [clips](RP/animations/bathy_buggy.animation.json), [controllers](RP/animation_controllers/bathy_buggy.json) and [behavior](BP/entities/bathy_buggy.json). The rider seat position and the turn, drift and speed thresholds are first estimates that still need a live world test.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
