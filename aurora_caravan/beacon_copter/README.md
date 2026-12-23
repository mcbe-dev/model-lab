# Beacon Copter

A stove with a rotor on its lid flies ahead of the caravan and carries a signal lantern on a winch chain. When the snow closes in it swings the lantern in wide circles so the sleds can find the trail.

![Beacon Copter 3d](previews/beacon_copter-3d.png)

Download the [standalone add-on](beacon_copter.mcaddon), open the [Blockbench project](beacon_copter.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:beacon_copter ~ ~ ~`. This creature rig has 29 bones and 107 cubes. The entity has 20 health. It plays `signal` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 18.5 s

![beacon_copter full animation reel](previews/beacon_copter-all.gif)

idle → fly → signal → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/beacon_copter-idle.gif) · 4 s · loop | [Fly](previews/beacon_copter-fly.gif) · 2 s · loop |
|:---:|:---:|
| ![beacon_copter idle](previews/beacon_copter-idle.gif) | ![beacon_copter fly](previews/beacon_copter-fly.gif) |

| [Signal](previews/beacon_copter-signal.gif) · 6.4 s · hold | [Hit](previews/beacon_copter-hit.gif) · 1.2 s · hold |
|:---:|:---:|
| ![beacon_copter signal](previews/beacon_copter-signal.gif) | ![beacon_copter hit](previews/beacon_copter-hit.gif) |

[Death](previews/beacon_copter-death.gif) · 4 s · hold

![beacon_copter death](previews/beacon_copter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Beacon Copter front](previews/beacon_copter-front.png) | ![Beacon Copter back](previews/beacon_copter-back.png) | ![Beacon Copter left](previews/beacon_copter-left.png) |
| Right | Top | Bottom |
| ![Beacon Copter right](previews/beacon_copter-right.png) | ![Beacon Copter top](previews/beacon_copter-top.png) | ![Beacon Copter bottom](previews/beacon_copter-bottom.png) |

## Artwork

| Editor texture | [32 px icon](beacon_copter.png) |
| --- | --- |
| ![Beacon Copter texture](previews/beacon_copter-texture.png) | ![Beacon Copter icon](previews/beacon_copter-icon.png) |

Source files: [Geometry](RP/models/entity/beacon_copter.geo.json), [Animation](RP/animations/beacon_copter.animation.json), [Emissive texture](RP/textures/entity/beacon_copter.png), [Behavior](BP/entities/beacon_copter.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
