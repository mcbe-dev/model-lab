# Summit Mammoth

The oldest mammoth on the ice carries the whole camp on its back. Its tusks froze solid during the first winter and never thawed.

![Summit Mammoth 3d](previews/summit_mammoth-3d.png)

Download the [standalone add-on](summit_mammoth.mcaddon), open the [Blockbench project](summit_mammoth.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:summit_mammoth ~ ~ ~`. This boss rig has 62 bones and 306 cubes. The entity has 450 health. It plays `trumpet` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:summit_mammoth,c=1] modelling:stomp
/event entity @e[type=modelling:summit_mammoth,c=1] modelling:gore
```

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 19.6 s

![summit_mammoth full animation reel](previews/summit_mammoth-all.gif)

idle → walk ×2 → stomp → gore → trumpet → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/summit_mammoth-idle.gif) · 4 s · loop | [Walk](previews/summit_mammoth-walk.gif) · 1.8 s · loop |
|:---:|:---:|
| ![summit_mammoth idle](previews/summit_mammoth-idle.gif) | ![summit_mammoth walk](previews/summit_mammoth-walk.gif) |

| [Stomp](previews/summit_mammoth-stomp.gif) · 2.2 s · hold | [Gore](previews/summit_mammoth-gore.gif) · 2 s · hold |
|:---:|:---:|
| ![summit_mammoth stomp](previews/summit_mammoth-stomp.gif) | ![summit_mammoth gore](previews/summit_mammoth-gore.gif) |

| [Trumpet](previews/summit_mammoth-trumpet.gif) · 3.2 s · hold | [Hit](previews/summit_mammoth-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![summit_mammoth trumpet](previews/summit_mammoth-trumpet.gif) | ![summit_mammoth hit](previews/summit_mammoth-hit.gif) |

[Death](previews/summit_mammoth-death.gif) · 3 s · hold

![summit_mammoth death](previews/summit_mammoth-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Summit Mammoth front](previews/summit_mammoth-front.png) | ![Summit Mammoth back](previews/summit_mammoth-back.png) | ![Summit Mammoth left](previews/summit_mammoth-left.png) |
| Right | Top | Bottom |
| ![Summit Mammoth right](previews/summit_mammoth-right.png) | ![Summit Mammoth top](previews/summit_mammoth-top.png) | ![Summit Mammoth bottom](previews/summit_mammoth-bottom.png) |

## Artwork

| Editor texture | [32 px icon](summit_mammoth.png) |
| --- | --- |
| ![Summit Mammoth texture](previews/summit_mammoth-texture.png) | ![Summit Mammoth icon](previews/summit_mammoth-icon.png) |

Source files: [Geometry](RP/models/entity/summit_mammoth.geo.json), [Animation](RP/animations/summit_mammoth.animation.json), [Emissive texture](RP/textures/entity/summit_mammoth.png), [Behavior](BP/entities/summit_mammoth.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
