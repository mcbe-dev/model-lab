# Cannon Eel

A moray has made its den in a sunken bronze cannon. Its banded head sways from the muzzle, then lunges out with the jaw wide before slipping back inside.

![Cannon Eel 3d](previews/cannon_eel-3d.png)

[Brinebound](../README.md) · [Standalone add-on](cannon_eel.mcaddon) · [Blockbench project](cannon_eel.bbmodel) · [PNG icon](cannon_eel.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:cannon_eel ~ ~ ~
/event entity @e[type=modelling:cannon_eel,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 0.9 blocks across and 1.1 blocks high. The `lunge` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The carriage rolls level on four separate wheels. Each wheel makes two full turns per one-second travel loop, about 2.7 blocks of rolling, while only the moray sways gently in the muzzle. The death clip slides the moray out of the muzzle until its head rests on the seabed with the jaw ajar. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.55 s

![cannon_eel full animation reel](previews/cannon_eel-all.gif)

idle → walk ×3 → lunge → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cannon_eel-idle.gif) · 2.6 s · loop | [Walk](previews/cannon_eel-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![cannon_eel idle](previews/cannon_eel-idle.gif) | ![cannon_eel walk](previews/cannon_eel-walk.gif) |

| [Lunge](previews/cannon_eel-lunge.gif) · 1.6 s · hold | [Hit](previews/cannon_eel-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![cannon_eel lunge](previews/cannon_eel-lunge.gif) | ![cannon_eel hit](previews/cannon_eel-hit.gif) |

[Death](previews/cannon_eel-death.gif) · 2 s · hold

![cannon_eel death](previews/cannon_eel-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Cannon Eel front](previews/cannon_eel-front.png) | ![Cannon Eel back](previews/cannon_eel-back.png) | ![Cannon Eel left](previews/cannon_eel-left.png) |
| Right | Top | Bottom |
| ![Cannon Eel right](previews/cannon_eel-right.png) | ![Cannon Eel top](previews/cannon_eel-top.png) | ![Cannon Eel bottom](previews/cannon_eel-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Cannon Eel texture](previews/cannon_eel-texture.png) | ![Cannon Eel icon](previews/cannon_eel-icon.png) |

The editable project contains 52 cubes. Inspect the [geometry](RP/models/entity/cannon_eel.geo.json), [texture](RP/textures/entity/cannon_eel.png), [clips](RP/animations/cannon_eel.animation.json), [controller](RP/animation_controllers/cannon_eel.json) and [behavior](BP/entities/cannon_eel.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
