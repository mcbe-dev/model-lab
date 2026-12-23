# Temple Chow

A chow from the temple kitchens with a cobalt tongue, as if it once drank the glaze. It walks the terrace on stiff legs and growls at nothing.

![Temple Chow 3d](previews/temple_chow-3d.png)

[Standalone add-on](temple_chow.mcaddon) · [Blockbench project](temple_chow.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:temple_chow ~ ~ ~`. This creature rig has 26 bones and 68 cubes. The entity has 30 health. It plays `growl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![temple_chow full animation reel](previews/temple_chow-all.gif)

idle → walk ×2 → growl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/temple_chow-idle.gif) · 4 s · loop | [Walk](previews/temple_chow-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![temple_chow idle](previews/temple_chow-idle.gif) | ![temple_chow walk](previews/temple_chow-walk.gif) |

| [Growl](previews/temple_chow-growl.gif) · 2.4 s · hold | [Hit](previews/temple_chow-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![temple_chow growl](previews/temple_chow-growl.gif) | ![temple_chow hit](previews/temple_chow-hit.gif) |

[Death](previews/temple_chow-death.gif) · 2.2 s · hold

![temple_chow death](previews/temple_chow-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Temple Chow front](previews/temple_chow-front.png) | ![Temple Chow back](previews/temple_chow-back.png) | ![Temple Chow left](previews/temple_chow-left.png) |
| Right | Top | Bottom |
| ![Temple Chow right](previews/temple_chow-right.png) | ![Temple Chow top](previews/temple_chow-top.png) | ![Temple Chow bottom](previews/temple_chow-bottom.png) |

## Artwork

| Editor texture | [32 px icon](temple_chow.png) |
| --- | --- |
| ![Temple Chow texture](previews/temple_chow-texture.png) | ![Temple Chow icon](previews/temple_chow-icon.png) |

[Geometry](RP/models/entity/temple_chow.geo.json) · [Animation](RP/animations/temple_chow.animation.json) · [Emissive texture](RP/textures/entity/temple_chow.png) · [Behavior](BP/entities/temple_chow.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
