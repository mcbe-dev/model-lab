# Censer Rotor

An incense burner that learned to fly. It hovers over the night terrace on a striped rotor, drips moonlight wherever the air smells of rain and lifts its own lid to let the incense out.

![Censer Rotor 3d](previews/censer_rotor-3d.png)

[Standalone add-on](censer_rotor.mcaddon) · [Blockbench project](censer_rotor.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:censer_rotor ~ ~ ~`. This creature rig has 20 bones and 101 cubes. The entity has 20 health. It plays `incense` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.7 s

![censer_rotor full animation reel](previews/censer_rotor-all.gif)

idle → fly → incense → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/censer_rotor-idle.gif) · 4 s · loop | [Fly](previews/censer_rotor-fly.gif) · 2 s · loop |
|:---:|:---:|
| ![censer_rotor idle](previews/censer_rotor-idle.gif) | ![censer_rotor fly](previews/censer_rotor-fly.gif) |

| [Incense](previews/censer_rotor-incense.gif) · 3.6 s · hold | [Hit](previews/censer_rotor-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![censer_rotor incense](previews/censer_rotor-incense.gif) | ![censer_rotor hit](previews/censer_rotor-hit.gif) |

[Death](previews/censer_rotor-death.gif) · 2.8 s · hold

![censer_rotor death](previews/censer_rotor-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Censer Rotor front](previews/censer_rotor-front.png) | ![Censer Rotor back](previews/censer_rotor-back.png) | ![Censer Rotor left](previews/censer_rotor-left.png) |
| Right | Top | Bottom |
| ![Censer Rotor right](previews/censer_rotor-right.png) | ![Censer Rotor top](previews/censer_rotor-top.png) | ![Censer Rotor bottom](previews/censer_rotor-bottom.png) |

## Artwork

| Editor texture | [32 px icon](censer_rotor.png) |
| --- | --- |
| ![Censer Rotor texture](previews/censer_rotor-texture.png) | ![Censer Rotor icon](previews/censer_rotor-icon.png) |

[Geometry](RP/models/entity/censer_rotor.geo.json) · [Animation](RP/animations/censer_rotor.animation.json) · [Emissive texture](RP/textures/entity/censer_rotor.png) · [Behavior](BP/entities/censer_rotor.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
