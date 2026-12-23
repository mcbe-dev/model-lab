# Geode Buggy

A tall basalt buggy on four big tread wheels. Long springs carry the open bucket seat, split geodes ride in the side racks and a fan turns on the rear deck.

Buggies were built to haul geodes up from the lower terraces. Racing started when two drivers took the long way home at the same time.

![Geode Buggy 3d](previews/geode_buggy-3d.png)

[Blockbench project](geode_buggy.bbmodel) · [Individual add-on](geode_buggy.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

177 cubes · 49 bones · 128×128 atlas · [32×32 gallery icon](geode_buggy.png)

## Ride it

The open seat behind the steering wheel holds one rider. Use the kart to mount it. Movement keys drive and the camera turns it. A kart is a machine, not a creature: it has no autonomous movement, it ignores fall damage and a fatal hit removes it without the vanilla death animation.

Speed lives in component groups. Cruise is 0.35, Boost 0.5 and Nitro 0.65 for the length of their clips. Spin, hit, slip, bump and respawn drop to 0.08 until the clip ends. Every action is a behavior event that sets the synced `modelling:action` property and starts a timer that resets it. Drifting is the `modelling:drift` property.

### Low light

![Geode Buggy night](previews/geode_buggy-night.png)

The headlight eye and crystal inlays glow through the collection emission material. Everything else is lit normally.

<!-- clips:start -->

## Animation gallery · 19 clips

### All animations · 42.7 s

![geode_buggy full animation reel](previews/geode_buggy-all.gif)

idle → drive ×3 → reverse ×2 → steer → pitch → drift → drift fx → start → boost → nitro → spin → slip → bump → ramp jump → respawn → showoff → finish → item → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/geode_buggy-idle.gif) · 2 s · loop | [Drive](previews/geode_buggy-drive.gif) · 0.9 s · loop |
|:---:|:---:|
| ![geode_buggy idle](previews/geode_buggy-idle.gif) | ![geode_buggy drive](previews/geode_buggy-drive.gif) |

| [Reverse](previews/geode_buggy-reverse.gif) · 1.8 s · loop | [Steer](previews/geode_buggy-steer.gif) · 1.8 s · hold |
|:---:|:---:|
| ![geode_buggy reverse](previews/geode_buggy-reverse.gif) | ![geode_buggy steer](previews/geode_buggy-steer.gif) |

| [Pitch](previews/geode_buggy-pitch.gif) · 1.8 s · hold | [Drift](previews/geode_buggy-drift.gif) · 0.9 s · hold |
|:---:|:---:|
| ![geode_buggy pitch](previews/geode_buggy-pitch.gif) | ![geode_buggy drift](previews/geode_buggy-drift.gif) |

| [Drift fx](previews/geode_buggy-drift_fx.gif) · 2.7 s · loop | [Start](previews/geode_buggy-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![geode_buggy drift_fx](previews/geode_buggy-drift_fx.gif) | ![geode_buggy start](previews/geode_buggy-start.gif) |

| [Boost](previews/geode_buggy-boost.gif) · 1.8 s · hold | [Nitro](previews/geode_buggy-nitro.gif) · 2.7 s · hold |
|:---:|:---:|
| ![geode_buggy boost](previews/geode_buggy-boost.gif) | ![geode_buggy nitro](previews/geode_buggy-nitro.gif) |

| [Spin](previews/geode_buggy-spin.gif) · 1.8 s · hold | [Slip](previews/geode_buggy-slip.gif) · 1.8 s · hold |
|:---:|:---:|
| ![geode_buggy spin](previews/geode_buggy-spin.gif) | ![geode_buggy slip](previews/geode_buggy-slip.gif) |

| [Bump](previews/geode_buggy-bump.gif) · 0.9 s · hold | [Ramp jump](previews/geode_buggy-ramp_jump.gif) · 1.8 s · hold |
|:---:|:---:|
| ![geode_buggy bump](previews/geode_buggy-bump.gif) | ![geode_buggy ramp_jump](previews/geode_buggy-ramp_jump.gif) |

| [Respawn](previews/geode_buggy-respawn.gif) · 2 s · hold | [Showoff](previews/geode_buggy-showoff.gif) · 2.7 s · hold |
|:---:|:---:|
| ![geode_buggy respawn](previews/geode_buggy-respawn.gif) | ![geode_buggy showoff](previews/geode_buggy-showoff.gif) |

| [Finish](previews/geode_buggy-finish.gif) · 2.7 s · hold | [Item](previews/geode_buggy-item.gif) · 1.8 s · hold |
|:---:|:---:|
| ![geode_buggy finish](previews/geode_buggy-finish.gif) | ![geode_buggy item](previews/geode_buggy-item.gif) |

[Hit](previews/geode_buggy-hit.gif) · 1.8 s · hold

![geode_buggy hit](previews/geode_buggy-hit.gif)

<!-- clips:end -->

## Animation design

Long, soft springs let the wheels droop far below the frame in the air. The pipes kick with each rev, and the rack lids open for the canisters and clap on hard landings. The whip, the tow hook and the mud flaps swing freely.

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
/summon modelling:geode_buggy ~ ~ ~4
/event entity @e[type=modelling:geode_buggy,c=1] modelling:start
/event entity @e[type=modelling:geode_buggy,c=1] modelling:boost
/event entity @e[type=modelling:geode_buggy,c=1] modelling:nitro
/event entity @e[type=modelling:geode_buggy,c=1] modelling:spin
/event entity @e[type=modelling:geode_buggy,c=1] modelling:hit
/event entity @e[type=modelling:geode_buggy,c=1] modelling:slip
/event entity @e[type=modelling:geode_buggy,c=1] modelling:bump
/event entity @e[type=modelling:geode_buggy,c=1] modelling:ramp_jump
/event entity @e[type=modelling:geode_buggy,c=1] modelling:respawn
/event entity @e[type=modelling:geode_buggy,c=1] modelling:showoff
/event entity @e[type=modelling:geode_buggy,c=1] modelling:finish
/event entity @e[type=modelling:geode_buggy,c=1] modelling:item
/event entity @e[type=modelling:geode_buggy,c=1] modelling:drift_start
/event entity @e[type=modelling:geode_buggy,c=1] modelling:drift_end
```

Run one action at a time and let it finish. Drift while steering to see the counter-steer and vanilla dust. The rider seat position, steering response and the speed-driven wheel turns and exhaust rendering are offline estimates and remain unverified in game.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Geode Buggy front](previews/geode_buggy-front.png) | ![Geode Buggy back](previews/geode_buggy-back.png) | ![Geode Buggy left](previews/geode_buggy-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Geode Buggy right](previews/geode_buggy-right.png) | ![Geode Buggy top](previews/geode_buggy-top.png) | ![Geode Buggy bottom](previews/geode_buggy-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Geode Buggy texture](previews/geode_buggy-texture.png) | ![Geode Buggy icon](previews/geode_buggy-icon.png) |

Repeated parts share UV islands. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
