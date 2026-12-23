# Bao Chick

This chick hatched inside a warm steamer and still thinks it is a bun. The apron was a gift from the chef.

![Bao Chick 3d](previews/bao_chick-3d.png)

[Standalone add-on](bao_chick.mcaddon) · [Blockbench project](bao_chick.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:bao_chick ~ ~ ~`. This juvenile rig has 21 bones and 44 cubes. The entity has 10 health. It plays `flutter` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.9 s

![bao_chick full animation reel](previews/bao_chick-all.gif)

idle → walk ×4 → flutter → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bao_chick-idle.gif) · 3.6 s · loop | [Walk](previews/bao_chick-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![bao_chick idle](previews/bao_chick-idle.gif) | ![bao_chick walk](previews/bao_chick-walk.gif) |

| [Flutter](previews/bao_chick-flutter.gif) · 2.2 s · hold | [Hit](previews/bao_chick-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bao_chick flutter](previews/bao_chick-flutter.gif) | ![bao_chick hit](previews/bao_chick-hit.gif) |

[Death](previews/bao_chick-death.gif) · 2.4 s · hold

![bao_chick death](previews/bao_chick-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Bao Chick front](previews/bao_chick-front.png) | ![Bao Chick back](previews/bao_chick-back.png) | ![Bao Chick left](previews/bao_chick-left.png) |
| Right | Top | Bottom |
| ![Bao Chick right](previews/bao_chick-right.png) | ![Bao Chick top](previews/bao_chick-top.png) | ![Bao Chick bottom](previews/bao_chick-bottom.png) |

## Artwork

| Editor texture | [32 px icon](bao_chick.png) |
| --- | --- |
| ![Bao Chick texture](previews/bao_chick-texture.png) | ![Bao Chick icon](previews/bao_chick-icon.png) |

[Geometry](RP/models/entity/bao_chick.geo.json) · [Animation](RP/animations/bao_chick.animation.json) · [Emissive texture](RP/textures/entity/bao_chick.png) · [Behavior](BP/entities/bao_chick.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
