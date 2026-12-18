# Lacquer Treasure Box

A red lacquer box from the mountain teahouse. Gold eaves and jade studs frame the lid, the knot tassel sways and jade coins rise with gold ingots. Styled after [Bamboo Teahouse](../../bamboo_teahouse/).

![Lacquer Treasure Box 3d](previews/lacquer_treasure_box-3d.png)

[Treasure Trove](../README.md) · [Standalone add-on](lacquer_treasure_box.mcaddon) · [Blockbench project](lacquer_treasure_box.bbmodel) · [PNG icon](lacquer_treasure_box.png)

## In the world

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:lacquer_treasure_box ~ ~ ~
```

The collision box measures 1 block across and 1 block high. The chest does not move or despawn. Interact with a closed chest to open it. The behavior pack sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `shake`, `open` and the looping `opened` pose, then `close` when the timer clears the property. Interaction is ignored while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 9 s

![lacquer_treasure_box full animation reel](previews/lacquer_treasure_box-all.gif)

idle → shake → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lacquer_treasure_box-idle.gif) · 2.4 s · loop | [Shake](previews/lacquer_treasure_box-shake.gif) · 0.8 s · hold |
|:---:|:---:|
| ![lacquer_treasure_box idle](previews/lacquer_treasure_box-idle.gif) | ![lacquer_treasure_box shake](previews/lacquer_treasure_box-shake.gif) |

| [Open](previews/lacquer_treasure_box-open.gif) · 1.4 s · hold | [Opened](previews/lacquer_treasure_box-opened.gif) · 2 s · loop |
|:---:|:---:|
| ![lacquer_treasure_box open](previews/lacquer_treasure_box-open.gif) | ![lacquer_treasure_box opened](previews/lacquer_treasure_box-opened.gif) |

| [Close](previews/lacquer_treasure_box-close.gif) · 0.9 s · hold | [Hit](previews/lacquer_treasure_box-hit.gif) · 0.45 s · hold |
|:---:|:---:|
| ![lacquer_treasure_box close](previews/lacquer_treasure_box-close.gif) | ![lacquer_treasure_box hit](previews/lacquer_treasure_box-hit.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lacquer Treasure Box front](previews/lacquer_treasure_box-front.png) | ![Lacquer Treasure Box back](previews/lacquer_treasure_box-back.png) | ![Lacquer Treasure Box left](previews/lacquer_treasure_box-left.png) |
| Right | Top | Bottom |
| ![Lacquer Treasure Box right](previews/lacquer_treasure_box-right.png) | ![Lacquer Treasure Box top](previews/lacquer_treasure_box-top.png) | ![Lacquer Treasure Box bottom](previews/lacquer_treasure_box-bottom.png) |

## Surface and silhouette

| Box UV · 128 × 128 | Preview icon · 32 × 32 |
|:---:|:---:|
| ![Lacquer Treasure Box texture](previews/lacquer_treasure_box-texture.png) | ![Lacquer Treasure Box icon](previews/lacquer_treasure_box-icon.png) |

The editable project contains 50 cubes. Inspect the [geometry](RP/models/entity/lacquer_treasure_box.geo.json), [texture](RP/textures/entity/lacquer_treasure_box.png), [clips](RP/animations/lacquer_treasure_box.animation.json), [controller](RP/animation_controllers/lacquer_treasure_box.json) and [behavior](BP/entities/lacquer_treasure_box.json). The separate icon is for the gallery. Spawn eggs use two colors.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
