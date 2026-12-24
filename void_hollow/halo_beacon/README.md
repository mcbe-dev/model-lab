# Halo Beacon

A floating basalt lantern under a stepped enamel roof. A banded halo rides on a gimbal around the crystal spire and never stops turning.

Beacons float over the shrine paths after dark. The halo only slows when a Shardback reaches the Eye Reliquary, then speeds up again for the walk home.

![Halo Beacon 3d](previews/halo_beacon-3d.png)

[Blockbench project](halo_beacon.bbmodel) · [Individual add-on](halo_beacon.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

119 cubes · 50 bones · 256×256 atlas · [32×32 gallery icon](halo_beacon.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Halo Beacon night](previews/halo_beacon-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 16.2 s

![halo_beacon full animation reel](previews/halo_beacon-all.gif)

summon → idle → fly ×4 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/halo_beacon-summon.gif) · 1.2 s · hold | [Idle](previews/halo_beacon-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![halo_beacon summon](previews/halo_beacon-summon.gif) | ![halo_beacon idle](previews/halo_beacon-idle.gif) |

| [Fly](previews/halo_beacon-fly.gif) · 0.6 s · loop | [Attack](previews/halo_beacon-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![halo_beacon fly](previews/halo_beacon-fly.gif) | ![halo_beacon attack](previews/halo_beacon-attack.gif) |

| [Ranged](previews/halo_beacon-ranged.gif) · 2.8 s · hold | [Hit](previews/halo_beacon-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![halo_beacon ranged](previews/halo_beacon-ranged.gif) | ![halo_beacon hit](previews/halo_beacon-hit.gif) |

[Death](previews/halo_beacon-death.gif) · 2.4 s · hold

![halo_beacon death](previews/halo_beacon-death.gif)

<!-- clips:end -->

## Combat and summoning

The beacon winds up, dives and saws into the target twice with the edge of its halo.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Halo rings** · Three pulses follow one another along a rising and falling path.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The halo tips round in a slow circle, rests level, and the spire clicks up once. In flight the lantern leans forward and the halo drags behind.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:halo_beacon ~ ~ ~4
/event entity @e[type=modelling:halo_beacon,c=1] modelling:attack
/event entity @e[type=modelling:halo_beacon,c=1] modelling:ranged
/damage @e[type=modelling:halo_beacon,c=1] 1
/event entity @e[type=modelling:halo_beacon,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Halo Beacon front](previews/halo_beacon-front.png) | ![Halo Beacon back](previews/halo_beacon-back.png) | ![Halo Beacon left](previews/halo_beacon-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Halo Beacon right](previews/halo_beacon-right.png) | ![Halo Beacon top](previews/halo_beacon-top.png) | ![Halo Beacon bottom](previews/halo_beacon-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Halo Beacon texture](previews/halo_beacon-texture.png) | ![Halo Beacon icon](previews/halo_beacon-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
