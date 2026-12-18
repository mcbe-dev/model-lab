# Tempest Ray

A ray rides the front edge of every storm with the overnight mail on its back. The lamp on its tail warns whoever flies behind.

![Tempest Ray 3d](previews/tempest_ray-3d.png)

[Standalone add-on](tempest_ray.mcaddon) · [Blockbench project](tempest_ray.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:tempest_ray ~ ~ ~`. This creature rig has 15 bones and 119 cubes. The entity has 48 health. It plays `roll` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:tempest_ray,c=1] modelling:dive
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 14.85 s

![tempest_ray full animation reel](previews/tempest_ray-all.gif)

idle → glide ×2 → roll → dive → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tempest_ray-idle.gif) · 3.2 s · loop | [Glide](previews/tempest_ray-glide.gif) · 1.6 s · loop |
|:---:|:---:|
| ![tempest_ray idle](previews/tempest_ray-idle.gif) | ![tempest_ray glide](previews/tempest_ray-glide.gif) |

| [Roll](previews/tempest_ray-roll.gif) · 2.6 s · once | [Dive](previews/tempest_ray-dive.gif) · 2 s · once |
|:---:|:---:|
| ![tempest_ray roll](previews/tempest_ray-roll.gif) | ![tempest_ray dive](previews/tempest_ray-dive.gif) |

| [Hit](previews/tempest_ray-hit.gif) · 0.4 s · once | [Death](previews/tempest_ray-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![tempest_ray hit](previews/tempest_ray-hit.gif) | ![tempest_ray death](previews/tempest_ray-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tempest Ray front](previews/tempest_ray-front.png) | ![Tempest Ray back](previews/tempest_ray-back.png) | ![Tempest Ray left](previews/tempest_ray-left.png) |
| Right | Top | Bottom |
| ![Tempest Ray right](previews/tempest_ray-right.png) | ![Tempest Ray top](previews/tempest_ray-top.png) | ![Tempest Ray bottom](previews/tempest_ray-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tempest_ray.png) |
| --- | --- |
| ![Tempest Ray texture](previews/tempest_ray-texture.png) | ![Tempest Ray icon](previews/tempest_ray-icon.png) |

[Geometry](RP/models/entity/tempest_ray.geo.json) · [Animation](RP/animations/tempest_ray.animation.json) · [Emissive texture](RP/textures/entity/tempest_ray.png) · [Behavior](BP/entities/tempest_ray.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
