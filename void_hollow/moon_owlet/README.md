# Moon Owlet

A small owl with an obsidian mask, ivory ear tufts and a single violet eye.

From the highest basalt column, the owlet listens for the note missing from the shrine. When a Shardback arrives with the right crystal, it calls Starfin down.

![Moon Owlet 3d](previews/moon_owlet-3d.png)

[Blockbench project](moon_owlet.bbmodel) · [Individual add-on](moon_owlet.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

32 cubes · 7 bones · 128×128 atlas · [32×32 gallery icon](moon_owlet.png)

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 10.9 s

![moon_owlet full animation reel](previews/moon_owlet-all.gif)

summon → idle → fly ×4 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/moon_owlet-summon.gif) · 1.2 s · once | [Idle](previews/moon_owlet-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![moon_owlet summon](previews/moon_owlet-summon.gif) | ![moon_owlet idle](previews/moon_owlet-idle.gif) |

| [Fly](previews/moon_owlet-fly.gif) · 0.6 s · loop | [Attack](previews/moon_owlet-attack.gif) · 1.6 s · once |
|:---:|:---:|
| ![moon_owlet fly](previews/moon_owlet-fly.gif) | ![moon_owlet attack](previews/moon_owlet-attack.gif) |

| [Hit](previews/moon_owlet-hit.gif) · 0.5 s · once | [Death](previews/moon_owlet-death.gif) · 0.95 s · hold |
|:---:|:---:|
| ![moon_owlet hit](previews/moon_owlet-hit.gif) | ![moon_owlet death](previews/moon_owlet-death.gif) |

<!-- clips:end -->

## Combat and summoning

The owlet lifts its wings, extends its talons and dives feet first.

The dying eye flashes, cracks and loses its light before the body gives way. A rotating rift opens under the creature. It rises through the surface at full size and sinks back into the rift on death. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal.

## Movement

The wings sweep from the shoulders, with a slow upstroke and a quick downstroke.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Open the project in Blockbench and select Animate to inspect each clip. The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:moon_owlet ~ ~ ~4
/event entity @e[type=modelling:moon_owlet,c=1] modelling:attack
/damage @e[type=modelling:moon_owlet,c=1] 1
```

Run one command at a time. The attack plays on request. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Moon Owlet front](previews/moon_owlet-front.png) | ![Moon Owlet back](previews/moon_owlet-back.png) | ![Moon Owlet left](previews/moon_owlet-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Moon Owlet right](previews/moon_owlet-right.png) | ![Moon Owlet top](previews/moon_owlet-top.png) | ![Moon Owlet bottom](previews/moon_owlet-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Moon Owlet texture](previews/moon_owlet-texture.png) | ![Moon Owlet icon](previews/moon_owlet-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
