# Treasure Trove

![Twelve reward chests in a gold vault](previews/treasure_trove.png)

| Name | Static image | Full animation GIF |
| --- | :---: | :---: |
| [Tidelock Coffer](tidelock_coffer/) | ![Tidelock Coffer](tidelock_coffer/previews/tidelock_coffer-3d.png) | ![Tidelock Coffer full animation](tidelock_coffer/previews/tidelock_coffer-all.gif) |
| [Astral Reliquary](astral_reliquary/) | ![Astral Reliquary](astral_reliquary/previews/astral_reliquary-3d.png) | ![Astral Reliquary full animation](astral_reliquary/previews/astral_reliquary-all.gif) |
| [Rift Casket](rift_casket/) | ![Rift Casket](rift_casket/previews/rift_casket-3d.png) | ![Rift Casket full animation](rift_casket/previews/rift_casket-all.gif) |
| [Lotus Jewel Box](lotus_jewel_box/) | ![Lotus Jewel Box](lotus_jewel_box/previews/lotus_jewel_box-3d.png) | ![Lotus Jewel Box full animation](lotus_jewel_box/previews/lotus_jewel_box-all.gif) |
| [Forge Strongbox](forge_strongbox/) | ![Forge Strongbox](forge_strongbox/previews/forge_strongbox-3d.png) | ![Forge Strongbox full animation](forge_strongbox/previews/forge_strongbox-all.gif) |
| [Glacier Chest](glacier_chest/) | ![Glacier Chest](glacier_chest/previews/glacier_chest-3d.png) | ![Glacier Chest full animation](glacier_chest/previews/glacier_chest-all.gif) |
| [Lacquer Treasure Box](lacquer_treasure_box/) | ![Lacquer Treasure Box](lacquer_treasure_box/previews/lacquer_treasure_box-3d.png) | ![Lacquer Treasure Box full animation](lacquer_treasure_box/previews/lacquer_treasure_box-all.gif) |
| [Airmail Strongbox](airmail_strongbox/) | ![Airmail Strongbox](airmail_strongbox/previews/airmail_strongbox-3d.png) | ![Airmail Strongbox full animation](airmail_strongbox/previews/airmail_strongbox-all.gif) |
| [Geode Chest](geode_chest/) | ![Geode Chest](geode_chest/previews/geode_chest-3d.png) | ![Geode Chest full animation](geode_chest/previews/geode_chest-all.gif) |
| [Royal Regalia Chest](royal_regalia_chest/) | ![Royal Regalia Chest](royal_regalia_chest/previews/royal_regalia_chest-3d.png) | ![Royal Regalia Chest full animation](royal_regalia_chest/previews/royal_regalia_chest-all.gif) |
| [Heartwing Chest](heartwing_chest/) | ![Heartwing Chest](heartwing_chest/previews/heartwing_chest-3d.png) | ![Heartwing Chest full animation](heartwing_chest/previews/heartwing_chest-all.gif) |
| [Emerald Jackpot](emerald_jackpot/) | ![Emerald Jackpot](emerald_jackpot/previews/emerald_jackpot-3d.png) | ![Emerald Jackpot full animation](emerald_jackpot/previews/emerald_jackpot-all.gif) |

[Download Treasure Trove](treasure_trove.mcaddon) · [All collections](../README.md)

## Reward chests

Treasure Trove gathers animated reward chests in one pack. Eight chests borrow the palette and motifs of the other collections and four are original treasure designs. Every chest shares one rig. Each chest has its own key item. The key turns before the lid releases; then the loot rises out of the dark lining, with the topper following a beat later. The shell stays planted, and the hinge holds still in the closed and open states. The loot retracts before the lid reaches its seat.

