# Torpedo Cycle

A practice torpedo that the crew fitted with a saddle, two wheels and a steering fork. The porthole lamp turns with the bars, and the tail fairing hides the booster that once drove the torpedo.

![Torpedo Cycle 3d](previews/torpedo_cycle-3d.png)

[Brinebound](../README.md) · [Standalone add-on](torpedo_cycle.mcaddon) · [Blockbench project](torpedo_cycle.bbmodel) · [PNG icon](torpedo_cycle.png)

## Driving

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:torpedo_cycle ~ ~ ~
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:start
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:boost
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:nitro
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:spin
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:slip
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:bump
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:respawn
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:item
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:show
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:finish
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:drift_left
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:drift_end
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:act_end
/event entity @e[type=modelling:torpedo_cycle,c=1] modelling:death
```

Interact with the kart to take the seat, then steer it with the movement keys. The seat is empty in the model so the rider sits in the cab. The collision box measures 0.8 blocks across and 1.2 blocks high. Both wheels turn once per 1.77 meters, driven by the measured speed. The bike leans into turns instead of turning a pair of front wheels.

A race script or command block plays each action with an event. The event sets the `modelling:act` property, and a timer clears it shortly before the clip ends. `modelling:start` keeps the pre-race rev running until `modelling:act_end`. A nitro sent during a boost waits until the boost has stowed, so the second stage always follows the first. The drift events set the `modelling:drift` property. Without them the kart still drifts on a hard turn above 6 blocks per second. All actions are visual only and do not change the speed.

## How the clips fit together

The base clips play one at a time from the state controller: **idle → start → drive → reverse**, the actions **boost → nitro → spin → slip → bump → airborne → land → respawn → item → show → finish**, then **hit** and **death**. Movement switches between idle, drive and reverse. Leaving the ground for 0.2 seconds plays airborne, and touchdown plays land. Damage plays hit. A fatal blow plays death, and the kart then despawns.

Layers are added on top of whichever base clip is playing:

- **roll** turns the wheels. The game advances it by the signed travel speed, so the wheels speed up, slow down and reverse with the kart and never wind backwards when a state changes.
- **rev** keeps the engine fan still at rest, then spins it with travel speed or an explicit boost, nitro, start or show action.
- **steer_left** and **steer_right** lean the cycle into the turn and turn the fork and lamp. They fade in and out over 0.25 seconds.
- **drift_left** and **drift_right** lean the cycle hard and kick the tail out. They fade over 0.3 seconds.
- **drift_sparks** throws tire smoke and sparks. The sparks turn blue after 0.45 seconds, orange after 1.25 seconds and violet after 2.3 seconds, then the violet stage repeats its last 0.5 seconds for as long as the drift lasts. The sparks appear and vanish at once, so a fading drift never drags them back through the body.
- **accel** and **brake** settle the springs a degree or two under throttle or braking. The chassis is still in idle and at constant forward or reverse speed. It reacts only to changes such as steering, drifting, braking, acceleration or thrust. Idle has no exhaust loop.

Every base clip starts and ends on the resting pose, so the state controller blends between them in 0.2 seconds. Hidden parts are parked inside closed housings at rest: the booster and its nitro stage in the deck, the launcher in the lamp nacelle, the finish mast in the tail and every flame, smoke and spark cube in the deck. Boost opens the hatches before the booster reaches full extension, builds a single suspension load as the flame comes on, then unloads the springs as the booster retracts. Nitro extends the second stage and folds it back before stowing the main unit. The nozzle locators emit short world-space particle bursts. Hand-stepped 16×16 plume and 8×8 ember sprites keep the jagged pixel silhouettes crisp; partial alpha and the lifetime fade let the trail disperse behind the vehicle. The offline previews approximate the same nozzle positions, colors and particle timing. [clearance.mjs](../clearance.mjs) samples every base clip alone and under every layer and fails if two parts cut into each other or anything enters the rider's space.

<!-- clips:start -->

## Animation gallery · 26 clips

### All animations · 59.55 s

![torpedo_cycle full animation reel](previews/torpedo_cycle-all.gif)

idle → start → drive ×3 → reverse ×3 → roll ×3 → rev ×3 → steer left → steer right → drift left → drift right → drift sparks → accel → brake → boost → nitro → spin → slip → bump → airborne → land → respawn → item → show → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/torpedo_cycle-idle.gif) · 2 s · loop | [Start](previews/torpedo_cycle-start.gif) · 2 s · loop |
|:---:|:---:|
| ![torpedo_cycle idle](previews/torpedo_cycle-idle.gif) | ![torpedo_cycle start](previews/torpedo_cycle-start.gif) |

| [Drive](previews/torpedo_cycle-drive.gif) · 1 s · loop | [Reverse](previews/torpedo_cycle-reverse.gif) · 1 s · loop |
|:---:|:---:|
| ![torpedo_cycle drive](previews/torpedo_cycle-drive.gif) | ![torpedo_cycle reverse](previews/torpedo_cycle-reverse.gif) |

| [Roll](previews/torpedo_cycle-roll.gif) · 1 s · loop | [Rev](previews/torpedo_cycle-rev.gif) · 1 s · loop |
|:---:|:---:|
| ![torpedo_cycle roll](previews/torpedo_cycle-roll.gif) | ![torpedo_cycle rev](previews/torpedo_cycle-rev.gif) |

| [Steer left](previews/torpedo_cycle-steer_left.gif) · 2 s · loop | [Steer right](previews/torpedo_cycle-steer_right.gif) · 2 s · loop |
|:---:|:---:|
| ![torpedo_cycle steer_left](previews/torpedo_cycle-steer_left.gif) | ![torpedo_cycle steer_right](previews/torpedo_cycle-steer_right.gif) |

| [Drift left](previews/torpedo_cycle-drift_left.gif) · 3 s · loop | [Drift right](previews/torpedo_cycle-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![torpedo_cycle drift_left](previews/torpedo_cycle-drift_left.gif) | ![torpedo_cycle drift_right](previews/torpedo_cycle-drift_right.gif) |

| [Drift sparks](previews/torpedo_cycle-drift_sparks.gif) · 3 s · hold | [Accel](previews/torpedo_cycle-accel.gif) · 2 s · loop |
|:---:|:---:|
| ![torpedo_cycle drift_sparks](previews/torpedo_cycle-drift_sparks.gif) | ![torpedo_cycle accel](previews/torpedo_cycle-accel.gif) |

| [Brake](previews/torpedo_cycle-brake.gif) · 2 s · loop | [Boost](previews/torpedo_cycle-boost.gif) · 1.8 s · hold |
|:---:|:---:|
| ![torpedo_cycle brake](previews/torpedo_cycle-brake.gif) | ![torpedo_cycle boost](previews/torpedo_cycle-boost.gif) |

| [Nitro](previews/torpedo_cycle-nitro.gif) · 3.2 s · hold | [Spin](previews/torpedo_cycle-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![torpedo_cycle nitro](previews/torpedo_cycle-nitro.gif) | ![torpedo_cycle spin](previews/torpedo_cycle-spin.gif) |

| [Slip](previews/torpedo_cycle-slip.gif) · 1.6 s · hold | [Bump](previews/torpedo_cycle-bump.gif) · 1 s · hold |
|:---:|:---:|
| ![torpedo_cycle slip](previews/torpedo_cycle-slip.gif) | ![torpedo_cycle bump](previews/torpedo_cycle-bump.gif) |

| [Airborne](previews/torpedo_cycle-airborne.gif) · 0.5 s · hold | [Land](previews/torpedo_cycle-land.gif) · 0.8 s · hold |
|:---:|:---:|
| ![torpedo_cycle airborne](previews/torpedo_cycle-airborne.gif) | ![torpedo_cycle land](previews/torpedo_cycle-land.gif) |

| [Respawn](previews/torpedo_cycle-respawn.gif) · 1.6 s · hold | [Item](previews/torpedo_cycle-item.gif) · 1.4 s · hold |
|:---:|:---:|
| ![torpedo_cycle respawn](previews/torpedo_cycle-respawn.gif) | ![torpedo_cycle item](previews/torpedo_cycle-item.gif) |

| [Show](previews/torpedo_cycle-show.gif) · 2.4 s · hold | [Finish](previews/torpedo_cycle-finish.gif) · 2.6 s · hold |
|:---:|:---:|
| ![torpedo_cycle show](previews/torpedo_cycle-show.gif) | ![torpedo_cycle finish](previews/torpedo_cycle-finish.gif) |

| [Hit](previews/torpedo_cycle-hit.gif) · 1.6 s · hold | [Death](previews/torpedo_cycle-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![torpedo_cycle hit](previews/torpedo_cycle-hit.gif) | ![torpedo_cycle death](previews/torpedo_cycle-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Torpedo Cycle front](previews/torpedo_cycle-front.png) | ![Torpedo Cycle back](previews/torpedo_cycle-back.png) | ![Torpedo Cycle left](previews/torpedo_cycle-left.png) |
| Right | Top | Bottom |
| ![Torpedo Cycle right](previews/torpedo_cycle-right.png) | ![Torpedo Cycle top](previews/torpedo_cycle-top.png) | ![Torpedo Cycle bottom](previews/torpedo_cycle-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 104 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Torpedo Cycle texture](previews/torpedo_cycle-texture.png) | ![Torpedo Cycle icon](previews/torpedo_cycle-icon.png) |

The editable project contains 168 cubes. Inspect the [geometry](RP/models/entity/torpedo_cycle.geo.json), [texture](RP/textures/entity/torpedo_cycle.png), [clips](RP/animations/torpedo_cycle.animation.json), [controllers](RP/animation_controllers/torpedo_cycle.json) and [behavior](BP/entities/torpedo_cycle.json). The rider seat position and the turn, drift and speed thresholds are first estimates that still need a live world test.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
