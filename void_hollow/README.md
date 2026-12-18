# Void Hollow

A floating basalt garden beneath the Void Watcher. Ivory horns, violet eyes and amethyst seams recur in the creatures and their habitat.

![The garden with the Void Watcher above the shrine](previews/void_hollow.png)

**[Download the seven-product add-on](void_hollow.mcaddon)** · [Void Watcher](void_watcher/) · [Repository](../README.md)

This add-on contains four creatures and three blocks. Use the collection on its own to avoid duplicate identifiers from standalone packs. The island, stars and accent lighting are gallery scenery.

## Void Watcher arrival

![The core rises before the satellites emerge](void_watcher/previews/void_watcher-summon.gif)

## Field guide

![Three creatures and three decorations](previews/lineup.png)

| Product | Type | Field notes |
| --- | --- | --- |
| [Void Watcher](void_watcher/) | Entity | A horned eye rises from the rift and releases four satellites before charging its shot. |
| [Rift Skitter](rift_skitter/) | Entity | A low, six-legged hunter that hides under the crystal shelves. Its ivory mandibles frame a single square pupil. |
| [Gloom Moth](gloom_moth/) | Entity | A nocturnal pollinator drawn to the luminous gills of Duskcap. Four spotted wings fold around its violet face. |
| [Hollow Sentinel](hollow_sentinel/) | Entity | A towering guardian assembled from the same stone as the Eye Reliquary. Its paired fists float free of the shoulder plates. |
| [Rift Cluster](rift_cluster/) | Block | A vein of violet crystal opening through fractured basalt. Place clusters along cave edges to mark the skitter’s hunting grounds. |
| [Duskcap](duskcap/) | Block | A lantern fungus with a violet spotted cap, glowing gills and two young fruiting bodies. Its light attracts Gloom Moths in the folklore of the Hollow. |
| [Eye Reliquary](eye_reliquary/) | Block | A square eye set into a horned basalt shrine. Its violet center marks the boundary of a Sentinel’s watch. |

## Portal crossings

![Arrival and return at full size](previews/portals.gif)

The eye cracks at 0.10 seconds and goes dark at 0.25 seconds. Secondary markings fail one tick later. The body sags and sinks through the open rift. The summon clip keeps the eyes intact. The creatures use the [Void Watcher palette](void_watcher/palette.mjs) for beveled obsidian and violet eyes. A stepped diamond repeats on the larger plates, while the smaller joints use a simple rim. The [surface patterns](surface.mjs) give each material a different highlight shape. Spawn on solid ground so it conceals the lower part of the rig as it crosses the portal.

## Attack studies

![Bite, dive and twin slam](previews/attacks.gif)

Each creature has summon, idle, attack, hit and death clips plus movement specific to its rig. The individual galleries include every animation, all six views and the editable project. Attacks play on command. The collection does not implement combat AI, damage from attacks or natural world generation.

## Creature animations

<details>
<summary>Void Watcher</summary>

<!-- clips:start -->

### Animation gallery · 6 clips

### All animations · 13.4 s

![void_watcher full animation reel](void_watcher/previews/void_watcher-all.gif)

summon → idle → glide → attack → hit → death

