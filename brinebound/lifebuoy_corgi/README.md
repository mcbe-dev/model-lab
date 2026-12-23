# Lifebuoy Corgi

A short-legged corgi patrols the pier with a life ring round its waist. When a friend comes ashore it bows and wiggles its fluffy rump until the ring swings like a hula hoop.

![Lifebuoy Corgi 3d](previews/lifebuoy_corgi-3d.png)

[Brinebound](../README.md) · [Standalone add-on](lifebuoy_corgi.mcaddon) · [Blockbench project](lifebuoy_corgi.bbmodel) · [PNG icon](lifebuoy_corgi.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:lifebuoy_corgi ~ ~ ~
/event entity @e[type=modelling:lifebuoy_corgi,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 1 blocks across and 1.5 blocks high. The `wiggle` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip sits the corgi down, tips it over onto its side with the short legs sticking out and lets the life ring settle on the planks around it. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.15 s

![lifebuoy_corgi full animation reel](previews/lifebuoy_corgi-all.gif)

idle → walk ×5 → wiggle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lifebuoy_corgi-idle.gif) · 4 s · loop | [Walk](previews/lifebuoy_corgi-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![lifebuoy_corgi idle](previews/lifebuoy_corgi-idle.gif) | ![lifebuoy_corgi walk](previews/lifebuoy_corgi-walk.gif) |

| [Wiggle](previews/lifebuoy_corgi-wiggle.gif) · 2.2 s · hold | [Hit](previews/lifebuoy_corgi-hit.gif) · 0.35 s · hold |
|:---:|:---:|
| ![lifebuoy_corgi wiggle](previews/lifebuoy_corgi-wiggle.gif) | ![lifebuoy_corgi hit](previews/lifebuoy_corgi-hit.gif) |

[Death](previews/lifebuoy_corgi-death.gif) · 2.2 s · hold

![lifebuoy_corgi death](previews/lifebuoy_corgi-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lifebuoy Corgi front](previews/lifebuoy_corgi-front.png) | ![Lifebuoy Corgi back](previews/lifebuoy_corgi-back.png) | ![Lifebuoy Corgi left](previews/lifebuoy_corgi-left.png) |
| Right | Top | Bottom |
| ![Lifebuoy Corgi right](previews/lifebuoy_corgi-right.png) | ![Lifebuoy Corgi top](previews/lifebuoy_corgi-top.png) | ![Lifebuoy Corgi bottom](previews/lifebuoy_corgi-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 108 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Lifebuoy Corgi texture](previews/lifebuoy_corgi-texture.png) | ![Lifebuoy Corgi icon](previews/lifebuoy_corgi-icon.png) |

The editable project contains 76 cubes. Inspect the [geometry](RP/models/entity/lifebuoy_corgi.geo.json), [texture](RP/textures/entity/lifebuoy_corgi.png), [clips](RP/animations/lifebuoy_corgi.animation.json), [controller](RP/animation_controllers/lifebuoy_corgi.json) and [behavior](BP/entities/lifebuoy_corgi.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
