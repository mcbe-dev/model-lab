# Dynamo Beetle

A beetle swallowed the quay generator and never needed lunch again. Wind the key before long flights.

![Dynamo Beetle 3d](previews/dynamo_beetle-3d.png)

[Standalone add-on](dynamo_beetle.mcaddon) · [Blockbench project](dynamo_beetle.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:dynamo_beetle ~ ~ ~`. This creature rig has 34 bones and 160 cubes. The entity has 44 health. It plays `overcharge` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:dynamo_beetle,c=1] modelling:gore
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 15.85 s

![dynamo_beetle full animation reel](previews/dynamo_beetle-all.gif)

idle → scuttle ×3 → overcharge → gore → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/dynamo_beetle-idle.gif) · 4 s · loop | [Scuttle](previews/dynamo_beetle-scuttle.gif) · 0.8 s · loop |
|:---:|:---:|
| ![dynamo_beetle idle](previews/dynamo_beetle-idle.gif) | ![dynamo_beetle scuttle](previews/dynamo_beetle-scuttle.gif) |

| [Overcharge](previews/dynamo_beetle-overcharge.gif) · 3.4 s · hold | [Gore](previews/dynamo_beetle-gore.gif) · 1.8 s · hold |
|:---:|:---:|
| ![dynamo_beetle overcharge](previews/dynamo_beetle-overcharge.gif) | ![dynamo_beetle gore](previews/dynamo_beetle-gore.gif) |

| [Hit](previews/dynamo_beetle-hit.gif) · 0.4 s · hold | [Death](previews/dynamo_beetle-death.gif) · 2.8 s · hold |
|:---:|:---:|
| ![dynamo_beetle hit](previews/dynamo_beetle-hit.gif) | ![dynamo_beetle death](previews/dynamo_beetle-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Dynamo Beetle front](previews/dynamo_beetle-front.png) | ![Dynamo Beetle back](previews/dynamo_beetle-back.png) | ![Dynamo Beetle left](previews/dynamo_beetle-left.png) |
| Right | Top | Bottom |
| ![Dynamo Beetle right](previews/dynamo_beetle-right.png) | ![Dynamo Beetle top](previews/dynamo_beetle-top.png) | ![Dynamo Beetle bottom](previews/dynamo_beetle-bottom.png) |

## Artwork

| Editor texture | [32 px icon](dynamo_beetle.png) |
| --- | --- |
| ![Dynamo Beetle texture](previews/dynamo_beetle-texture.png) | ![Dynamo Beetle icon](previews/dynamo_beetle-icon.png) |

[Geometry](RP/models/entity/dynamo_beetle.geo.json) · [Animation](RP/animations/dynamo_beetle.animation.json) · [Emissive texture](RP/textures/entity/dynamo_beetle.png) · [Behavior](BP/entities/dynamo_beetle.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
