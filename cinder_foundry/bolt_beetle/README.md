# Bolt Beetle

A rhinoceros beetle that grew a hex bolt for a horn. It shoves stray ingots back into line and airs its glowing wing cases when the shop gets too hot.

![Bolt Beetle 3d](previews/bolt_beetle-3d.png)

[Standalone add-on](bolt_beetle.mcaddon) · [Blockbench project](bolt_beetle.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:bolt_beetle ~ ~ ~`. This creature rig has 42 bones and 72 cubes. The entity has 26 health. It plays `vent` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.1 s

![bolt_beetle full animation reel](previews/bolt_beetle-all.gif)

idle → scuttle ×4 → vent → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bolt_beetle-idle.gif) · 4.4 s · loop | [Scuttle](previews/bolt_beetle-scuttle.gif) · 0.7 s · loop |
|:---:|:---:|
| ![bolt_beetle idle](previews/bolt_beetle-idle.gif) | ![bolt_beetle scuttle](previews/bolt_beetle-scuttle.gif) |

| [Vent](previews/bolt_beetle-vent.gif) · 3.2 s · hold | [Hit](previews/bolt_beetle-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bolt_beetle vent](previews/bolt_beetle-vent.gif) | ![bolt_beetle hit](previews/bolt_beetle-hit.gif) |

[Death](previews/bolt_beetle-death.gif) · 2.4 s · hold

![bolt_beetle death](previews/bolt_beetle-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Bolt Beetle front](previews/bolt_beetle-front.png) | ![Bolt Beetle back](previews/bolt_beetle-back.png) | ![Bolt Beetle left](previews/bolt_beetle-left.png) |
| Right | Top | Bottom |
| ![Bolt Beetle right](previews/bolt_beetle-right.png) | ![Bolt Beetle top](previews/bolt_beetle-top.png) | ![Bolt Beetle bottom](previews/bolt_beetle-bottom.png) |

## Artwork

| Editor texture | [32 px icon](bolt_beetle.png) |
| --- | --- |
| ![Bolt Beetle texture](previews/bolt_beetle-texture.png) | ![Bolt Beetle icon](previews/bolt_beetle-icon.png) |

[Geometry](RP/models/entity/bolt_beetle.geo.json) · [Animation](RP/animations/bolt_beetle.animation.json) · [Emissive texture](RP/textures/entity/bolt_beetle.png) · [Behavior](BP/entities/bolt_beetle.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
