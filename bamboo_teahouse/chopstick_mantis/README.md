# Chopstick Mantis

A mantis that took up chopsticks and never put them down. It will hand a dumpling to anyone who waits patiently, and to no one who reaches for it.

![Chopstick Mantis 3d](previews/chopstick_mantis-3d.png)

[Standalone add-on](chopstick_mantis.mcaddon) · [Blockbench project](chopstick_mantis.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:chopstick_mantis ~ ~ ~`. This creature rig has 37 bones and 75 cubes. The entity has 10 health. It plays `offer` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15 s

![chopstick_mantis full animation reel](previews/chopstick_mantis-all.gif)

idle → walk ×2 → offer → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/chopstick_mantis-idle.gif) · 4.8 s · loop | [Walk](previews/chopstick_mantis-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![chopstick_mantis idle](previews/chopstick_mantis-idle.gif) | ![chopstick_mantis walk](previews/chopstick_mantis-walk.gif) |

| [Offer](previews/chopstick_mantis-offer.gif) · 3.6 s · hold | [Hit](previews/chopstick_mantis-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![chopstick_mantis offer](previews/chopstick_mantis-offer.gif) | ![chopstick_mantis hit](previews/chopstick_mantis-hit.gif) |

[Death](previews/chopstick_mantis-death.gif) · 2.4 s · hold

![chopstick_mantis death](previews/chopstick_mantis-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Chopstick Mantis front](previews/chopstick_mantis-front.png) | ![Chopstick Mantis back](previews/chopstick_mantis-back.png) | ![Chopstick Mantis left](previews/chopstick_mantis-left.png) |
| Right | Top | Bottom |
| ![Chopstick Mantis right](previews/chopstick_mantis-right.png) | ![Chopstick Mantis top](previews/chopstick_mantis-top.png) | ![Chopstick Mantis bottom](previews/chopstick_mantis-bottom.png) |

## Artwork

| Editor texture | [32 px icon](chopstick_mantis.png) |
| --- | --- |
| ![Chopstick Mantis texture](previews/chopstick_mantis-texture.png) | ![Chopstick Mantis icon](previews/chopstick_mantis-icon.png) |

[Geometry](RP/models/entity/chopstick_mantis.geo.json) · [Animation](RP/animations/chopstick_mantis.animation.json) · [Emissive texture](RP/textures/entity/chopstick_mantis.png) · [Behavior](BP/entities/chopstick_mantis.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
