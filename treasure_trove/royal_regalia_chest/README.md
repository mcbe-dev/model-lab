# Royal Regalia Chest

A crimson velvet chest with steel straps and gold corners. The crown above it spins and lifts while rubies and gold coins rise from the quilted lining. An original Treasure Trove design.

![Royal Regalia Chest 3d](previews/royal_regalia_chest-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](royal_regalia_chest.mcaddon) · [Blockbench project](royal_regalia_chest.bbmodel) · [PNG icon](royal_regalia_chest.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:royal_regalia_chest ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![royal_regalia_chest full animation reel](previews/royal_regalia_chest-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/royal_regalia_chest-idle.gif) · 2.4 s · loop | [Shake](previews/royal_regalia_chest-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![royal_regalia_chest idle](previews/royal_regalia_chest-idle.gif) | ![royal_regalia_chest shake](previews/royal_regalia_chest-shake.gif) |

| [Open](previews/royal_regalia_chest-open.gif) · 1.4 s · hold | [Opened](previews/royal_regalia_chest-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![royal_regalia_chest open](previews/royal_regalia_chest-open.gif) | ![royal_regalia_chest opened](previews/royal_regalia_chest-opened.gif) |

| [Close](previews/royal_regalia_chest-close.gif) · 0.9 s · hold | [Hit](previews/royal_regalia_chest-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![royal_regalia_chest close](previews/royal_regalia_chest-close.gif) | ![royal_regalia_chest hit](previews/royal_regalia_chest-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Royal Regalia Chest front](previews/royal_regalia_chest-front.png) | ![Royal Regalia Chest back](previews/royal_regalia_chest-back.png) | ![Royal Regalia Chest left](previews/royal_regalia_chest-left.png) |
| Right | Top | Bottom |
| ![Royal Regalia Chest right](previews/royal_regalia_chest-right.png) | ![Royal Regalia Chest top](previews/royal_regalia_chest-top.png) | ![Royal Regalia Chest bottom](previews/royal_regalia_chest-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Royal Regalia Chest texture](previews/royal_regalia_chest-texture.png) | ![Royal Regalia Chest icon](previews/royal_regalia_chest-icon.png) |

The editable project contains 57 cubes. Inspect the [geometry](RP/models/entity/royal_regalia_chest.geo.json), [texture](RP/textures/entity/royal_regalia_chest.png), [clips](RP/animations/royal_regalia_chest.animation.json), [controller](RP/animation_controllers/royal_regalia_chest.json) and [behavior](BP/entities/royal_regalia_chest.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
