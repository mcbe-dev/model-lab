# Thunder Ram

A ram grazed on a thunderhead and kept the weather. The quay charges its lamps by brushing the fleece.

![Thunder Ram 3d](previews/thunder_ram-3d.png)

[Standalone add-on](thunder_ram.mcaddon) · [Blockbench project](thunder_ram.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:thunder_ram ~ ~ ~`. This creature rig has 28 bones and 120 cubes. The entity has 40 health. It plays `crackle` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:thunder_ram,c=1] modelling:charge
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 16.15 s

![thunder_ram full animation reel](previews/thunder_ram-all.gif)

idle → walk ×2 → crackle → charge → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/thunder_ram-idle.gif) · 4.4 s · loop | [Walk](previews/thunder_ram-walk.gif) · 1.7 s · loop |
|:---:|:---:|
| ![thunder_ram idle](previews/thunder_ram-idle.gif) | ![thunder_ram walk](previews/thunder_ram-walk.gif) |

| [Crackle](previews/thunder_ram-crackle.gif) · 2.6 s · hold | [Charge](previews/thunder_ram-charge.gif) · 2.1 s · hold |
|:---:|:---:|
| ![thunder_ram crackle](previews/thunder_ram-crackle.gif) | ![thunder_ram charge](previews/thunder_ram-charge.gif) |

| [Hit](previews/thunder_ram-hit.gif) · 0.4 s · hold | [Death](previews/thunder_ram-death.gif) · 2.2 s · hold |
|:---:|:---:|
| ![thunder_ram hit](previews/thunder_ram-hit.gif) | ![thunder_ram death](previews/thunder_ram-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Thunder Ram front](previews/thunder_ram-front.png) | ![Thunder Ram back](previews/thunder_ram-back.png) | ![Thunder Ram left](previews/thunder_ram-left.png) |
| Right | Top | Bottom |
| ![Thunder Ram right](previews/thunder_ram-right.png) | ![Thunder Ram top](previews/thunder_ram-top.png) | ![Thunder Ram bottom](previews/thunder_ram-bottom.png) |

## Artwork

| Editor texture | [32 px icon](thunder_ram.png) |
| --- | --- |
| ![Thunder Ram texture](previews/thunder_ram-texture.png) | ![Thunder Ram icon](previews/thunder_ram-icon.png) |

[Geometry](RP/models/entity/thunder_ram.geo.json) · [Animation](RP/animations/thunder_ram.animation.json) · [Emissive texture](RP/textures/entity/thunder_ram.png) · [Behavior](BP/entities/thunder_ram.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
