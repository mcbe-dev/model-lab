# Abyssal Keymaster

Eight arms guard the floodgate. The port arm hoists an anchor while the starboard arm turns the gate key.

![Abyssal Keymaster 3d](previews/abyssal_keymaster-3d.png)

[Brinebound](../README.md) · [Standalone add-on](abyssal_keymaster.mcaddon) · [Blockbench project](abyssal_keymaster.bbmodel) · [PNG icon](abyssal_keymaster.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:abyssal_keymaster ~ ~ ~
/event entity @e[type=modelling:abyssal_keymaster,c=1] modelling:death
```

Give this passive rig room on the seabed. The collision box measures 2.1 blocks across and 2.3 blocks high. The `unlock` animation plays during a recurring idle window. Move the entity to see the travel cycle or deal damage for the hit reaction. The death clip shudders through the mantle, lets the gate key slip to the floor, drops and topples the anchor and slumps the helmet onto the mantle while the arms go slack one after another. A natural kill plays the full clip: the fatal blow is intercepted, the rig stops moving and ignores further damage, holds the final pose briefly and then despawns without the vanilla sideways flop. The `modelling:death` event starts the same sequence on demand.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![abyssal_keymaster full animation reel](previews/abyssal_keymaster-all.gif)

idle → walk ×3 → unlock → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/abyssal_keymaster-idle.gif) · 3.6 s · loop | [Walk](previews/abyssal_keymaster-walk.gif) · 0.9 s · loop |
|:---:|:---:|
| ![abyssal_keymaster idle](previews/abyssal_keymaster-idle.gif) | ![abyssal_keymaster walk](previews/abyssal_keymaster-walk.gif) |

| [Unlock](previews/abyssal_keymaster-unlock.gif) · 2.4 s · hold | [Hit](previews/abyssal_keymaster-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![abyssal_keymaster unlock](previews/abyssal_keymaster-unlock.gif) | ![abyssal_keymaster hit](previews/abyssal_keymaster-hit.gif) |

[Death](previews/abyssal_keymaster-death.gif) · 2.6 s · hold

![abyssal_keymaster death](previews/abyssal_keymaster-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Abyssal Keymaster front](previews/abyssal_keymaster-front.png) | ![Abyssal Keymaster back](previews/abyssal_keymaster-back.png) | ![Abyssal Keymaster left](previews/abyssal_keymaster-left.png) |
| Right | Top | Bottom |
| ![Abyssal Keymaster right](previews/abyssal_keymaster-right.png) | ![Abyssal Keymaster top](previews/abyssal_keymaster-top.png) | ![Abyssal Keymaster bottom](previews/abyssal_keymaster-bottom.png) |

## Surface and silhouette

| Box UV · 112 × 576 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Abyssal Keymaster texture](previews/abyssal_keymaster-texture.png) | ![Abyssal Keymaster icon](previews/abyssal_keymaster-icon.png) |

The editable project contains 168 cubes. Inspect the [geometry](RP/models/entity/abyssal_keymaster.geo.json), [texture](RP/textures/entity/abyssal_keymaster.png), [clips](RP/animations/abyssal_keymaster.animation.json), [controller](RP/animation_controllers/abyssal_keymaster.json) and [behavior](BP/entities/abyssal_keymaster.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. The yellow lenses use emissive alpha. They do not illuminate nearby blocks. Minecraft import, controller timing, navigation and material response still need a live world test.
