# Antler Wisp

A spirit in a borrowed hood leads lost sleds home. Four snowballs circle it and fall asleep when it stops.

![Antler Wisp 3d](previews/antler_wisp-3d.png)

Download the [standalone add-on](antler_wisp.mcaddon), open the [Blockbench project](antler_wisp.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:antler_wisp ~ ~ ~`. This creature rig has 11 bones and 51 cubes. The entity has 20 health. It plays `kindle` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:antler_wisp,c=1] modelling:volley
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 15.65 s

![antler_wisp full animation reel](previews/antler_wisp-all.gif)

idle → drift ×2 → kindle → volley → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/antler_wisp-idle.gif) · 3.2 s · loop | [Drift](previews/antler_wisp-drift.gif) · 1.6 s · loop |
|:---:|:---:|
| ![antler_wisp idle](previews/antler_wisp-idle.gif) | ![antler_wisp drift](previews/antler_wisp-drift.gif) |

| [Kindle](previews/antler_wisp-kindle.gif) · 3.2 s · hold | [Volley](previews/antler_wisp-volley.gif) · 2.2 s · hold |
|:---:|:---:|
| ![antler_wisp kindle](previews/antler_wisp-kindle.gif) | ![antler_wisp volley](previews/antler_wisp-volley.gif) |

| [Hit](previews/antler_wisp-hit.gif) · 0.4 s · hold | [Death](previews/antler_wisp-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![antler_wisp hit](previews/antler_wisp-hit.gif) | ![antler_wisp death](previews/antler_wisp-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Antler Wisp front](previews/antler_wisp-front.png) | ![Antler Wisp back](previews/antler_wisp-back.png) | ![Antler Wisp left](previews/antler_wisp-left.png) |
| Right | Top | Bottom |
| ![Antler Wisp right](previews/antler_wisp-right.png) | ![Antler Wisp top](previews/antler_wisp-top.png) | ![Antler Wisp bottom](previews/antler_wisp-bottom.png) |

## Artwork

| Editor texture | [32 px icon](antler_wisp.png) |
| --- | --- |
| ![Antler Wisp texture](previews/antler_wisp-texture.png) | ![Antler Wisp icon](previews/antler_wisp-icon.png) |

Source files: [Geometry](RP/models/entity/antler_wisp.geo.json), [Animation](RP/animations/antler_wisp.animation.json), [Emissive texture](RP/textures/entity/antler_wisp.png), [Behavior](BP/entities/antler_wisp.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
