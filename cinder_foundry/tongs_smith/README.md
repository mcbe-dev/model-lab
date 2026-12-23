# Tongs Smith

A thin automaton in a leather apron. It has held the same ingot since the first pour and checks the color every few minutes.

![Tongs Smith 3d](previews/tongs_smith-3d.png)

[Standalone add-on](tongs_smith.mcaddon) · [Blockbench project](tongs_smith.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:tongs_smith ~ ~ ~`. This creature rig has 23 bones and 130 cubes. The entity has 40 health. It plays `inspect` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:tongs_smith,c=1] modelling:quench
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 20.35 s

![tongs_smith full animation reel](previews/tongs_smith-all.gif)

idle → walk ×2 → quench → inspect → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tongs_smith-idle.gif) · 6 s · loop | [Walk](previews/tongs_smith-walk.gif) · 1.25 s · loop |
|:---:|:---:|
| ![tongs_smith idle](previews/tongs_smith-idle.gif) | ![tongs_smith walk](previews/tongs_smith-walk.gif) |

| [Quench](previews/tongs_smith-quench.gif) · 3.4 s · hold | [Inspect](previews/tongs_smith-inspect.gif) · 4 s · hold |
|:---:|:---:|
| ![tongs_smith quench](previews/tongs_smith-quench.gif) | ![tongs_smith inspect](previews/tongs_smith-inspect.gif) |

| [Hit](previews/tongs_smith-hit.gif) · 0.4 s · hold | [Death](previews/tongs_smith-death.gif) · 3 s · hold |
|:---:|:---:|
| ![tongs_smith hit](previews/tongs_smith-hit.gif) | ![tongs_smith death](previews/tongs_smith-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tongs Smith front](previews/tongs_smith-front.png) | ![Tongs Smith back](previews/tongs_smith-back.png) | ![Tongs Smith left](previews/tongs_smith-left.png) |
| Right | Top | Bottom |
| ![Tongs Smith right](previews/tongs_smith-right.png) | ![Tongs Smith top](previews/tongs_smith-top.png) | ![Tongs Smith bottom](previews/tongs_smith-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tongs_smith.png) |
| --- | --- |
| ![Tongs Smith texture](previews/tongs_smith-texture.png) | ![Tongs Smith icon](previews/tongs_smith-icon.png) |

[Geometry](RP/models/entity/tongs_smith.geo.json) · [Animation](RP/animations/tongs_smith.animation.json) · [Emissive texture](RP/textures/entity/tongs_smith.png) · [Behavior](BP/entities/tongs_smith.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
