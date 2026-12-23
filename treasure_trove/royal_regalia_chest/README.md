# Royal Regalia Chest

The crown jewels travel in this casket. The crown never sleeps inside: it floats above the lid and keeps watch. This is an original Treasure Trove design.

| Shut | Open |
|:---:|:---:|
| ![Royal Regalia Chest 3d](previews/royal_regalia_chest-3d.png) | ![Royal Regalia Chest open](previews/royal_regalia_chest-reward.png) |

[Standalone add-on](royal_regalia_chest.mcaddon) · [Blockbench project](royal_regalia_chest.bbmodel) · [Key project](royal_regalia_chest_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a scepter, a globus cruciger, a signet ring, a sealed charter and coins |
| Topper | a jeweled crown with pearl points, a velvet cap and two arches |
| Key | Royal Key |
| Rig | 139 boxes, 14 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:royal_regalia_chest ~ ~ ~
/give @s modelling:royal_regalia_chest_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![royal_regalia_chest full animation reel](previews/royal_regalia_chest-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/royal_regalia_chest-idle.gif) · 3.2 s · loop | [Unlock](previews/royal_regalia_chest-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![royal_regalia_chest idle](previews/royal_regalia_chest-idle.gif) | ![royal_regalia_chest unlock](previews/royal_regalia_chest-unlock.gif) |

| [Open](previews/royal_regalia_chest-open.gif) · 1.6 s · hold | [Opened](previews/royal_regalia_chest-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![royal_regalia_chest open](previews/royal_regalia_chest-open.gif) | ![royal_regalia_chest opened](previews/royal_regalia_chest-opened.gif) |

| [Close](previews/royal_regalia_chest-close.gif) · 1.2 s · hold | [Hit](previews/royal_regalia_chest-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![royal_regalia_chest close](previews/royal_regalia_chest-close.gif) | ![royal_regalia_chest hit](previews/royal_regalia_chest-hit.gif) |

<!-- clips:end -->

## Royal Key

A small gold crown with a ruby. Only one was ever struck.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Royal Key icon](previews/royal_regalia_chest_key-icon.png) | ![Royal Key model](previews/royal_regalia_chest_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Royal Key in first person](previews/royal_regalia_chest_key-hold-first.png) | ![Royal Key in third person](previews/royal_regalia_chest_key-hold-third.png) |

The key opens only the Royal Regalia Chest, and each opening uses up one key. It stacks to 16. The model has 13 boxes and measures 8 × 14 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Royal Key texture](previews/royal_regalia_chest_key-texture.png) |

[Item](BP/items/royal_regalia_chest_key.json) · [Icon](RP/textures/items/royal_regalia_chest_key.png) · [Attachable](RP/attachables/royal_regalia_chest_key.json) · [Geometry](RP/models/entity/royal_regalia_chest_key.geo.json) · [Texture](RP/textures/entity/royal_regalia_chest_key.png) · [Hold pose](RP/animations/items/royal_regalia_chest_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Royal Regalia Chest front](previews/royal_regalia_chest-front.png) | ![Royal Regalia Chest back](previews/royal_regalia_chest-back.png) | ![Royal Regalia Chest left](previews/royal_regalia_chest-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Royal Regalia Chest right](previews/royal_regalia_chest-right.png) | ![Royal Regalia Chest top](previews/royal_regalia_chest-top.png) | ![Royal Regalia Chest bottom](previews/royal_regalia_chest-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 80 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Royal Regalia Chest texture](previews/royal_regalia_chest-texture.png) | ![Royal Regalia Chest icon](previews/royal_regalia_chest-icon.png) |

[Geometry](RP/models/entity/royal_regalia_chest.geo.json) · [Texture](RP/textures/entity/royal_regalia_chest.png) · [Clips](RP/animations/royal_regalia_chest.animation.json) · [Controller](RP/animation_controllers/royal_regalia_chest.json) · [Client entity](RP/entity/royal_regalia_chest.entity.json) · [Behavior](BP/entities/royal_regalia_chest.json) · [Source module](../chests/royal_regalia_chest.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
