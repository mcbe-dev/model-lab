# Lantern Strider

A paper lantern on two bamboo stilts. It walks the courtyard at dusk with a pinwheel turning on its roof, and late guests follow its glow down to the night market.

![Lantern Strider 3d](previews/lantern_strider-3d.png)

[Standalone add-on](lantern_strider.mcaddon) · [Blockbench project](lantern_strider.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:lantern_strider ~ ~ ~`. This creature rig has 18 bones and 101 cubes. The entity has 30 health. It plays `whirl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.9 s

![lantern_strider full animation reel](previews/lantern_strider-all.gif)

idle → walk ×2 → whirl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_strider-idle.gif) · 3 s · loop | [Walk](previews/lantern_strider-walk.gif) · 1.5 s · loop |
|:---:|:---:|
| ![lantern_strider idle](previews/lantern_strider-idle.gif) | ![lantern_strider walk](previews/lantern_strider-walk.gif) |

| [Whirl](previews/lantern_strider-whirl.gif) · 3 s · hold | [Hit](previews/lantern_strider-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lantern_strider whirl](previews/lantern_strider-whirl.gif) | ![lantern_strider hit](previews/lantern_strider-hit.gif) |

[Death](previews/lantern_strider-death.gif) · 2.5 s · hold

![lantern_strider death](previews/lantern_strider-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Strider front](previews/lantern_strider-front.png) | ![Lantern Strider back](previews/lantern_strider-back.png) | ![Lantern Strider left](previews/lantern_strider-left.png) |
| Right | Top | Bottom |
| ![Lantern Strider right](previews/lantern_strider-right.png) | ![Lantern Strider top](previews/lantern_strider-top.png) | ![Lantern Strider bottom](previews/lantern_strider-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_strider.png) |
| --- | --- |
| ![Lantern Strider texture](previews/lantern_strider-texture.png) | ![Lantern Strider icon](previews/lantern_strider-icon.png) |

[Geometry](RP/models/entity/lantern_strider.geo.json) · [Animation](RP/animations/lantern_strider.animation.json) · [Emissive texture](RP/textures/entity/lantern_strider.png) · [Behavior](BP/entities/lantern_strider.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
