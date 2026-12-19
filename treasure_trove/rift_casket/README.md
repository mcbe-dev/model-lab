# Rift Casket

An obsidian casket that fell with the star. The lid watches through a violet eye, curved horns hold the seal and singing crystals burst out when it wakes. Styled after [Void Hollow](../../void_hollow/).

![Rift Casket 3d](previews/rift_casket-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](rift_casket.mcaddon) · [Blockbench project](rift_casket.bbmodel) · [PNG icon](rift_casket.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:rift_casket ~ ~ ~
/give @s modelling:rift_casket_key
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Hold the matching key and interact with a closed chest. The interaction uses up one key, sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `unlock`, where the key slides into the lock, turns a quarter and clicks. It then plays `open` and the looping `opened` pose with the key still in the lock, and `close` when the timer clears the property. Other items and a second key do nothing while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9.7 s

![rift_casket full animation reel](previews/rift_casket-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rift_casket-idle.gif) · 2.4 s · loop | [Unlock](previews/rift_casket-unlock.gif) · 1.5 s · hold |
|:---:|:---:|
| ![rift_casket idle](previews/rift_casket-idle.gif) | ![rift_casket unlock](previews/rift_casket-unlock.gif) |

| [Open](previews/rift_casket-open.gif) · 1.4 s · hold | [Opened](previews/rift_casket-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![rift_casket open](previews/rift_casket-open.gif) | ![rift_casket opened](previews/rift_casket-opened.gif) |

| [Close](previews/rift_casket-close.gif) · 0.9 s · hold | [Hit](previews/rift_casket-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![rift_casket close](previews/rift_casket-close.gif) | ![rift_casket hit](previews/rift_casket-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Casket front](previews/rift_casket-front.png) | ![Rift Casket back](previews/rift_casket-back.png) | ![Rift Casket left](previews/rift_casket-left.png) |
| Right | Top | Bottom |
| ![Rift Casket right](previews/rift_casket-right.png) | ![Rift Casket top](previews/rift_casket-top.png) | ![Rift Casket bottom](previews/rift_casket-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 64 | Preview icon · 32 × 32 | Rift Key · 16 × 16 |
|:---:|:---:|:---:|
| ![Rift Casket texture](previews/rift_casket-texture.png) | ![Rift Casket icon](previews/rift_casket-icon.png) | ![Rift Casket key](previews/rift_casket-key.png) |

The editable project contains 74 cubes. The key item uses the [sprite](RP/textures/items/rift_casket_key.png) and [definition](BP/items/rift_casket_key.json). Its 3D copy is the hidden `key` bone in the chest. Inspect the [geometry](RP/models/entity/rift_casket.geo.json), [texture](RP/textures/entity/rift_casket.png), [clips](RP/animations/rift_casket.animation.json), [controller](RP/animation_controllers/rift_casket.json) and [behavior](BP/entities/rift_casket.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
