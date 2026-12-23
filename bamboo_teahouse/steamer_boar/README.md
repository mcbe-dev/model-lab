# Steamer Boar

A boar hauls breakfast up the mountain before dawn. The top basket rattles when the buns are ready.

![Steamer Boar 3d](previews/steamer_boar-3d.png)

[Standalone add-on](steamer_boar.mcaddon) · [Blockbench project](steamer_boar.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:steamer_boar ~ ~ ~`. This creature rig has 36 bones and 149 cubes. The entity has 90 health. It plays `steam` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:steamer_boar,c=1] modelling:charge
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 16.05 s

![steamer_boar full animation reel](previews/steamer_boar-all.gif)

idle → walk ×2 → charge → steam → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/steamer_boar-idle.gif) · 3.6 s · loop | [Walk](previews/steamer_boar-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![steamer_boar idle](previews/steamer_boar-idle.gif) | ![steamer_boar walk](previews/steamer_boar-walk.gif) |

| [Charge](previews/steamer_boar-charge.gif) · 2.4 s · hold | [Steam](previews/steamer_boar-steam.gif) · 3.2 s · hold |
|:---:|:---:|
| ![steamer_boar charge](previews/steamer_boar-charge.gif) | ![steamer_boar steam](previews/steamer_boar-steam.gif) |

| [Hit](previews/steamer_boar-hit.gif) · 0.4 s · hold | [Death](previews/steamer_boar-death.gif) · 3 s · hold |
|:---:|:---:|
| ![steamer_boar hit](previews/steamer_boar-hit.gif) | ![steamer_boar death](previews/steamer_boar-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Steamer Boar front](previews/steamer_boar-front.png) | ![Steamer Boar back](previews/steamer_boar-back.png) | ![Steamer Boar left](previews/steamer_boar-left.png) |
| Right | Top | Bottom |
| ![Steamer Boar right](previews/steamer_boar-right.png) | ![Steamer Boar top](previews/steamer_boar-top.png) | ![Steamer Boar bottom](previews/steamer_boar-bottom.png) |

## Artwork

| Editor texture | [32 px icon](steamer_boar.png) |
| --- | --- |
| ![Steamer Boar texture](previews/steamer_boar-texture.png) | ![Steamer Boar icon](previews/steamer_boar-icon.png) |

[Geometry](RP/models/entity/steamer_boar.geo.json) · [Animation](RP/animations/steamer_boar.animation.json) · [Emissive texture](RP/textures/entity/steamer_boar.png) · [Behavior](BP/entities/steamer_boar.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
