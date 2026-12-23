# Drift Narwhal

A narwhal swims through the aurora above the caravan with the spare bedrolls strapped to its back. Its ice tusk always points at the next camp.

![Drift Narwhal 3d](previews/drift_narwhal-3d.png)

Download the [standalone add-on](drift_narwhal.mcaddon), open the [Blockbench project](drift_narwhal.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:drift_narwhal ~ ~ ~`. This creature rig has 30 bones and 72 cubes. The entity has 26 health. It plays `breach` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:drift_narwhal,c=1] modelling:lunge
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 15.45 s

![drift_narwhal full animation reel](previews/drift_narwhal-all.gif)

idle → swim ×2 → breach → lunge → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/drift_narwhal-idle.gif) · 3.2 s · loop | [Swim](previews/drift_narwhal-swim.gif) · 1.6 s · loop |
|:---:|:---:|
| ![drift_narwhal idle](previews/drift_narwhal-idle.gif) | ![drift_narwhal swim](previews/drift_narwhal-swim.gif) |

| [Breach](previews/drift_narwhal-breach.gif) · 3.2 s · hold | [Lunge](previews/drift_narwhal-lunge.gif) · 2 s · hold |
|:---:|:---:|
| ![drift_narwhal breach](previews/drift_narwhal-breach.gif) | ![drift_narwhal lunge](previews/drift_narwhal-lunge.gif) |

| [Hit](previews/drift_narwhal-hit.gif) · 0.4 s · hold | [Death](previews/drift_narwhal-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![drift_narwhal hit](previews/drift_narwhal-hit.gif) | ![drift_narwhal death](previews/drift_narwhal-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Drift Narwhal front](previews/drift_narwhal-front.png) | ![Drift Narwhal back](previews/drift_narwhal-back.png) | ![Drift Narwhal left](previews/drift_narwhal-left.png) |
| Right | Top | Bottom |
| ![Drift Narwhal right](previews/drift_narwhal-right.png) | ![Drift Narwhal top](previews/drift_narwhal-top.png) | ![Drift Narwhal bottom](previews/drift_narwhal-bottom.png) |

## Artwork

| Editor texture | [32 px icon](drift_narwhal.png) |
| --- | --- |
| ![Drift Narwhal texture](previews/drift_narwhal-texture.png) | ![Drift Narwhal icon](previews/drift_narwhal-icon.png) |

Source files: [Geometry](RP/models/entity/drift_narwhal.geo.json), [Animation](RP/animations/drift_narwhal.animation.json), [Emissive texture](RP/textures/entity/drift_narwhal.png), [Behavior](BP/entities/drift_narwhal.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
