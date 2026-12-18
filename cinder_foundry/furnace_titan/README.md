# Furnace Titan

The foundry built a furnace that could carry its own hammer. It still works the night shift and shakes the coal loose with every step.

![Furnace Titan 3d](previews/furnace_titan-3d.png)

[Standalone add-on](furnace_titan.mcaddon) · [Blockbench project](furnace_titan.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:furnace_titan ~ ~ ~`. This boss rig has 18 bones and 109 cubes. The entity has 500 health. It plays `stoke` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:furnace_titan,c=1] modelling:slam
/event entity @e[type=modelling:furnace_titan,c=1] modelling:roar
```

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 18.6 s

![furnace_titan full animation reel](previews/furnace_titan-all.gif)

idle → walk ×2 → slam → roar → stoke → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/furnace_titan-idle.gif) · 4 s · loop | [Walk](previews/furnace_titan-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![furnace_titan idle](previews/furnace_titan-idle.gif) | ![furnace_titan walk](previews/furnace_titan-walk.gif) |

| [Slam](previews/furnace_titan-slam.gif) · 2 s · hold | [Roar](previews/furnace_titan-roar.gif) · 2.4 s · hold |
|:---:|:---:|
| ![furnace_titan slam](previews/furnace_titan-slam.gif) | ![furnace_titan roar](previews/furnace_titan-roar.gif) |

| [Stoke](previews/furnace_titan-stoke.gif) · 2.4 s · hold | [Hit](previews/furnace_titan-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![furnace_titan stoke](previews/furnace_titan-stoke.gif) | ![furnace_titan hit](previews/furnace_titan-hit.gif) |

[Death](previews/furnace_titan-death.gif) · 3 s · hold

![furnace_titan death](previews/furnace_titan-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Furnace Titan front](previews/furnace_titan-front.png) | ![Furnace Titan back](previews/furnace_titan-back.png) | ![Furnace Titan left](previews/furnace_titan-left.png) |
| Right | Top | Bottom |
| ![Furnace Titan right](previews/furnace_titan-right.png) | ![Furnace Titan top](previews/furnace_titan-top.png) | ![Furnace Titan bottom](previews/furnace_titan-bottom.png) |

## Artwork

| Editor texture | [32 px icon](furnace_titan.png) |
| --- | --- |
| ![Furnace Titan texture](previews/furnace_titan-texture.png) | ![Furnace Titan icon](previews/furnace_titan-icon.png) |

[Geometry](RP/models/entity/furnace_titan.geo.json) · [Animation](RP/animations/furnace_titan.animation.json) · [Emissive texture](RP/textures/entity/furnace_titan.png) · [Behavior](BP/entities/furnace_titan.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
