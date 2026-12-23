# Noodle Sage

A hermit who answers every question with lunch. The broth in the bowl is older than the mountain road.

![Noodle Sage 3d](previews/noodle_sage-3d.png)

[Standalone add-on](noodle_sage.mcaddon) · [Blockbench project](noodle_sage.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:noodle_sage ~ ~ ~`. This creature rig has 38 bones and 151 cubes. The entity has 60 health. It plays `tap` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:noodle_sage,c=1] modelling:lunge
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 15.05 s

![noodle_sage full animation reel](previews/noodle_sage-all.gif)

idle → walk ×2 → lunge → tap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/noodle_sage-idle.gif) · 4 s · loop | [Walk](previews/noodle_sage-walk.gif) · 1.3 s · loop |
|:---:|:---:|
| ![noodle_sage idle](previews/noodle_sage-idle.gif) | ![noodle_sage walk](previews/noodle_sage-walk.gif) |

| [Lunge](previews/noodle_sage-lunge.gif) · 1.8 s · hold | [Tap](previews/noodle_sage-tap.gif) · 2.6 s · hold |
|:---:|:---:|
| ![noodle_sage lunge](previews/noodle_sage-lunge.gif) | ![noodle_sage tap](previews/noodle_sage-tap.gif) |

| [Hit](previews/noodle_sage-hit.gif) · 0.4 s · hold | [Death](previews/noodle_sage-death.gif) · 2.6 s · hold |
|:---:|:---:|
| ![noodle_sage hit](previews/noodle_sage-hit.gif) | ![noodle_sage death](previews/noodle_sage-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Noodle Sage front](previews/noodle_sage-front.png) | ![Noodle Sage back](previews/noodle_sage-back.png) | ![Noodle Sage left](previews/noodle_sage-left.png) |
| Right | Top | Bottom |
| ![Noodle Sage right](previews/noodle_sage-right.png) | ![Noodle Sage top](previews/noodle_sage-top.png) | ![Noodle Sage bottom](previews/noodle_sage-bottom.png) |

## Artwork

| Editor texture | [32 px icon](noodle_sage.png) |
| --- | --- |
| ![Noodle Sage texture](previews/noodle_sage-texture.png) | ![Noodle Sage icon](previews/noodle_sage-icon.png) |

[Geometry](RP/models/entity/noodle_sage.geo.json) · [Animation](RP/animations/noodle_sage.animation.json) · [Emissive texture](RP/textures/entity/noodle_sage.png) · [Behavior](BP/entities/noodle_sage.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
