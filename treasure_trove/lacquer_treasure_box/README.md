# Lacquer Treasure Box

The teahouse keeps its New Year gifts in a cabinet built like its own gate. When the lamp in the moon gate burns, the box is full. Its colors and motifs come from [Bamboo Teahouse](../../bamboo_teahouse/).

| Shut | Open |
|:---:|:---:|
| ![Lacquer Treasure Box 3d](previews/lacquer_treasure_box-3d.png) | ![Lacquer Treasure Box open](previews/lacquer_treasure_box-reward.png) |

[Standalone add-on](lacquer_treasure_box.mcaddon) · [Blockbench project](lacquer_treasure_box.bbmodel) · [Key project](lacquer_treasure_box_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a gold sycee, a jade bi disc, a teapot, a red envelope and square-holed coins |
| Topper | a good-luck knot with a jade bead and a red tassel |
| Key | Lacquer Key |
| Rig | 164 boxes, 17 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:lacquer_treasure_box ~ ~ ~
/give @s modelling:lacquer_treasure_box_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![lacquer_treasure_box full animation reel](previews/lacquer_treasure_box-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lacquer_treasure_box-idle.gif) · 3.2 s · loop | [Unlock](previews/lacquer_treasure_box-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lacquer_treasure_box idle](previews/lacquer_treasure_box-idle.gif) | ![lacquer_treasure_box unlock](previews/lacquer_treasure_box-unlock.gif) |

| [Open](previews/lacquer_treasure_box-open.gif) · 1.6 s · hold | [Opened](previews/lacquer_treasure_box-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![lacquer_treasure_box open](previews/lacquer_treasure_box-open.gif) | ![lacquer_treasure_box opened](previews/lacquer_treasure_box-opened.gif) |

| [Close](previews/lacquer_treasure_box-close.gif) · 1.2 s · hold | [Hit](previews/lacquer_treasure_box-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lacquer_treasure_box close](previews/lacquer_treasure_box-close.gif) | ![lacquer_treasure_box hit](previews/lacquer_treasure_box-hit.gif) |

<!-- clips:end -->

## Lacquer Key

A brass bar key with a coin for a bow. The tassel is for luck.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Lacquer Key icon](previews/lacquer_treasure_box_key-icon.png) | ![Lacquer Key model](previews/lacquer_treasure_box_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Lacquer Key in first person](previews/lacquer_treasure_box_key-hold-first.png) | ![Lacquer Key in third person](previews/lacquer_treasure_box_key-hold-third.png) |

The key opens only the Lacquer Treasure Box, and each opening uses up one key. It stacks to 16. The model has 11 boxes and measures 7 × 19 × 2 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Lacquer Key texture](previews/lacquer_treasure_box_key-texture.png) |

[Item](BP/items/lacquer_treasure_box_key.json) · [Icon](RP/textures/items/lacquer_treasure_box_key.png) · [Attachable](RP/attachables/lacquer_treasure_box_key.json) · [Geometry](RP/models/entity/lacquer_treasure_box_key.geo.json) · [Texture](RP/textures/entity/lacquer_treasure_box_key.png) · [Hold pose](RP/animations/items/lacquer_treasure_box_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lacquer Treasure Box front](previews/lacquer_treasure_box-front.png) | ![Lacquer Treasure Box back](previews/lacquer_treasure_box-back.png) | ![Lacquer Treasure Box left](previews/lacquer_treasure_box-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Lacquer Treasure Box right](previews/lacquer_treasure_box-right.png) | ![Lacquer Treasure Box top](previews/lacquer_treasure_box-top.png) | ![Lacquer Treasure Box bottom](previews/lacquer_treasure_box-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 80 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Lacquer Treasure Box texture](previews/lacquer_treasure_box-texture.png) | ![Lacquer Treasure Box icon](previews/lacquer_treasure_box-icon.png) |

[Geometry](RP/models/entity/lacquer_treasure_box.geo.json) · [Texture](RP/textures/entity/lacquer_treasure_box.png) · [Clips](RP/animations/lacquer_treasure_box.animation.json) · [Controller](RP/animation_controllers/lacquer_treasure_box.json) · [Client entity](RP/entity/lacquer_treasure_box.entity.json) · [Behavior](BP/entities/lacquer_treasure_box.json) · [Source module](../chests/lacquer_treasure_box.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
