# Anchor Dragster

A long, low dragster built on a ship's anchor. The ring hangs from the nose lamp, the stock serves as a front wing and the shank runs back between tiny front wheels to an enamel cockpit. Behind the fat rear slicks the arms sweep up into two pointed flukes, and the booster fires straight out between them.

![Anchor Dragster 3d](previews/anchor_dragster-3d.png)

[Brinebound](../README.md) · [Standalone add-on](anchor_dragster.mcaddon) · [Blockbench project](anchor_dragster.bbmodel) · [PNG icon](anchor_dragster.png)

## Driving

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:anchor_dragster ~ ~ ~
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:start
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:boost
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:nitro
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:spin
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:slip
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:bump
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:respawn
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:item
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:show
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:finish
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:drift_left
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:drift_end
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:act_end
/event entity @e[type=modelling:anchor_dragster,c=1] modelling:death
```

Interact with the kart to take the seat, then steer it with the movement keys. The seat is empty in the model so the rider sits in the cab. The collision box measures 1.3 blocks across and 1.1 blocks high. The rear slicks turn once per 1.96 meters and the small front wheels twice, both driven by the measured speed.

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

![anchor_dragster full animation reel](previews/anchor_dragster-all.gif)

idle → start → drive ×3 → reverse ×3 → roll ×3 → rev ×3 → steer left → steer right → drift left → drift right → drift sparks → accel → brake → boost → nitro → spin → slip → bump → airborne → land → respawn → item → show → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/anchor_dragster-idle.gif) · 2 s · loop | [Start](previews/anchor_dragster-start.gif) · 2 s · loop |
|:---:|:---:|
| ![anchor_dragster idle](previews/anchor_dragster-idle.gif) | ![anchor_dragster start](previews/anchor_dragster-start.gif) |

| [Drive](previews/anchor_dragster-drive.gif) · 1 s · loop | [Reverse](previews/anchor_dragster-reverse.gif) · 1 s · loop |
|:---:|:---:|
| ![anchor_dragster drive](previews/anchor_dragster-drive.gif) | ![anchor_dragster reverse](previews/anchor_dragster-reverse.gif) |

| [Roll](previews/anchor_dragster-roll.gif) · 1 s · loop | [Rev](previews/anchor_dragster-rev.gif) · 1 s · loop |
|:---:|:---:|
| ![anchor_dragster roll](previews/anchor_dragster-roll.gif) | ![anchor_dragster rev](previews/anchor_dragster-rev.gif) |

| [Steer left](previews/anchor_dragster-steer_left.gif) · 2 s · loop | [Steer right](previews/anchor_dragster-steer_right.gif) · 2 s · loop |
|:---:|:---:|
| ![anchor_dragster steer_left](previews/anchor_dragster-steer_left.gif) | ![anchor_dragster steer_right](previews/anchor_dragster-steer_right.gif) |

| [Drift left](previews/anchor_dragster-drift_left.gif) · 3 s · loop | [Drift right](previews/anchor_dragster-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![anchor_dragster drift_left](previews/anchor_dragster-drift_left.gif) | ![anchor_dragster drift_right](previews/anchor_dragster-drift_right.gif) |

| [Drift sparks](previews/anchor_dragster-drift_sparks.gif) · 3 s · hold | [Accel](previews/anchor_dragster-accel.gif) · 2 s · loop |
|:---:|:---:|
| ![anchor_dragster drift_sparks](previews/anchor_dragster-drift_sparks.gif) | ![anchor_dragster accel](previews/anchor_dragster-accel.gif) |

| [Brake](previews/anchor_dragster-brake.gif) · 2 s · loop | [Boost](previews/anchor_dragster-boost.gif) · 1.8 s · hold |
|:---:|:---:|
| ![anchor_dragster brake](previews/anchor_dragster-brake.gif) | ![anchor_dragster boost](previews/anchor_dragster-boost.gif) |

| [Nitro](previews/anchor_dragster-nitro.gif) · 3.2 s · hold | [Spin](previews/anchor_dragster-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![anchor_dragster nitro](previews/anchor_dragster-nitro.gif) | ![anchor_dragster spin](previews/anchor_dragster-spin.gif) |

| [Slip](previews/anchor_dragster-slip.gif) · 1.6 s · hold | [Bump](previews/anchor_dragster-bump.gif) · 1 s · hold |
|:---:|:---:|
| ![anchor_dragster slip](previews/anchor_dragster-slip.gif) | ![anchor_dragster bump](previews/anchor_dragster-bump.gif) |

| [Airborne](previews/anchor_dragster-airborne.gif) · 0.5 s · hold | [Land](previews/anchor_dragster-land.gif) · 0.8 s · hold |
|:---:|:---:|
| ![anchor_dragster airborne](previews/anchor_dragster-airborne.gif) | ![anchor_dragster land](previews/anchor_dragster-land.gif) |

| [Respawn](previews/anchor_dragster-respawn.gif) · 1.6 s · hold | [Item](previews/anchor_dragster-item.gif) · 1.4 s · hold |
|:---:|:---:|
| ![anchor_dragster respawn](previews/anchor_dragster-respawn.gif) | ![anchor_dragster item](previews/anchor_dragster-item.gif) |

| [Show](previews/anchor_dragster-show.gif) · 2.4 s · hold | [Finish](previews/anchor_dragster-finish.gif) · 2.6 s · hold |
|:---:|:---:|
| ![anchor_dragster show](previews/anchor_dragster-show.gif) | ![anchor_dragster finish](previews/anchor_dragster-finish.gif) |

| [Hit](previews/anchor_dragster-hit.gif) · 1.6 s · hold | [Death](previews/anchor_dragster-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![anchor_dragster hit](previews/anchor_dragster-hit.gif) | ![anchor_dragster death](previews/anchor_dragster-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Anchor Dragster front](previews/anchor_dragster-front.png) | ![Anchor Dragster back](previews/anchor_dragster-back.png) | ![Anchor Dragster left](previews/anchor_dragster-left.png) |
| Right | Top | Bottom |
| ![Anchor Dragster right](previews/anchor_dragster-right.png) | ![Anchor Dragster top](previews/anchor_dragster-top.png) | ![Anchor Dragster bottom](previews/anchor_dragster-bottom.png) |

## Surface and silhouette

| Box UV · 224 × 60 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Anchor Dragster texture](previews/anchor_dragster-texture.png) | ![Anchor Dragster icon](previews/anchor_dragster-icon.png) |

The editable project contains 171 cubes. Inspect the [geometry](RP/models/entity/anchor_dragster.geo.json), [texture](RP/textures/entity/anchor_dragster.png), [clips](RP/animations/anchor_dragster.animation.json), [controllers](RP/animation_controllers/anchor_dragster.json) and [behavior](BP/entities/anchor_dragster.json). The rider seat position and the turn, drift and speed thresholds are first estimates that still need a live world test.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
