# SkyGear Auto Miner

A striped drive head and open steel cage expose a stepped auger. Highlights travel along its helical cutting edges during mining. The internal shaft stays vertical. The block clicked during placement determines the mining target on any of the six faces.

![Auto Miner 3d](previews/skygear_auto_miner-3d.png)

## In SkyGear

Place `skygear:auto_miner` and supply power. Each tier has one idle and one working state. The active side texture advances every four ticks independently of the work interval. The inventory uses the block model.

| Finish and source | Working loop | Side, top and underside |
| --- | --- | --- |
| [Copper](skygear_auto_miner.bbmodel) | ![Auto Miner working](previews/skygear_auto_miner-working.gif) | ![Auto Miner texture](previews/skygear_auto_miner-texture.png) |
| [Iron](skygear_auto_miner_t1.bbmodel) ![Idle](previews/skygear_auto_miner_t1-3d.png) | ![Auto Miner working](previews/skygear_auto_miner_t1-working.gif) | ![Auto Miner texture](previews/skygear_auto_miner_t1-texture.png) |
| [Gold](skygear_auto_miner_t2.bbmodel) ![Idle](previews/skygear_auto_miner_t2-3d.png) | ![Auto Miner working](previews/skygear_auto_miner_t2-working.gif) | ![Auto Miner texture](previews/skygear_auto_miner_t2-texture.png) |
| [Diamond](skygear_auto_miner_t3.bbmodel) ![Idle](previews/skygear_auto_miner_t3-3d.png) | ![Auto Miner working](previews/skygear_auto_miner_t3-working.gif) | ![Auto Miner texture](previews/skygear_auto_miner_t3-texture.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Auto Miner front](previews/skygear_auto_miner-front.png) | ![Auto Miner back](previews/skygear_auto_miner-back.png) | ![Auto Miner left](previews/skygear_auto_miner-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Auto Miner right](previews/skygear_auto_miner-right.png) | ![Auto Miner top](previews/skygear_auto_miner-top.png) | ![Auto Miner bottom](previews/skygear_auto_miner-bottom.png) |

## Files and checks

The [geometry](RP/models/blocks/auto_miner.geo.json) uses three 16 by 16 materials. Each editable project embeds its idle textures. Run the [shared builder](../_skygear/field_machines.py) with Python, NumPy, Pillow and an absolute SkyGear checkout path as the first argument. It writes all three machines into that resource pack and regenerates their editable sources and previews.

Apply the [research table patch](../skygear_research_table/skygear-research-table.patch) to SkyGear 97e920fb followed by the [three-machine patch](../_skygear/field-machines.patch). Use `git apply --check` before each application. Deploy the server and pack together.

Offline checks cover cube bounds, intersections, UVs, embedded texture bytes and GIF timing. Check the inventory and working model beside neighboring blocks in Bedrock.
