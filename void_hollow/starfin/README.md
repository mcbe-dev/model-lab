# Starfin

A whale calf that swims through the dark. A crystal crowns its back and a violet seam traces each half of its fluke.

Once the shrine wakes, Starfin swims up through the dark with the last spark balanced on its brow. A single beat of its tail sends the spark back into the sky.

![Starfin 3d](previews/starfin-3d.png)

[Blockbench project](starfin.bbmodel) · [Individual add-on](starfin.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

110 cubes · 52 bones · 320×248 atlas · [32×32 gallery icon](starfin.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Starfin night](previews/starfin-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 17.4 s

![starfin full animation reel](previews/starfin-all.gif)

summon → idle → fly → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/starfin-summon.gif) · 1.2 s · hold | [Idle](previews/starfin-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![starfin summon](previews/starfin-summon.gif) | ![starfin idle](previews/starfin-idle.gif) |

| [Fly](previews/starfin-fly.gif) · 2.8 s · loop | [Attack](previews/starfin-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![starfin fly](previews/starfin-fly.gif) | ![starfin attack](previews/starfin-attack.gif) |

| [Ranged](previews/starfin-ranged.gif) · 2.8 s · hold | [Hit](previews/starfin-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![starfin ranged](previews/starfin-ranged.gif) | ![starfin hit](previews/starfin-hit.gif) |

[Death](previews/starfin-death.gif) · 2.4 s · hold

![starfin death](previews/starfin-death.gif)

<!-- clips:end -->

## Combat and summoning

The calf rises nose first, then sweeps both flippers back in a plunging ram.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Tidal pulse** · Three pulses follow one another along a rising and falling path.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The flippers bank in opposite directions while the broad fluke beats up and down.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:starfin ~ ~ ~4
/event entity @e[type=modelling:starfin,c=1] modelling:attack
/event entity @e[type=modelling:starfin,c=1] modelling:ranged
/damage @e[type=modelling:starfin,c=1] 1
/event entity @e[type=modelling:starfin,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Starfin front](previews/starfin-front.png) | ![Starfin back](previews/starfin-back.png) | ![Starfin left](previews/starfin-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Starfin right](previews/starfin-right.png) | ![Starfin top](previews/starfin-top.png) | ![Starfin bottom](previews/starfin-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Starfin texture](previews/starfin-texture.png) | ![Starfin icon](previews/starfin-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
