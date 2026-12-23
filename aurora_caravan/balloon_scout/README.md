# Balloon Scout

A small survey machine hangs below a striped balloon. It counts crystals and never agrees with the map.

![Balloon Scout 3d](previews/balloon_scout-3d.png)

Download the [standalone add-on](balloon_scout.mcaddon), open the [Blockbench project](balloon_scout.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:balloon_scout ~ ~ ~`. This creature rig has 28 bones and 119 cubes. The entity has 30 health. It plays `survey` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:balloon_scout,c=1] modelling:ascend
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 16.25 s

![balloon_scout full animation reel](previews/balloon_scout-all.gif)

idle → fly → survey → ascend → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/balloon_scout-idle.gif) · 4 s · loop | [Fly](previews/balloon_scout-fly.gif) · 2 s · loop |
|:---:|:---:|
| ![balloon_scout idle](previews/balloon_scout-idle.gif) | ![balloon_scout fly](previews/balloon_scout-fly.gif) |

| [Survey](previews/balloon_scout-survey.gif) · 3.6 s · hold | [Ascend](previews/balloon_scout-ascend.gif) · 2.4 s · hold |
|:---:|:---:|
| ![balloon_scout survey](previews/balloon_scout-survey.gif) | ![balloon_scout ascend](previews/balloon_scout-ascend.gif) |

| [Hit](previews/balloon_scout-hit.gif) · 0.4 s · hold | [Death](previews/balloon_scout-death.gif) · 2.8 s · hold |
|:---:|:---:|
| ![balloon_scout hit](previews/balloon_scout-hit.gif) | ![balloon_scout death](previews/balloon_scout-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Balloon Scout front](previews/balloon_scout-front.png) | ![Balloon Scout back](previews/balloon_scout-back.png) | ![Balloon Scout left](previews/balloon_scout-left.png) |
| Right | Top | Bottom |
| ![Balloon Scout right](previews/balloon_scout-right.png) | ![Balloon Scout top](previews/balloon_scout-top.png) | ![Balloon Scout bottom](previews/balloon_scout-bottom.png) |

## Artwork

| Editor texture | [32 px icon](balloon_scout.png) |
| --- | --- |
| ![Balloon Scout texture](previews/balloon_scout-texture.png) | ![Balloon Scout icon](previews/balloon_scout-icon.png) |

Source files: [Geometry](RP/models/entity/balloon_scout.geo.json), [Animation](RP/animations/balloon_scout.animation.json), [Emissive texture](RP/textures/entity/balloon_scout.png), [Behavior](BP/entities/balloon_scout.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
