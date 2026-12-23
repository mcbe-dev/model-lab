# Emerald Jackpot

The house always wins, so the house locked its winnings inside the machine. One key, one pull, three emeralds. This is an original Treasure Trove design.

| Shut | Open |
|:---:|:---:|
| ![Emerald Jackpot 3d](previews/emerald_jackpot-3d.png) | ![Emerald Jackpot open](previews/emerald_jackpot-reward.png) |

[Standalone add-on](emerald_jackpot.mcaddon) · [Blockbench project](emerald_jackpot.bbmodel) · [Key project](emerald_jackpot_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a cut emerald, a stack of gold coins, a pair of dice and a lucky red seven |
| Topper | an eight-pointed gold star around an emerald |
| Key | Emerald Key |
| Rig | 135 boxes, 26 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:emerald_jackpot ~ ~ ~
/give @s modelling:emerald_jackpot_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![emerald_jackpot full animation reel](previews/emerald_jackpot-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/emerald_jackpot-idle.gif) · 3.2 s · loop | [Unlock](previews/emerald_jackpot-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![emerald_jackpot idle](previews/emerald_jackpot-idle.gif) | ![emerald_jackpot unlock](previews/emerald_jackpot-unlock.gif) |

| [Open](previews/emerald_jackpot-open.gif) · 1.6 s · hold | [Opened](previews/emerald_jackpot-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![emerald_jackpot open](previews/emerald_jackpot-open.gif) | ![emerald_jackpot opened](previews/emerald_jackpot-opened.gif) |

| [Close](previews/emerald_jackpot-close.gif) · 1.2 s · hold | [Hit](previews/emerald_jackpot-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![emerald_jackpot close](previews/emerald_jackpot-close.gif) | ![emerald_jackpot hit](previews/emerald_jackpot-hit.gif) |

<!-- clips:end -->

## Emerald Key

A gold clover that closes around a cut emerald.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Emerald Key icon](previews/emerald_jackpot_key-icon.png) | ![Emerald Key model](previews/emerald_jackpot_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Emerald Key in first person](previews/emerald_jackpot_key-hold-first.png) | ![Emerald Key in third person](previews/emerald_jackpot_key-hold-third.png) |

The key opens only the Emerald Jackpot, and each opening uses up one key. It stacks to 16. The model has 14 boxes and measures 8 × 17 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Emerald Key texture](previews/emerald_jackpot_key-texture.png) |

[Item](BP/items/emerald_jackpot_key.json) · [Icon](RP/textures/items/emerald_jackpot_key.png) · [Attachable](RP/attachables/emerald_jackpot_key.json) · [Geometry](RP/models/entity/emerald_jackpot_key.geo.json) · [Texture](RP/textures/entity/emerald_jackpot_key.png) · [Hold pose](RP/animations/items/emerald_jackpot_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Emerald Jackpot front](previews/emerald_jackpot-front.png) | ![Emerald Jackpot back](previews/emerald_jackpot-back.png) | ![Emerald Jackpot left](previews/emerald_jackpot-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Emerald Jackpot right](previews/emerald_jackpot-right.png) | ![Emerald Jackpot top](previews/emerald_jackpot-top.png) | ![Emerald Jackpot bottom](previews/emerald_jackpot-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 80 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Emerald Jackpot texture](previews/emerald_jackpot-texture.png) | ![Emerald Jackpot icon](previews/emerald_jackpot-icon.png) |

[Geometry](RP/models/entity/emerald_jackpot.geo.json) · [Texture](RP/textures/entity/emerald_jackpot.png) · [Clips](RP/animations/emerald_jackpot.animation.json) · [Controller](RP/animation_controllers/emerald_jackpot.json) · [Client entity](RP/entity/emerald_jackpot.entity.json) · [Behavior](BP/entities/emerald_jackpot.json) · [Source module](../chests/emerald_jackpot.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
