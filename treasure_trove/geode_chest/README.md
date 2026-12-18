# Geode Chest

A slate chest that cannot hold its crystals. Amethyst spears already split the lid, and the whole geode erupts when the gold lock turns. An original Treasure Trove design.

![Geode Chest 3d](previews/geode_chest-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](geode_chest.mcaddon) · [Blockbench project](geode_chest.bbmodel) · [PNG icon](geode_chest.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:geode_chest ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![geode_chest full animation reel](previews/geode_chest-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/geode_chest-idle.gif) · 2.4 s · loop | [Shake](previews/geode_chest-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![geode_chest idle](previews/geode_chest-idle.gif) | ![geode_chest shake](previews/geode_chest-shake.gif) |

| [Open](previews/geode_chest-open.gif) · 1.4 s · hold | [Opened](previews/geode_chest-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![geode_chest open](previews/geode_chest-open.gif) | ![geode_chest opened](previews/geode_chest-opened.gif) |

| [Close](previews/geode_chest-close.gif) · 0.9 s · hold | [Hit](previews/geode_chest-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![geode_chest close](previews/geode_chest-close.gif) | ![geode_chest hit](previews/geode_chest-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Geode Chest front](previews/geode_chest-front.png) | ![Geode Chest back](previews/geode_chest-back.png) | ![Geode Chest left](previews/geode_chest-left.png) |
| Right | Top | Bottom |
| ![Geode Chest right](previews/geode_chest-right.png) | ![Geode Chest top](previews/geode_chest-top.png) | ![Geode Chest bottom](previews/geode_chest-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Geode Chest texture](previews/geode_chest-texture.png) | ![Geode Chest icon](previews/geode_chest-icon.png) |

The editable project contains 54 cubes. Inspect the [geometry](RP/models/entity/geode_chest.geo.json), [texture](RP/textures/entity/geode_chest.png), [clips](RP/animations/geode_chest.animation.json), [controller](RP/animation_controllers/geode_chest.json) and [behavior](BP/entities/geode_chest.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
