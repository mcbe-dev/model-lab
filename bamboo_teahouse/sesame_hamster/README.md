# Sesame Hamster

A hamster who stole one sesame ball and has been carrying it ever since. It stuffs its cheeks whenever anyone looks at the ball.

![Sesame Hamster 3d](previews/sesame_hamster-3d.png)

[Standalone add-on](sesame_hamster.mcaddon) · [Blockbench project](sesame_hamster.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:sesame_hamster ~ ~ ~`. This juvenile rig has 10 bones and 29 cubes. The entity has 8 health. It plays `stuff` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.8 s

![sesame_hamster full animation reel](previews/sesame_hamster-all.gif)

idle → walk ×5 → stuff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sesame_hamster-idle.gif) · 2.4 s · loop | [Walk](previews/sesame_hamster-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![sesame_hamster idle](previews/sesame_hamster-idle.gif) | ![sesame_hamster walk](previews/sesame_hamster-walk.gif) |

| [Stuff](previews/sesame_hamster-stuff.gif) · 2.8 s · hold | [Hit](previews/sesame_hamster-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sesame_hamster stuff](previews/sesame_hamster-stuff.gif) | ![sesame_hamster hit](previews/sesame_hamster-hit.gif) |

[Death](previews/sesame_hamster-death.gif) · 1.8 s · hold

![sesame_hamster death](previews/sesame_hamster-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sesame Hamster front](previews/sesame_hamster-front.png) | ![Sesame Hamster back](previews/sesame_hamster-back.png) | ![Sesame Hamster left](previews/sesame_hamster-left.png) |
| Right | Top | Bottom |
| ![Sesame Hamster right](previews/sesame_hamster-right.png) | ![Sesame Hamster top](previews/sesame_hamster-top.png) | ![Sesame Hamster bottom](previews/sesame_hamster-bottom.png) |

## Artwork

| Editor texture | [32 px icon](sesame_hamster.png) |
| --- | --- |
| ![Sesame Hamster texture](previews/sesame_hamster-texture.png) | ![Sesame Hamster icon](previews/sesame_hamster-icon.png) |

[Geometry](RP/models/entity/sesame_hamster.geo.json) · [Animation](RP/animations/sesame_hamster.animation.json) · [Emissive texture](RP/textures/entity/sesame_hamster.png) · [Behavior](BP/entities/sesame_hamster.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
