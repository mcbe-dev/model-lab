# Glider Squirrel

A flying squirrel glides the urgent notes from the mooring masts to the counter. It wears goggles for the landings, which are frequent and sudden.

![Glider Squirrel 3d](previews/glider_squirrel-3d.png)

[Standalone add-on](glider_squirrel.mcaddon) · [Blockbench project](glider_squirrel.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:glider_squirrel ~ ~ ~`. This creature rig has 12 bones and 28 cubes. The entity has 8 health. It plays `glide` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.2 s

![glider_squirrel full animation reel](previews/glider_squirrel-all.gif)

idle → glide → scamper ×5 → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glider_squirrel-idle.gif) · 2.4 s · loop | [Glide](previews/glider_squirrel-glide.gif) · 2.4 s · hold |
|:---:|:---:|
| ![glider_squirrel idle](previews/glider_squirrel-idle.gif) | ![glider_squirrel glide](previews/glider_squirrel-glide.gif) |

| [Scamper](previews/glider_squirrel-scamper.gif) · 0.5 s · loop | [Hit](previews/glider_squirrel-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![glider_squirrel scamper](previews/glider_squirrel-scamper.gif) | ![glider_squirrel hit](previews/glider_squirrel-hit.gif) |

[Death](previews/glider_squirrel-death.gif) · 1.6 s · hold

![glider_squirrel death](previews/glider_squirrel-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Glider Squirrel front](previews/glider_squirrel-front.png) | ![Glider Squirrel back](previews/glider_squirrel-back.png) | ![Glider Squirrel left](previews/glider_squirrel-left.png) |
| Right | Top | Bottom |
| ![Glider Squirrel right](previews/glider_squirrel-right.png) | ![Glider Squirrel top](previews/glider_squirrel-top.png) | ![Glider Squirrel bottom](previews/glider_squirrel-bottom.png) |

## Artwork

| Editor texture | [32 px icon](glider_squirrel.png) |
| --- | --- |
| ![Glider Squirrel texture](previews/glider_squirrel-texture.png) | ![Glider Squirrel icon](previews/glider_squirrel-icon.png) |

[Geometry](RP/models/entity/glider_squirrel.geo.json) · [Animation](RP/animations/glider_squirrel.animation.json) · [Emissive texture](RP/textures/entity/glider_squirrel.png) · [Behavior](BP/entities/glider_squirrel.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