| Chest | Style | Loot | Topper | Key |
| --- | --- | --- | --- | :---: |
| [Tidelock Coffer](tidelock_coffer/) | Brinebound | Pearls, coral and coins | Clam that opens on a pearl | ![Tidelock Key](tidelock_coffer/previews/tidelock_coffer-key.png) |
| [Astral Reliquary](astral_reliquary/) | Meridian Vault | Star gems and scrolls | Orrery with two turning rings | ![Astral Key](astral_reliquary/previews/astral_reliquary-key.png) |
| [Rift Casket](rift_casket/) | Void Hollow | Violet crystal burst | Crystal with orbiting shards | ![Rift Key](rift_casket/previews/rift_casket-key.png) |
| [Lotus Jewel Box](lotus_jewel_box/) | Moonglaze Court | Moon pearl and jade | Lotus that blooms | ![Lotus Key](lotus_jewel_box/previews/lotus_jewel_box-key.png) |
| [Forge Strongbox](forge_strongbox/) | Cinder Foundry | Stacked gold ingots | Caged furnace core | ![Forge Key](forge_strongbox/previews/forge_strongbox-key.png) |
| [Glacier Chest](glacier_chest/) | Aurora Caravan | Ice crystals and aurora gem | Spinning aurora star | ![Glacier Key](glacier_chest/previews/glacier_chest-key.png) |
| [Lacquer Treasure Box](lacquer_treasure_box/) | Bamboo Teahouse | Jade coins and gold ingots | Knot with a swaying tassel | ![Lacquer Key](lacquer_treasure_box/previews/lacquer_treasure_box-key.png) |
| [Airmail Strongbox](airmail_strongbox/) | Stormpost Quay | Letters and a bottled bolt | Propeller beacon | ![Airmail Key](airmail_strongbox/previews/airmail_strongbox-key.png) |
| [Geode Chest](geode_chest/) | Treasure Trove | Amethyst geode | Amethyst gem | ![Geode Key](geode_chest/previews/geode_chest-key.png) |
| [Royal Regalia Chest](royal_regalia_chest/) | Treasure Trove | Rubies and gold coins | Ruby crown | ![Royal Key](royal_regalia_chest/previews/royal_regalia_chest-key.png) |
| [Heartwing Chest](heartwing_chest/) | Treasure Trove | Candy hearts and gems | Winged heart | ![Heartwing Key](heartwing_chest/previews/heartwing_chest-key.png) |
| [Emerald Jackpot](emerald_jackpot/) | Treasure Trove | Coin fountain and emeralds | Emerald star | ![Jackpot Key](emerald_jackpot/previews/emerald_jackpot-key.png) |

The [scene](scene.mjs) uses the exported geometry, textures and poses of all twelve chests. The vault walls, floor and coin piles are preview scenery. Run `node render.mjs --scene` from this directory to refresh the cover.

## Open a chest

Target Bedrock 1.21.90 or later with standard graphics. Import the add-on and enable both packs in a test world. Use the spawn eggs or enable cheats and run the commands below. Install either the collection or the standalone copies to avoid duplicate identifiers.

```text
/summon modelling:tidelock_coffer ~ ~ ~
/summon modelling:astral_reliquary ~ ~ ~
/summon modelling:rift_casket ~ ~ ~
/summon modelling:lotus_jewel_box ~ ~ ~
/summon modelling:forge_strongbox ~ ~ ~
/summon modelling:glacier_chest ~ ~ ~
/summon modelling:lacquer_treasure_box ~ ~ ~
/summon modelling:airmail_strongbox ~ ~ ~
/summon modelling:geode_chest ~ ~ ~
/summon modelling:royal_regalia_chest ~ ~ ~
/summon modelling:heartwing_chest ~ ~ ~
/summon modelling:emerald_jackpot ~ ~ ~
/give @s modelling:tidelock_coffer_key
/give @s modelling:astral_reliquary_key
/give @s modelling:rift_casket_key
/give @s modelling:lotus_jewel_box_key
/give @s modelling:forge_strongbox_key
/give @s modelling:glacier_chest_key
/give @s modelling:lacquer_treasure_box_key
/give @s modelling:airmail_strongbox_key
/give @s modelling:geode_chest_key
/give @s modelling:royal_regalia_chest_key
/give @s modelling:heartwing_chest_key
/give @s modelling:emerald_jackpot_key
```

Hold the matching key and interact with a closed chest. The interaction uses up one key, sets the synced `modelling:open` property and starts an eight-second timer. The client controller plays `unlock`, where the key slides into the lock, turns a quarter and clicks. It then plays `open` and the looping `opened` pose with the key still in the lock, and `close` when the timer clears the property. Other items and a second key do nothing while the chest is open. Damage plays `hit` from the closed idle state. The chests drop nothing. Add a loot table or script to the `modelling:open` event to grant a real reward.

## Rebuild and review

Run these commands from this directory with Node.js 24. The build writes the editable Blockbench sources, standalone packs, combined archive, previews and galleries. Save hand edits separately before rebuilding.

```sh
npm ci --prefix ..
npm run build
npm test
```

[Models](models.mjs) defines the shared chest and each design. [Paint](paint.mjs) packs individual box UV islands and paints six faces per cube with a dark lining on the body top. [Motion](motion.mjs) sets the reward timing. The [exporter](build.mjs) and [renderer](render.mjs) adapt the Brinebound tools. The [checks](check.mjs) cover the saved projects, package links, texture bytes, UVs, animation tracks, the interaction wiring, framing and GIF playback.

Offline previews use the exported rig and color texture. Glowing gems and seams use emissive alpha. They do not light nearby blocks. Minecraft import, the interaction, the property sync and controller timing still need a live world test.
