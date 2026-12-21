# SkyGear Research Table

![Research table with an open journal](previews/skygear_research_table-3d.png)

Combine two crafting tables in any arrangement at a crafting table. Place the result and interact with it to open the research screen. The block keeps its single state, full-block collision and axe preference. The open book, ink pot, tied scroll and two recessed shelves are static parts of the block.

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/skygear_research_table-front.png) | ![Back](previews/skygear_research_table-back.png) | ![Left](previews/skygear_research_table-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/skygear_research_table-right.png) | ![Top](previews/skygear_research_table-top.png) | ![Bottom](previews/skygear_research_table-bottom.png) |

![Side, shelf, work surface, underside and stationery](previews/skygear_research_table-texture.png)

## Files and checks

The [Blockbench project](skygear_research_table.bbmodel) embeds five 16 by 16 textures. The [geometry](RP/models/blocks/research_table.geo.json) uses the matching SkyGear material slots. The inventory uses the block model.

The [SkyGear patch](skygear-research-table.patch) targets commit 97e920fb. Run `git apply --check` with the patch path before applying it in the SkyGear repository. The server and resource pack must be deployed together.

Run `python build.py <absolute SkyGear checkout path>` with Pillow and NumPy to regenerate the artwork and previews. The script writes the pack geometry and textures into that checkout. It checks the model bounds, UVs and embedded texture bytes. The previews are offline renders. Check face orientation, inventory presentation and neighboring blocks in Bedrock.
