# SkyGear Item Vacuum

Four recessed turbines collect nearby drops. The steel blades turn cyan and sweep a quarter turn per loop. The basic machine collects items within six blocks horizontally, three below and five above.

![Item Vacuum 3d](previews/skygear_item_vacuum-3d.png)

## In SkyGear

Place `skygear:item_vacuum` and supply power. Each tier has one idle and one working state. The active side texture advances every four ticks independently of the work interval. The inventory uses the block model.

| Finish and source | Working loop | Side, top and underside |
| --- | --- | --- |
| [Copper](skygear_item_vacuum.bbmodel) | ![Item Vacuum working](previews/skygear_item_vacuum-working.gif) | ![Item Vacuum texture](previews/skygear_item_vacuum-texture.png) |
| [Iron](skygear_item_vacuum_t1.bbmodel) ![Idle](previews/skygear_item_vacuum_t1-3d.png) | ![Item Vacuum working](previews/skygear_item_vacuum_t1-working.gif) | ![Item Vacuum texture](previews/skygear_item_vacuum_t1-texture.png) |
| [Gold](skygear_item_vacuum_t2.bbmodel) ![Idle](previews/skygear_item_vacuum_t2-3d.png) | ![Item Vacuum working](previews/skygear_item_vacuum_t2-working.gif) | ![Item Vacuum texture](previews/skygear_item_vacuum_t2-texture.png) |
| [Diamond](skygear_item_vacuum_t3.bbmodel) ![Idle](previews/skygear_item_vacuum_t3-3d.png) | ![Item Vacuum working](previews/skygear_item_vacuum_t3-working.gif) | ![Item Vacuum texture](previews/skygear_item_vacuum_t3-texture.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Item Vacuum front](previews/skygear_item_vacuum-front.png) | ![Item Vacuum back](previews/skygear_item_vacuum-back.png) | ![Item Vacuum left](previews/skygear_item_vacuum-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Item Vacuum right](previews/skygear_item_vacuum-right.png) | ![Item Vacuum top](previews/skygear_item_vacuum-top.png) | ![Item Vacuum bottom](previews/skygear_item_vacuum-bottom.png) |

## Files and checks

The [geometry](RP/models/blocks/item_vacuum.geo.json) uses three 16 by 16 materials. Each editable project embeds its idle textures. Run the [shared builder](../_skygear/field_machines.py) with Python, NumPy, Pillow and an absolute SkyGear checkout path as the first argument. It writes all three machines into that resource pack and regenerates their editable sources and previews.

Apply the [research table patch](../skygear_research_table/skygear-research-table.patch) to SkyGear 97e920fb followed by the [three-machine patch](../_skygear/field-machines.patch). Use `git apply --check` before each application. Deploy the server and pack together.

Offline checks cover cube bounds, intersections, UVs, embedded texture bytes and GIF timing. Check the inventory and working model beside neighboring blocks in Bedrock.
