# Rift Wyrmling

A horned dragon with a segmented tail, swept obsidian wings and a furnace behind its lower jaw.

Before the star fell, the wyrmlings kept the ledges warm with short bursts of violet fire. The pale buds on their wings will grow into long hooked spars.

![Rift Wyrmling 3d](previews/rift_wyrmling-3d.png)

[Blockbench project](rift_wyrmling.bbmodel) · [Individual add-on](rift_wyrmling.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

160 cubes · 88 bones · 320×676 atlas · [32×32 gallery icon](rift_wyrmling.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Rift Wyrmling night](previews/rift_wyrmling-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

This juvenile retains the original Rift Wyrm geometry and texture. Bedrock displays it at one third scale. The gallery camera frames it independently. See the [adult form](../rift_wyrm/).

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 21.3 s

![rift_wyrmling full animation reel](previews/rift_wyrmling-all.gif)

summon → idle → fly → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/rift_wyrmling-summon.gif) · 2.4 s · hold | [Idle](previews/rift_wyrmling-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![rift_wyrmling summon](previews/rift_wyrmling-summon.gif) | ![rift_wyrmling idle](previews/rift_wyrmling-idle.gif) |

| [Fly](previews/rift_wyrmling-fly.gif) · 2 s · loop | [Attack](previews/rift_wyrmling-attack.gif) · 4 s · hold |
|:---:|:---:|
| ![rift_wyrmling fly](previews/rift_wyrmling-fly.gif) | ![rift_wyrmling attack](previews/rift_wyrmling-attack.gif) |

| [Ranged](previews/rift_wyrmling-ranged.gif) · 4 s · hold | [Hit](previews/rift_wyrmling-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![rift_wyrmling ranged](previews/rift_wyrmling-ranged.gif) | ![rift_wyrmling hit](previews/rift_wyrmling-hit.gif) |

[Death](previews/rift_wyrmling-death.gif) · 3.2 s · hold

![rift_wyrmling death](previews/rift_wyrmling-death.gif)

<!-- clips:end -->

## Combat and summoning

**Nightfall breath** · The jaw drops and a charged lance of violet fire pours down the throat of the rift.

Both attacks charge for 2 seconds and recover by 4 seconds.

**Meteor clutch** · The charges rise in staggered arcs and descend together across a broad front.

The death clip runs for 3.2 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The wing spars rise together. The crest follows the chest and the tail flexes from base to tip.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:rift_wyrmling ~ ~ ~14
/event entity @e[type=modelling:rift_wyrmling,c=1] modelling:attack
/event entity @e[type=modelling:rift_wyrmling,c=1] modelling:ranged
/damage @e[type=modelling:rift_wyrmling,c=1] 1
/event entity @e[type=modelling:rift_wyrmling,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Wyrmling front](previews/rift_wyrmling-front.png) | ![Rift Wyrmling back](previews/rift_wyrmling-back.png) | ![Rift Wyrmling left](previews/rift_wyrmling-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Rift Wyrmling right](previews/rift_wyrmling-right.png) | ![Rift Wyrmling top](previews/rift_wyrmling-top.png) | ![Rift Wyrmling bottom](previews/rift_wyrmling-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Rift Wyrmling texture](previews/rift_wyrmling-texture.png) | ![Rift Wyrmling icon](previews/rift_wyrmling-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
