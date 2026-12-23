# Courier Owl

A snowy owl flies ahead of the caravan and reads the weather through two polished lenses.

![Courier Owl 3d](previews/courier_owl-3d.png)

Download the [standalone add-on](courier_owl.mcaddon), open the [Blockbench project](courier_owl.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:courier_owl ~ ~ ~`. This creature rig has 39 bones and 89 cubes. The entity has 18 health. It plays `scout` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:courier_owl,c=1] modelling:dive
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 13.45 s

![courier_owl full animation reel](previews/courier_owl-all.gif)

idle → fly ×3 → scout → dive → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/courier_owl-idle.gif) · 2.4 s · loop | [Fly](previews/courier_owl-fly.gif) · 0.8 s · loop |
|:---:|:---:|
| ![courier_owl idle](previews/courier_owl-idle.gif) | ![courier_owl fly](previews/courier_owl-fly.gif) |

| [Scout](previews/courier_owl-scout.gif) · 3.2 s · hold | [Dive](previews/courier_owl-dive.gif) · 2 s · hold |
|:---:|:---:|
| ![courier_owl scout](previews/courier_owl-scout.gif) | ![courier_owl dive](previews/courier_owl-dive.gif) |

| [Hit](previews/courier_owl-hit.gif) · 0.4 s · hold | [Death](previews/courier_owl-death.gif) · 2 s · hold |
|:---:|:---:|
| ![courier_owl hit](previews/courier_owl-hit.gif) | ![courier_owl death](previews/courier_owl-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Courier Owl front](previews/courier_owl-front.png) | ![Courier Owl back](previews/courier_owl-back.png) | ![Courier Owl left](previews/courier_owl-left.png) |
| Right | Top | Bottom |
| ![Courier Owl right](previews/courier_owl-right.png) | ![Courier Owl top](previews/courier_owl-top.png) | ![Courier Owl bottom](previews/courier_owl-bottom.png) |

## Artwork

| Editor texture | [32 px icon](courier_owl.png) |
| --- | --- |
| ![Courier Owl texture](previews/courier_owl-texture.png) | ![Courier Owl icon](previews/courier_owl-icon.png) |

Source files: [Geometry](RP/models/entity/courier_owl.geo.json), [Animation](RP/animations/courier_owl.animation.json), [Emissive texture](RP/textures/entity/courier_owl.png), [Behavior](BP/entities/courier_owl.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
