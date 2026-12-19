# SkyGear Essence Extractor

A raised flask sits inside a copper-banded frame. Watch the bubbles rise when the extractor receives ingredients and power. A recessed side gauge and a glass inspection port make the block recognizable from the sides and above.

![Essence Extractor](previews/skygear_essence_extractor-3d.png)

## In SkyGear

Use the existing skygear:laboratory block. Its south face shows the flask. The full block collision, research essence recipes, controls and inventory remain unchanged. The server selects a liquid material from the recipe, actual work counter and activity. All visuals belong to one block. There is no display entity. Tier trim follows the installed upgrade kit. Each working strip plays four frames at four ticks per frame, a 0.8-second loop. The client renders the block itself in inventory.

The [SkyGear patch](skygear-laboratory.patch) targets dev at 1ab67566. Apply from the SkyGear root with git apply after checking with git apply --check. The patch separates twelve shared lava generator images and preserves their original pixels. The [block geometry](RP/models/blocks/laboratory.geo.json) uses wall, lid, base, liquid, front and rear material slots. It requires the matching server changes.

## Essence cycles

The base machine shows each recipe at 20 ticks per second. The percentage and progress bar are annotations in the GIFs only. The liquid flips through four frames every 0.8 seconds while the server advances work. A client may start that loop at a different phase.

| Essence | Base cycle | Six heights, enlarged |
| --- | --- | --- |
| Engineering · 8 s | ![engineering cycle](previews/essence-engineering.gif) | ![engineering liquid](previews/essence-engineering-levels.png) |
| Alchemy · 12 s | ![alchemy cycle](previews/essence-alchemy.gif) | ![alchemy liquid](previews/essence-alchemy-levels.png) |
| Farming · 12 s | ![farming cycle](previews/essence-farming.gif) | ![farming liquid](previews/essence-farming-levels.png) |
| Hunting · 16 s | ![hunting cycle](previews/essence-hunting.gif) | ![hunting liquid](previews/essence-hunting-levels.png) |
| Magic · 16 s | ![magic cycle](previews/essence-magic.gif) | ![magic liquid](previews/essence-magic-levels.png) |

With no recipe the flask is clear. Selecting a recipe primes the bottom row. The six rows represent successive sixths of the recipe duration, rounded up. A stopped machine holds the current height without bubbles. Losing a required ingredient resets the cycle at the next ingredient check. A blocked output holds the highest level until the product can leave. Reopening a saved world restores the height from the stored recipe and progress.

The original eight tier and activity states remain registered. Another 240 combinations cover five colors, six levels, four tiers and two activity states. The four tier studies below show the hunting liquid at level five.

## [Copper · base](skygear_essence_extractor.bbmodel)

| Idle | Working |
| --- | --- |
| ![Copper · base 3d](previews/skygear_essence_extractor-3d.png) | ![Copper · base working](previews/skygear_essence_extractor-working.gif) |

Front, side, rear, lid and base at 10× scale.

![Copper · base texture](previews/skygear_essence_extractor-texture.png)

| front | back | left |
| --- | --- | --- |
| ![Copper · base front](previews/skygear_essence_extractor-front.png) | ![Copper · base back](previews/skygear_essence_extractor-back.png) | ![Copper · base left](previews/skygear_essence_extractor-left.png) |

| right | top | bottom |
| --- | --- | --- |
| ![Copper · base right](previews/skygear_essence_extractor-right.png) | ![Copper · base top](previews/skygear_essence_extractor-top.png) | ![Copper · base bottom](previews/skygear_essence_extractor-bottom.png) |

## [Iron · tier 1](skygear_essence_extractor_t1.bbmodel)

| Idle | Working |
| --- | --- |
| ![Iron · tier 1 3d](previews/skygear_essence_extractor_t1-3d.png) | ![Iron · tier 1 working](previews/skygear_essence_extractor_t1-working.gif) |

Front, side, rear, lid and base at 10× scale.

![Iron · tier 1 texture](previews/skygear_essence_extractor_t1-texture.png)

| front | back | left |
| --- | --- | --- |
| ![Iron · tier 1 front](previews/skygear_essence_extractor_t1-front.png) | ![Iron · tier 1 back](previews/skygear_essence_extractor_t1-back.png) | ![Iron · tier 1 left](previews/skygear_essence_extractor_t1-left.png) |

| right | top | bottom |
| --- | --- | --- |
| ![Iron · tier 1 right](previews/skygear_essence_extractor_t1-right.png) | ![Iron · tier 1 top](previews/skygear_essence_extractor_t1-top.png) | ![Iron · tier 1 bottom](previews/skygear_essence_extractor_t1-bottom.png) |

## [Gold · tier 2](skygear_essence_extractor_t2.bbmodel)

| Idle | Working |
| --- | --- |
| ![Gold · tier 2 3d](previews/skygear_essence_extractor_t2-3d.png) | ![Gold · tier 2 working](previews/skygear_essence_extractor_t2-working.gif) |

Front, side, rear, lid and base at 10× scale.

![Gold · tier 2 texture](previews/skygear_essence_extractor_t2-texture.png)

| front | back | left |
| --- | --- | --- |
| ![Gold · tier 2 front](previews/skygear_essence_extractor_t2-front.png) | ![Gold · tier 2 back](previews/skygear_essence_extractor_t2-back.png) | ![Gold · tier 2 left](previews/skygear_essence_extractor_t2-left.png) |

| right | top | bottom |
| --- | --- | --- |
| ![Gold · tier 2 right](previews/skygear_essence_extractor_t2-right.png) | ![Gold · tier 2 top](previews/skygear_essence_extractor_t2-top.png) | ![Gold · tier 2 bottom](previews/skygear_essence_extractor_t2-bottom.png) |

## [Diamond · tier 3](skygear_essence_extractor_t3.bbmodel)

| Idle | Working |
| --- | --- |
| ![Diamond · tier 3 3d](previews/skygear_essence_extractor_t3-3d.png) | ![Diamond · tier 3 working](previews/skygear_essence_extractor_t3-working.gif) |

Front, side, rear, lid and base at 10× scale.

![Diamond · tier 3 texture](previews/skygear_essence_extractor_t3-texture.png)

| front | back | left |
| --- | --- | --- |
| ![Diamond · tier 3 front](previews/skygear_essence_extractor_t3-front.png) | ![Diamond · tier 3 back](previews/skygear_essence_extractor_t3-back.png) | ![Diamond · tier 3 left](previews/skygear_essence_extractor_t3-left.png) |

| right | top | bottom |
| --- | --- | --- |
| ![Diamond · tier 3 right](previews/skygear_essence_extractor_t3-right.png) | ![Diamond · tier 3 top](previews/skygear_essence_extractor_t3-top.png) | ![Diamond · tier 3 bottom](previews/skygear_essence_extractor_t3-bottom.png) |

## Rebuild and check

After applying the patch, run python build.py with the absolute path of the patched SkyGear checkout and Python with Pillow and NumPy. The [source](build.py) overwrites the four editable Blockbench snapshots, geometry, face and liquid textures, terrain and flipbook registrations and preview files. [The renderer](../_skygear/preview.py) checks embedded texture bytes, UV limits, frame counts and durations. Run go test ./assets ./content/skygear/machine ./content/skygear in SkyGear to check resource references, all 248 block states and machine behavior. In-game playback, placement beside other blocks and Blockbench import still need live review.
