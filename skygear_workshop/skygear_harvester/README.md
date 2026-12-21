# SkyGear Harvester

A timber hopper with a grain motif sits above four feed rollers and steel combs. Highlights move along the rollers and teeth while the harvester gathers mature crops. The basic machine starts with a nine by nine working area.

![Harvester 3d](previews/skygear_harvester-3d.png)

## In SkyGear

Place `skygear:harvester` and supply power. Each tier has one idle and one working state. The active side texture advances every four ticks independently of the work interval. The inventory uses the block model.

| Finish and source | Working loop | Side, top and underside |
| --- | --- | --- |
| [Copper](skygear_harvester.bbmodel) | ![Harvester working](previews/skygear_harvester-working.gif) | ![Harvester texture](previews/skygear_harvester-texture.png) |
| [Iron](skygear_harvester_t1.bbmodel) ![Idle](previews/skygear_harvester_t1-3d.png) | ![Harvester working](previews/skygear_harvester_t1-working.gif) | ![Harvester texture](previews/skygear_harvester_t1-texture.png) |
| [Gold](skygear_harvester_t2.bbmodel) ![Idle](previews/skygear_harvester_t2-3d.png) | ![Harvester working](previews/skygear_harvester_t2-working.gif) | ![Harvester texture](previews/skygear_harvester_t2-texture.png) |
| [Diamond](skygear_harvester_t3.bbmodel) ![Idle](previews/skygear_harvester_t3-3d.png) | ![Harvester working](previews/skygear_harvester_t3-working.gif) | ![Harvester texture](previews/skygear_harvester_t3-texture.png) |

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Harvester front](previews/skygear_harvester-front.png) | ![Harvester back](previews/skygear_harvester-back.png) | ![Harvester left](previews/skygear_harvester-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Harvester right](previews/skygear_harvester-right.png) | ![Harvester top](previews/skygear_harvester-top.png) | ![Harvester bottom](previews/skygear_harvester-bottom.png) |

## Files and checks

The [geometry](RP/models/blocks/harvester.geo.json) uses three 16 by 16 materials. Each editable project embeds its idle textures. Run the [shared builder](../_skygear/field_machines.py) with Python, NumPy, Pillow and an absolute SkyGear checkout path as the first argument. It writes all three machines into that resource pack and regenerates their editable sources and previews.

Apply the [research table patch](../skygear_research_table/skygear-research-table.patch) to SkyGear 97e920fb followed by the [three-machine patch](../_skygear/field-machines.patch). Use `git apply --check` before each application. Deploy the server and pack together.

Offline checks cover cube bounds, intersections, UVs, embedded texture bytes and GIF timing. Check the inventory and working model beside neighboring blocks in Bedrock.
