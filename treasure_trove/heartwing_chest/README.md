# Heartwing Chest

A keepsake chest for letters that were never sent. It folds its wings around them and beats once for every secret it lets go. This is an original Treasure Trove design.

| Shut | Open |
|:---:|:---:|
| ![Heartwing Chest 3d](previews/heartwing_chest-3d.png) | ![Heartwing Chest open](previews/heartwing_chest-reward.png) |

[Standalone add-on](heartwing_chest.mcaddon) · [Blockbench project](heartwing_chest.bbmodel) · [Key project](heartwing_chest_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a sealed love letter, a red rose, a perfume bottle and a gold ring with a heart gem |
| Topper | a puffy heart that hovers on two tiny wings |
| Key | Heartwing Key |
| Rig | 152 boxes, 19 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:heartwing_chest ~ ~ ~
/give @s modelling:heartwing_chest_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![heartwing_chest full animation reel](previews/heartwing_chest-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/heartwing_chest-idle.gif) · 3.2 s · loop | [Unlock](previews/heartwing_chest-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![heartwing_chest idle](previews/heartwing_chest-idle.gif) | ![heartwing_chest unlock](previews/heartwing_chest-unlock.gif) |

| [Open](previews/heartwing_chest-open.gif) · 1.6 s · hold | [Opened](previews/heartwing_chest-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![heartwing_chest open](previews/heartwing_chest-open.gif) | ![heartwing_chest opened](previews/heartwing_chest-opened.gif) |

| [Close](previews/heartwing_chest-close.gif) · 1.2 s · hold | [Hit](previews/heartwing_chest-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![heartwing_chest close](previews/heartwing_chest-close.gif) | ![heartwing_chest hit](previews/heartwing_chest-hit.gif) |

<!-- clips:end -->

## Heartwing Key

A gold heart with a rose core and a pair of small wings.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Heartwing Key icon](previews/heartwing_chest_key-icon.png) | ![Heartwing Key model](previews/heartwing_chest_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Heartwing Key in first person](previews/heartwing_chest_key-hold-first.png) | ![Heartwing Key in third person](previews/heartwing_chest_key-hold-third.png) |

The key opens only the Heartwing Chest, and each opening uses up one key. It stacks to 16. The model has 13 boxes and measures 15 × 16 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Heartwing Key texture](previews/heartwing_chest_key-texture.png) |

[Item](BP/items/heartwing_chest_key.json) · [Icon](RP/textures/items/heartwing_chest_key.png) · [Attachable](RP/attachables/heartwing_chest_key.json) · [Geometry](RP/models/entity/heartwing_chest_key.geo.json) · [Texture](RP/textures/entity/heartwing_chest_key.png) · [Hold pose](RP/animations/items/heartwing_chest_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Heartwing Chest front](previews/heartwing_chest-front.png) | ![Heartwing Chest back](previews/heartwing_chest-back.png) | ![Heartwing Chest left](previews/heartwing_chest-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Heartwing Chest right](previews/heartwing_chest-right.png) | ![Heartwing Chest top](previews/heartwing_chest-top.png) | ![Heartwing Chest bottom](previews/heartwing_chest-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 96 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Heartwing Chest texture](previews/heartwing_chest-texture.png) | ![Heartwing Chest icon](previews/heartwing_chest-icon.png) |

[Geometry](RP/models/entity/heartwing_chest.geo.json) · [Texture](RP/textures/entity/heartwing_chest.png) · [Clips](RP/animations/heartwing_chest.animation.json) · [Controller](RP/animation_controllers/heartwing_chest.json) · [Client entity](RP/entity/heartwing_chest.entity.json) · [Behavior](BP/entities/heartwing_chest.json) · [Source module](../chests/heartwing_chest.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
