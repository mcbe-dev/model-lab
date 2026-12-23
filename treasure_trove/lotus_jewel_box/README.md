# Lotus Jewel Box

A court painter kept one full moon in this box. The lotus above it opens only for the hand that holds its petal. Its colors and motifs come from [Moonglaze Court](../../moonglaze_court/).

| Shut | Open |
|:---:|:---:|
| ![Lotus Jewel Box 3d](previews/lotus_jewel_box-3d.png) | ![Lotus Jewel Box open](previews/lotus_jewel_box-reward.png) |

[Standalone add-on](lotus_jewel_box.mcaddon) · [Blockbench project](lotus_jewel_box.bbmodel) · [Key project](lotus_jewel_box_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a jade bangle, a blue-and-white vase, a folding fan, a moon pearl on a gilt saucer and a cash coin |
| Topper | a two-tier lotus on a green pad, with a glowing seed pod |
| Key | Lotus Key |
| Rig | 139 boxes, 27 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:lotus_jewel_box ~ ~ ~
/give @s modelling:lotus_jewel_box_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![lotus_jewel_box full animation reel](previews/lotus_jewel_box-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_jewel_box-idle.gif) · 3.2 s · loop | [Unlock](previews/lotus_jewel_box-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lotus_jewel_box idle](previews/lotus_jewel_box-idle.gif) | ![lotus_jewel_box unlock](previews/lotus_jewel_box-unlock.gif) |

| [Open](previews/lotus_jewel_box-open.gif) · 1.6 s · hold | [Opened](previews/lotus_jewel_box-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![lotus_jewel_box open](previews/lotus_jewel_box-open.gif) | ![lotus_jewel_box opened](previews/lotus_jewel_box-opened.gif) |

| [Close](previews/lotus_jewel_box-close.gif) · 1.2 s · hold | [Hit](previews/lotus_jewel_box-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lotus_jewel_box close](previews/lotus_jewel_box-close.gif) | ![lotus_jewel_box hit](previews/lotus_jewel_box-hit.gif) |

<!-- clips:end -->

## Lotus Key

Five gilded petals around a drop of moonlight.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Lotus Key icon](previews/lotus_jewel_box_key-icon.png) | ![Lotus Key model](previews/lotus_jewel_box_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Lotus Key in first person](previews/lotus_jewel_box_key-hold-first.png) | ![Lotus Key in third person](previews/lotus_jewel_box_key-hold-third.png) |

The key opens only the Lotus Jewel Box, and each opening uses up one key. It stacks to 16. The model has 16 boxes and measures 9 × 14 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Lotus Key texture](previews/lotus_jewel_box_key-texture.png) |

[Item](BP/items/lotus_jewel_box_key.json) · [Icon](RP/textures/items/lotus_jewel_box_key.png) · [Attachable](RP/attachables/lotus_jewel_box_key.json) · [Geometry](RP/models/entity/lotus_jewel_box_key.geo.json) · [Texture](RP/textures/entity/lotus_jewel_box_key.png) · [Hold pose](RP/animations/items/lotus_jewel_box_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lotus Jewel Box front](previews/lotus_jewel_box-front.png) | ![Lotus Jewel Box back](previews/lotus_jewel_box-back.png) | ![Lotus Jewel Box left](previews/lotus_jewel_box-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Lotus Jewel Box right](previews/lotus_jewel_box-right.png) | ![Lotus Jewel Box top](previews/lotus_jewel_box-top.png) | ![Lotus Jewel Box bottom](previews/lotus_jewel_box-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 80 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Lotus Jewel Box texture](previews/lotus_jewel_box-texture.png) | ![Lotus Jewel Box icon](previews/lotus_jewel_box-icon.png) |

[Geometry](RP/models/entity/lotus_jewel_box.geo.json) · [Texture](RP/textures/entity/lotus_jewel_box.png) · [Clips](RP/animations/lotus_jewel_box.animation.json) · [Controller](RP/animation_controllers/lotus_jewel_box.json) · [Client entity](RP/entity/lotus_jewel_box.entity.json) · [Behavior](BP/entities/lotus_jewel_box.json) · [Source module](../chests/lotus_jewel_box.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
