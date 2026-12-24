# Mechanical Press

Feed this hand-operated press an iron ingot to make an iron sheet. A six-tooth pinion drives a twelve-tooth wheel. Its offset pin slides across the yoke and lowers the platen onto the anvil.

![Three-quarter view](previews/mechanical_press-3d.png)

## Try the prototype

Import [the add-on](mechanical_press.mcaddon) into Bedrock, enable its behavior and resource packs in a test world and enable cheats. Stand on a level floor with three blocks of headroom.

```mcfunction
/summon workshop:mechanical_press ~ ~ ~2
/give @s minecraft:iron_ingot 4
```

Use an ingot on the entity. The interaction requests one ingot and immediately drops one iron sheet. The animation takes 1.6 seconds and the cooldown lasts two seconds. Check the stack count in Survival. The sheet has no downstream recipes yet.

The machine stays at its summon location. It occupies about 1.63 × 2.06 × 1.25 blocks. It has no block placement, external power, stress network or automatic intake. Target engine 1.21.90 or later with default graphics. No experimental switches are specified.

<!-- clips:start -->

## Animation gallery · 1 clips

### All animations · 1.9 s

![mechanical_press full animation reel](previews/mechanical_press-all.gif)

press

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

[Press](previews/mechanical_press-press.gif) · 1.6 s · once

![mechanical_press press](previews/mechanical_press-press.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/mechanical_press-front.png) | ![Back](previews/mechanical_press-back.png) | ![Left](previews/mechanical_press-left.png) |

| Right | Top | Bottom |
| --- | --- | --- |
| ![Right](previews/mechanical_press-right.png) | ![Top](previews/mechanical_press-top.png) | ![Bottom](previews/mechanical_press-bottom.png) |

## Materials

| 128 × 128 box UV atlas | Iron sheet |
| --- | --- |
| ![Atlas](previews/mechanical_press-texture.png) | ![Iron sheet](previews/mechanical_press-icon.png) |

Matching part profiles intentionally share UVs. Brass marks moving parts and fasteners. Oak posts and iron straps support a brass drive wheel above an andesite foot. See the [workshop design guide](../GUIDE.md) for material ramps and external gear clearances.

## Source and checks

Use [Model Lab](https://mcbe-dev.github.io/model-lab/#skygear_workshop/mechanical_press/mechanical_press.bbmodel) to inspect [the editable model](mechanical_press.bbmodel). [The generator](build.py) overwrites the model and pack exports. Preserve hand edits before rebuilding. Run these commands from this directory with Python, Pillow and Node.js 24.

```sh
npm ci
python build.py
node render.mjs
python check.py
```

Offline checks cover pack references, embedded texture bytes, UV limits, gear separation at one-degree intervals, keyframe travel and GIF timing. The renderer samples exported tracks at 20 fps. The pin travels three model units from the axle and the platen travels six units. Verify in-game interaction, item consumption, timer reset and client rendering in a fresh world. Live play and editor import remain unverified.
