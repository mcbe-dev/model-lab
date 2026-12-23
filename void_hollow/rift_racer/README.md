# Rift Racer

A low basalt formula kart with one violet eye in the nose. An open harness seat sits between louvered enamel pods, and an ivory-tipped fan turns on the bare engine behind the driver.

The first racers were lamp boxes that learned to roll. Their eyes still watch the track, and the fan behind the seat hums a little faster on every lap.

![Rift Racer 3d](previews/rift_racer-3d.png)

[Blockbench project](rift_racer.bbmodel) · [Individual add-on](rift_racer.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

165 cubes · 44 bones · 256×104 atlas · [32×32 gallery icon](rift_racer.png)

## Ride it

The open seat behind the steering wheel holds one rider. Use the kart to mount it. Movement keys drive and the camera turns it. A kart is a machine, not a creature: it has no autonomous movement, it ignores fall damage and a fatal hit removes it without the vanilla death animation.

Speed lives in component groups. Cruise is 0.35, Boost 0.5 and Nitro 0.65 for the length of their clips. Spin, hit, slip, bump and respawn drop to 0.08 until the clip ends. Every action is a behavior event that sets the synced `modelling:action` property and starts a timer that resets it. Drifting is the `modelling:drift` property.

### Low light

![Rift Racer night](previews/rift_racer-night.png)

The headlight eye and crystal inlays glow through the collection emission material. Everything else is lit normally.

<!-- clips:start -->

## Animation gallery · 19 clips

### All animations · 42.7 s

![rift_racer full animation reel](previews/rift_racer-all.gif)

idle → drive ×3 → reverse ×2 → steer → pitch → drift → drift fx → start → boost → nitro → spin → slip → bump → ramp jump → respawn → showoff → finish → item → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rift_racer-idle.gif) · 2 s · loop | [Drive](previews/rift_racer-drive.gif) · 0.9 s · loop |
|:---:|:---:|
| ![rift_racer idle](previews/rift_racer-idle.gif) | ![rift_racer drive](previews/rift_racer-drive.gif) |

| [Reverse](previews/rift_racer-reverse.gif) · 1.8 s · loop | [Steer](previews/rift_racer-steer.gif) · 1.8 s · hold |
|:---:|:---:|
| ![rift_racer reverse](previews/rift_racer-reverse.gif) | ![rift_racer steer](previews/rift_racer-steer.gif) |

| [Pitch](previews/rift_racer-pitch.gif) · 1.8 s · hold | [Drift](previews/rift_racer-drift.gif) · 0.9 s · hold |
|:---:|:---:|
| ![rift_racer pitch](previews/rift_racer-pitch.gif) | ![rift_racer drift](previews/rift_racer-drift.gif) |

