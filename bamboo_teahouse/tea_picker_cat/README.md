# Tea Picker Cat

A ginger tabby who picks the first leaves of spring under a hat twice as wide as her head. The basket on her back is always half full.

![Tea Picker Cat 3d](previews/tea_picker_cat-3d.png)

[Standalone add-on](tea_picker_cat.mcaddon) · [Blockbench project](tea_picker_cat.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:tea_picker_cat ~ ~ ~`. This creature rig has 34 bones and 97 cubes. The entity has 16 health. It plays `groom` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 18.7 s

![tea_picker_cat full animation reel](previews/tea_picker_cat-all.gif)

idle → walk ×3 → groom → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tea_picker_cat-idle.gif) · 5 s · loop | [Walk](previews/tea_picker_cat-walk.gif) · 0.9 s · loop |
|:---:|:---:|
| ![tea_picker_cat idle](previews/tea_picker_cat-idle.gif) | ![tea_picker_cat walk](previews/tea_picker_cat-walk.gif) |

| [Groom](previews/tea_picker_cat-groom.gif) · 7 s · hold | [Hit](previews/tea_picker_cat-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![tea_picker_cat groom](previews/tea_picker_cat-groom.gif) | ![tea_picker_cat hit](previews/tea_picker_cat-hit.gif) |

[Death](previews/tea_picker_cat-death.gif) · 2.6 s · hold

![tea_picker_cat death](previews/tea_picker_cat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tea Picker Cat front](previews/tea_picker_cat-front.png) | ![Tea Picker Cat back](previews/tea_picker_cat-back.png) | ![Tea Picker Cat left](previews/tea_picker_cat-left.png) |
| Right | Top | Bottom |
| ![Tea Picker Cat right](previews/tea_picker_cat-right.png) | ![Tea Picker Cat top](previews/tea_picker_cat-top.png) | ![Tea Picker Cat bottom](previews/tea_picker_cat-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tea_picker_cat.png) |
| --- | --- |
| ![Tea Picker Cat texture](previews/tea_picker_cat-texture.png) | ![Tea Picker Cat icon](previews/tea_picker_cat-icon.png) |

[Geometry](RP/models/entity/tea_picker_cat.geo.json) · [Animation](RP/animations/tea_picker_cat.animation.json) · [Emissive texture](RP/textures/entity/tea_picker_cat.png) · [Behavior](BP/entities/tea_picker_cat.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
