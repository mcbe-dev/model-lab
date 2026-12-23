# Dawn Rooster

A proud rooster who wakes the kitchen before the first bun goes into the steamer. The small brass gong on its chest hums along with every crow.

![Dawn Rooster 3d](previews/dawn_rooster-3d.png)

[Standalone add-on](dawn_rooster.mcaddon) · [Blockbench project](dawn_rooster.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:dawn_rooster ~ ~ ~`. This creature rig has 39 bones and 103 cubes. The entity has 10 health. It plays `crow` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.6 s

![dawn_rooster full animation reel](previews/dawn_rooster-all.gif)

idle → walk ×3 → crow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/dawn_rooster-idle.gif) · 4 s · loop | [Walk](previews/dawn_rooster-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![dawn_rooster idle](previews/dawn_rooster-idle.gif) | ![dawn_rooster walk](previews/dawn_rooster-walk.gif) |

| [Crow](previews/dawn_rooster-crow.gif) · 3.6 s · hold | [Hit](previews/dawn_rooster-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![dawn_rooster crow](previews/dawn_rooster-crow.gif) | ![dawn_rooster hit](previews/dawn_rooster-hit.gif) |

[Death](previews/dawn_rooster-death.gif) · 2.6 s · hold

![dawn_rooster death](previews/dawn_rooster-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Dawn Rooster front](previews/dawn_rooster-front.png) | ![Dawn Rooster back](previews/dawn_rooster-back.png) | ![Dawn Rooster left](previews/dawn_rooster-left.png) |
| Right | Top | Bottom |
| ![Dawn Rooster right](previews/dawn_rooster-right.png) | ![Dawn Rooster top](previews/dawn_rooster-top.png) | ![Dawn Rooster bottom](previews/dawn_rooster-bottom.png) |

## Artwork

| Editor texture | [32 px icon](dawn_rooster.png) |
| --- | --- |
| ![Dawn Rooster texture](previews/dawn_rooster-texture.png) | ![Dawn Rooster icon](previews/dawn_rooster-icon.png) |

[Geometry](RP/models/entity/dawn_rooster.geo.json) · [Animation](RP/animations/dawn_rooster.animation.json) · [Emissive texture](RP/textures/entity/dawn_rooster.png) · [Behavior](BP/entities/dawn_rooster.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
