# Balloon Octopus

The head of the sorting room fills its own head with warm air. Eight arms stamp, weigh, tie and file at the same time.

![Balloon Octopus 3d](previews/balloon_octopus-3d.png)

[Standalone add-on](balloon_octopus.mcaddon) · [Blockbench project](balloon_octopus.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:balloon_octopus ~ ~ ~`. This creature rig has 26 bones and 128 cubes. The entity has 36 health. It plays `sort` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:balloon_octopus,c=1] modelling:whirl
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 15.45 s

![balloon_octopus full animation reel](previews/balloon_octopus-all.gif)

idle → float ×2 → sort → whirl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/balloon_octopus-idle.gif) · 3.2 s · loop | [Float](previews/balloon_octopus-float.gif) · 1.6 s · loop |
|:---:|:---:|
| ![balloon_octopus idle](previews/balloon_octopus-idle.gif) | ![balloon_octopus float](previews/balloon_octopus-float.gif) |

| [Sort](previews/balloon_octopus-sort.gif) · 3.2 s · hold | [Whirl](previews/balloon_octopus-whirl.gif) · 2 s · hold |
|:---:|:---:|
| ![balloon_octopus sort](previews/balloon_octopus-sort.gif) | ![balloon_octopus whirl](previews/balloon_octopus-whirl.gif) |

| [Hit](previews/balloon_octopus-hit.gif) · 0.4 s · hold | [Death](previews/balloon_octopus-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![balloon_octopus hit](previews/balloon_octopus-hit.gif) | ![balloon_octopus death](previews/balloon_octopus-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Balloon Octopus front](previews/balloon_octopus-front.png) | ![Balloon Octopus back](previews/balloon_octopus-back.png) | ![Balloon Octopus left](previews/balloon_octopus-left.png) |
| Right | Top | Bottom |
| ![Balloon Octopus right](previews/balloon_octopus-right.png) | ![Balloon Octopus top](previews/balloon_octopus-top.png) | ![Balloon Octopus bottom](previews/balloon_octopus-bottom.png) |

## Artwork

| Editor texture | [32 px icon](balloon_octopus.png) |
| --- | --- |
| ![Balloon Octopus texture](previews/balloon_octopus-texture.png) | ![Balloon Octopus icon](previews/balloon_octopus-icon.png) |

[Geometry](RP/models/entity/balloon_octopus.geo.json) · [Animation](RP/animations/balloon_octopus.animation.json) · [Emissive texture](RP/textures/entity/balloon_octopus.png) · [Behavior](BP/entities/balloon_octopus.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