| [Drift fx](previews/rift_racer-drift_fx.gif) · 2.7 s · loop | [Start](previews/rift_racer-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![rift_racer drift_fx](previews/rift_racer-drift_fx.gif) | ![rift_racer start](previews/rift_racer-start.gif) |

| [Boost](previews/rift_racer-boost.gif) · 1.8 s · hold | [Nitro](previews/rift_racer-nitro.gif) · 2.7 s · hold |
|:---:|:---:|
| ![rift_racer boost](previews/rift_racer-boost.gif) | ![rift_racer nitro](previews/rift_racer-nitro.gif) |

| [Spin](previews/rift_racer-spin.gif) · 1.8 s · hold | [Slip](previews/rift_racer-slip.gif) · 1.8 s · hold |
|:---:|:---:|
| ![rift_racer spin](previews/rift_racer-spin.gif) | ![rift_racer slip](previews/rift_racer-slip.gif) |

| [Bump](previews/rift_racer-bump.gif) · 0.9 s · hold | [Ramp jump](previews/rift_racer-ramp_jump.gif) · 1.8 s · hold |
|:---:|:---:|
| ![rift_racer bump](previews/rift_racer-bump.gif) | ![rift_racer ramp_jump](previews/rift_racer-ramp_jump.gif) |

| [Respawn](previews/rift_racer-respawn.gif) · 2 s · hold | [Showoff](previews/rift_racer-showoff.gif) · 2.7 s · hold |
|:---:|:---:|
| ![rift_racer respawn](previews/rift_racer-respawn.gif) | ![rift_racer showoff](previews/rift_racer-showoff.gif) |

| [Finish](previews/rift_racer-finish.gif) · 2.7 s · hold | [Item](previews/rift_racer-item.gif) · 1.8 s · hold |
|:---:|:---:|
| ![rift_racer finish](previews/rift_racer-finish.gif) | ![rift_racer item](previews/rift_racer-item.gif) |

[Hit](previews/rift_racer-hit.gif) · 1.8 s · hold

![rift_racer hit](previews/rift_racer-hit.gif)

<!-- clips:end -->

## Animation design

Stiff springs keep the racer flat. Stacks and intake trumpets kick with each rev, the wing flap opens for Boost and Nitro and then stands up as an air brake, and the pod lids open before the canisters rise. The whip and both mirrors swing on their own springs.

The frame rides on visible springs. The axles stay on the ground while it rolls, dives and squats, and each coil shortens with it. Loose parts are simulated as damped springs and baked into the clips.

Three base loops carry the wheel and fan turns. In game the wheels follow the ground speed and the fan follows a smoothed engine speed, so changing between idle, drive and reverse never resets or reverses a wheel. The editor and the GIFs bake whole turns for each clip.

The steering, acceleration and drift attitude inputs sample separate poses. Drifting blends the requested turn into counter-steering in the same front wheel and control-wheel sampler. Dust runs in its own controller while the drift state is active. The GIFs sweep both left and right.

Actions play once on top of whatever loop is running and start and end in the rest pose, so they blend in from and back to driving. Each hidden part rests inside its housing. The booster, nitro canisters, flag and orb only leave it during their own clips.

| Clip | Kind | Length | Motion |
| --- | --- | --- | --- |
| idle | Base loop | 2 s | The frame and wheels stay still while the fan idles. |
| drive | Base loop | 0.9 s | The wheels roll forward while the frame stays level. Each loop ends on whole wheel turns. |
| reverse | Base loop | 1.8 s | The wheels roll backward without shaking the frame. |
| steer | Layer | 1.8 s | Layer. The inside front wheel turns a little farther than the outside wheel. The control wheel follows the actual wheel yaw and the frame rolls outward. The motorbike leans into the turn and its fork turns instead. The steering input picks the frame of the clip, so it eases in and out with the input. |
| pitch | Layer | 1.8 s | Layer. Braking dips the nose on the springs. Throttle squats the frame without lifting the nose. The acceleration input picks the frame. |
| drift | Layer | 0.9 s | Layer. The kart yaws into the corner and the front wheels counter-steer. A separate signed pose samples the bank and yaw. Wheel yaw and the control wheel share one counter-steering input. |
| drift fx | Layer | 2.7 s | Layer. The vanilla falling dust emitter marks the rear tire patches only while drifting. The motorbike has one rear contact patch. |
| start | Action | 2.4 s | Three growing revs shake the engine while small vanilla vapor puffs leave the starter exhaust. Then the clutch drops into a short squat. |
| boost | Action | 1.8 s | A hidden exhaust housing slides out, releases a violet-pink pixel trail and retracts. |
| nitro | Action | 2.7 s | Two stages. The booster housing deploys first, then the covers open and two canisters come out and push their nozzles back. The center jet is pink-violet; the side jets are cooler and shed separate sparks. The bright pixel cores hold their opacity for about two thirds of each particle lifetime, then fade at the tail. |
| spin | Action | 1.8 s | A banana spin: two full turns that ease out, a wobble on the springs, then the kart settles. |
| hit | Action | 1.8 s | An item hit launches the kart into one barrel roll about its center. It lands hard and the springs settle. |
| slip | Action | 1.8 s | Oil slip: the tail swings left and right with decreasing amplitude and the kart drifts sideways. |
| bump | Action | 0.9 s | Wall contact pushes the kart back and the frame dips forward on its springs. The nose never rises. |
| ramp jump | Action | 1.8 s | The springs compress, the kart flies level with the wheels hanging, then it lands and settles. |
| respawn | Action | 2 s | The kart drops back onto the track, bounces twice and settles. |
| showoff | Action | 2.7 s | Hydraulic hops: one straight, one on the left springs, one on the right. The fan screams and the booster peeks out once. The motorbike drops its kickstand, leans on it and revs instead. |
| finish | Action | 2.7 s | A checkered flag rises out of the seat back and waves, then folds away. The karts bounce twice and the motorbike weaves. |
| item | Action | 1.8 s | The nose hatch opens, a crystal orb climbs out and flies ahead, then the hatch closes on the empty bay. |

A motion review samples every clip at 20 Hz with full steering, braking and throttle on top, and halfway through the blend back to driving. It rejects parts that cut into each other or sink into the floor. Wheels, fan and spinning parts end every clip on whole turns.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:rift_racer ~ ~ ~4
/event entity @e[type=modelling:rift_racer,c=1] modelling:start
/event entity @e[type=modelling:rift_racer,c=1] modelling:boost
/event entity @e[type=modelling:rift_racer,c=1] modelling:nitro
/event entity @e[type=modelling:rift_racer,c=1] modelling:spin
/event entity @e[type=modelling:rift_racer,c=1] modelling:hit
/event entity @e[type=modelling:rift_racer,c=1] modelling:slip
/event entity @e[type=modelling:rift_racer,c=1] modelling:bump
/event entity @e[type=modelling:rift_racer,c=1] modelling:ramp_jump
/event entity @e[type=modelling:rift_racer,c=1] modelling:respawn
/event entity @e[type=modelling:rift_racer,c=1] modelling:showoff
/event entity @e[type=modelling:rift_racer,c=1] modelling:finish
/event entity @e[type=modelling:rift_racer,c=1] modelling:item
/event entity @e[type=modelling:rift_racer,c=1] modelling:drift_start
/event entity @e[type=modelling:rift_racer,c=1] modelling:drift_end
```

Run one action at a time and let it finish. Drift while steering to see the counter-steer and vanilla dust. The rider seat position, steering response and the speed-driven wheel turns and exhaust rendering are offline estimates and remain unverified in game.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Racer front](previews/rift_racer-front.png) | ![Rift Racer back](previews/rift_racer-back.png) | ![Rift Racer left](previews/rift_racer-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Rift Racer right](previews/rift_racer-right.png) | ![Rift Racer top](previews/rift_racer-top.png) | ![Rift Racer bottom](previews/rift_racer-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Rift Racer texture](previews/rift_racer-texture.png) | ![Rift Racer icon](previews/rift_racer-icon.png) |

Repeated parts share UV islands. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