The left timer and mint bar follow the current segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](void_watcher/previews/void_watcher-summon.gif) · 2.4 s · once | [Idle](void_watcher/previews/void_watcher-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![void_watcher summon](void_watcher/previews/void_watcher-summon.gif) | ![void_watcher idle](void_watcher/previews/void_watcher-idle.gif) |

| [Glide](void_watcher/previews/void_watcher-glide.gif) · 1.6 s · loop | [Attack](void_watcher/previews/void_watcher-attack.gif) · 2.8 s · once |
|:---:|:---:|
| ![void_watcher glide](void_watcher/previews/void_watcher-glide.gif) | ![void_watcher attack](void_watcher/previews/void_watcher-attack.gif) |

| [Hit](void_watcher/previews/void_watcher-hit.gif) · 0.6 s · once | [Death](void_watcher/previews/void_watcher-death.gif) · 0.95 s · hold |
|:---:|:---:|
| ![void_watcher hit](void_watcher/previews/void_watcher-hit.gif) | ![void_watcher death](void_watcher/previews/void_watcher-death.gif) |

<!-- clips:end -->

</details>

<details>
<summary>Rift Skitter</summary>

<!-- clips:start -->

### Animation gallery · 8 clips

### All animations · 10.3 s

![rift_skitter full animation reel](rift_skitter/previews/rift_skitter-all.gif)

summon → idle → walk → run → jump → attack → hit → death

The left timer and mint bar follow the current segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](rift_skitter/previews/rift_skitter-summon.gif) · 1.2 s · once | [Idle](rift_skitter/previews/rift_skitter-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![rift_skitter summon](rift_skitter/previews/rift_skitter-summon.gif) | ![rift_skitter idle](rift_skitter/previews/rift_skitter-idle.gif) |

| [Walk](rift_skitter/previews/rift_skitter-walk.gif) · 0.6 s · loop | [Run](rift_skitter/previews/rift_skitter-run.gif) · 0.4 s · loop |
|:---:|:---:|
| ![rift_skitter walk](rift_skitter/previews/rift_skitter-walk.gif) | ![rift_skitter run](rift_skitter/previews/rift_skitter-run.gif) |

| [Jump](rift_skitter/previews/rift_skitter-jump.gif) · 0.5 s · hold | [Attack](rift_skitter/previews/rift_skitter-attack.gif) · 1.6 s · once |
|:---:|:---:|
| ![rift_skitter jump](rift_skitter/previews/rift_skitter-jump.gif) | ![rift_skitter attack](rift_skitter/previews/rift_skitter-attack.gif) |

| [Hit](rift_skitter/previews/rift_skitter-hit.gif) · 0.5 s · once | [Death](rift_skitter/previews/rift_skitter-death.gif) · 0.95 s · hold |
|:---:|:---:|
| ![rift_skitter hit](rift_skitter/previews/rift_skitter-hit.gif) | ![rift_skitter death](rift_skitter/previews/rift_skitter-death.gif) |

<!-- clips:end -->

</details>

<details>
<summary>Gloom Moth</summary>

<!-- clips:start -->

### Animation gallery · 6 clips

### All animations · 9.1 s

![gloom_moth full animation reel](gloom_moth/previews/gloom_moth-all.gif)

summon → idle → fly → attack → hit → death

The left timer and mint bar follow the current segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](gloom_moth/previews/gloom_moth-summon.gif) · 1.2 s · once | [Idle](gloom_moth/previews/gloom_moth-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![gloom_moth summon](gloom_moth/previews/gloom_moth-summon.gif) | ![gloom_moth idle](gloom_moth/previews/gloom_moth-idle.gif) |

| [Fly](gloom_moth/previews/gloom_moth-fly.gif) · 0.6 s · loop | [Attack](gloom_moth/previews/gloom_moth-attack.gif) · 1.6 s · once |
|:---:|:---:|
| ![gloom_moth fly](gloom_moth/previews/gloom_moth-fly.gif) | ![gloom_moth attack](gloom_moth/previews/gloom_moth-attack.gif) |

| [Hit](gloom_moth/previews/gloom_moth-hit.gif) · 0.5 s · once | [Death](gloom_moth/previews/gloom_moth-death.gif) · 0.95 s · hold |
|:---:|:---:|
| ![gloom_moth hit](gloom_moth/previews/gloom_moth-hit.gif) | ![gloom_moth death](gloom_moth/previews/gloom_moth-death.gif) |

<!-- clips:end -->

</details>

<details>
<summary>Hollow Sentinel</summary>

<!-- clips:start -->

### Animation gallery · 7 clips

### All animations · 10.65 s

![hollow_sentinel full animation reel](hollow_sentinel/previews/hollow_sentinel-all.gif)

summon → idle → walk → run → attack → hit → death

The left timer and mint bar follow the current segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](hollow_sentinel/previews/hollow_sentinel-summon.gif) · 1.2 s · once | [Idle](hollow_sentinel/previews/hollow_sentinel-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![hollow_sentinel summon](hollow_sentinel/previews/hollow_sentinel-summon.gif) | ![hollow_sentinel idle](hollow_sentinel/previews/hollow_sentinel-idle.gif) |

| [Walk](hollow_sentinel/previews/hollow_sentinel-walk.gif) · 1.2 s · loop | [Run](hollow_sentinel/previews/hollow_sentinel-run.gif) · 0.8 s · loop |
|:---:|:---:|
| ![hollow_sentinel walk](hollow_sentinel/previews/hollow_sentinel-walk.gif) | ![hollow_sentinel run](hollow_sentinel/previews/hollow_sentinel-run.gif) |

| [Attack](hollow_sentinel/previews/hollow_sentinel-attack.gif) · 1.6 s · once | [Hit](hollow_sentinel/previews/hollow_sentinel-hit.gif) · 0.5 s · once |
|:---:|:---:|
| ![hollow_sentinel attack](hollow_sentinel/previews/hollow_sentinel-attack.gif) | ![hollow_sentinel hit](hollow_sentinel/previews/hollow_sentinel-hit.gif) |

[Death](hollow_sentinel/previews/hollow_sentinel-death.gif) · 0.95 s · hold

![hollow_sentinel death](hollow_sentinel/previews/hollow_sentinel-death.gif)

<!-- clips:end -->

</details>

## Set up a test world

Import the combined add-on and enable its behavior pack and resource pack. Use a separate world for individual packs to avoid duplicate identifiers. Enable commands and run these lines separately in an open area.

```mcfunction
/summon modelling:void_watcher ~ ~ ~9
/summon modelling:rift_skitter ~-3 ~ ~5
/summon modelling:gloom_moth ~ ~ ~6
/summon modelling:hollow_sentinel ~3 ~ ~5
/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:attack
/give @s modelling:rift_cluster
/give @s modelling:duskcap
/give @s modelling:eye_reliquary
```

## Atlases and icons

![Six companion textures](previews/atlases.png)

![Six companion icons](previews/icons.png)

## Rebuild and verification

Use Node.js 22 or later. Install dependencies here and in the [Watcher directory](void_watcher/) with `npm ci`, then `npm run build` to regenerate all seven product directories and their previews. The generator overwrites generated assets. Save manual changes first. The Watcher renderer uses the external particle cache described in its README. Run `node docs.mjs` to regenerate the galleries and `npm test` to validate packs, embedded artwork, UV bounds, keyframe parity and GIF timings.

The gallery is rendered from exported geometry with offline lighting. Game import, actual block lighting, collision and entity behavior have not been tested in Bedrock.
