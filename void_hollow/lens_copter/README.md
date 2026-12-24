# Lens Copter

A basalt lamp box that learned to fly. One violet eye looks out through a basalt bezel, two turbines sit on stub wings and four ivory-tipped blades turn on a steel mast.

The Sentinels hung lamp boxes along the ledges to light the night walk. One of them grew a rotor and started following the moths instead.

![Lens Copter 3d](previews/lens_copter-3d.png)

[Blockbench project](lens_copter.bbmodel) · [Individual add-on](lens_copter.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

129 cubes · 54 bones · 256×256 atlas · [32×32 gallery icon](lens_copter.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Lens Copter night](previews/lens_copter-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 16.2 s

![lens_copter full animation reel](previews/lens_copter-all.gif)

summon → idle → fly ×4 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/lens_copter-summon.gif) · 1.2 s · hold | [Idle](previews/lens_copter-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![lens_copter summon](previews/lens_copter-summon.gif) | ![lens_copter idle](previews/lens_copter-idle.gif) |

| [Fly](previews/lens_copter-fly.gif) · 0.6 s · loop | [Attack](previews/lens_copter-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![lens_copter fly](previews/lens_copter-fly.gif) | ![lens_copter attack](previews/lens_copter-attack.gif) |

| [Ranged](previews/lens_copter-ranged.gif) · 2.8 s · hold | [Hit](previews/lens_copter-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lens_copter ranged](previews/lens_copter-ranged.gif) | ![lens_copter hit](previews/lens_copter-hit.gif) |

[Death](previews/lens_copter-death.gif) · 2.4 s · hold

![lens_copter death](previews/lens_copter-death.gif)

<!-- clips:end -->

## Combat and summoning

The copter tips back, then dives nose first and rams with its bezel.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Lens flares** · Paired bolts curve apart and converge in front of the caster.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

It slides aside under its rotor, corrects and comes to rest. In flight it noses down, the blades cone up under the load and the tail trails behind.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:lens_copter ~ ~ ~4
/event entity @e[type=modelling:lens_copter,c=1] modelling:attack
/event entity @e[type=modelling:lens_copter,c=1] modelling:ranged
/damage @e[type=modelling:lens_copter,c=1] 1
/event entity @e[type=modelling:lens_copter,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lens Copter front](previews/lens_copter-front.png) | ![Lens Copter back](previews/lens_copter-back.png) | ![Lens Copter left](previews/lens_copter-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Lens Copter right](previews/lens_copter-right.png) | ![Lens Copter top](previews/lens_copter-top.png) | ![Lens Copter bottom](previews/lens_copter-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Lens Copter texture](previews/lens_copter-texture.png) | ![Lens Copter icon](previews/lens_copter-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
