# Ember Rotor

A flying stove inspects the chimneys. It hums when a flue is clear and drops sparks when one is blocked.

![Ember Rotor 3d](previews/ember_rotor-3d.png)

[Standalone add-on](ember_rotor.mcaddon) · [Blockbench project](ember_rotor.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:ember_rotor ~ ~ ~`. This creature rig has 12 bones and 64 cubes. The entity has 20 health. It plays `flare` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![ember_rotor full animation reel](previews/ember_rotor-all.gif)

idle → fly ×3 → flare → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ember_rotor-idle.gif) · 2 s · loop | [Fly](previews/ember_rotor-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![ember_rotor idle](previews/ember_rotor-idle.gif) | ![ember_rotor fly](previews/ember_rotor-fly.gif) |

| [Flare](previews/ember_rotor-flare.gif) · 2.4 s · hold | [Hit](previews/ember_rotor-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ember_rotor flare](previews/ember_rotor-flare.gif) | ![ember_rotor hit](previews/ember_rotor-hit.gif) |

[Death](previews/ember_rotor-death.gif) · 2 s · hold

![ember_rotor death](previews/ember_rotor-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ember Rotor front](previews/ember_rotor-front.png) | ![Ember Rotor back](previews/ember_rotor-back.png) | ![Ember Rotor left](previews/ember_rotor-left.png) |
| Right | Top | Bottom |
| ![Ember Rotor right](previews/ember_rotor-right.png) | ![Ember Rotor top](previews/ember_rotor-top.png) | ![Ember Rotor bottom](previews/ember_rotor-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ember_rotor.png) |
| --- | --- |
| ![Ember Rotor texture](previews/ember_rotor-texture.png) | ![Ember Rotor icon](previews/ember_rotor-icon.png) |

[Geometry](RP/models/entity/ember_rotor.geo.json) · [Animation](RP/animations/ember_rotor.animation.json) · [Emissive texture](RP/textures/entity/ember_rotor.png) · [Behavior](BP/entities/ember_rotor.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
