# Crystal Dragonfly

A darting dragonfly with four long glass wings, a fuzzy humped thorax and a needle-thin abdomen of seven glossy links. One large eye glows between two faceted lobes.

Dragonflies hatch in the pools where crystal dust settles. Their wings ring faintly, and the toads try to sing along.

![Crystal Dragonfly 3d](previews/crystal_dragonfly-3d.png)

[Blockbench project](crystal_dragonfly.bbmodel) · [Individual add-on](crystal_dragonfly.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

90 cubes · 69 bones · 240×272 atlas · [32×32 gallery icon](crystal_dragonfly.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Crystal Dragonfly night](previews/crystal_dragonfly-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 17 s

![crystal_dragonfly full animation reel](previews/crystal_dragonfly-all.gif)

summon → idle → fly ×4 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/crystal_dragonfly-summon.gif) · 1.2 s · hold | [Idle](previews/crystal_dragonfly-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![crystal_dragonfly summon](previews/crystal_dragonfly-summon.gif) | ![crystal_dragonfly idle](previews/crystal_dragonfly-idle.gif) |

| [Fly](previews/crystal_dragonfly-fly.gif) · 0.6 s · loop | [Attack](previews/crystal_dragonfly-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![crystal_dragonfly fly](previews/crystal_dragonfly-fly.gif) | ![crystal_dragonfly attack](previews/crystal_dragonfly-attack.gif) |

| [Ranged](previews/crystal_dragonfly-ranged.gif) · 2.8 s · hold | [Hit](previews/crystal_dragonfly-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![crystal_dragonfly ranged](previews/crystal_dragonfly-ranged.gif) | ![crystal_dragonfly hit](previews/crystal_dragonfly-hit.gif) |

[Death](previews/crystal_dragonfly-death.gif) · 2.4 s · hold

![crystal_dragonfly death](previews/crystal_dragonfly-death.gif)

<!-- clips:end -->

## Combat and summoning

The dragonfly backs up and rises, tilts its nose down, dives in a straight line and strikes with its front legs and mandibles.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Wing glints** · The charges circle the eye and spiral forward in sequence.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The front and hind wings beat in turn and their outer panels trail behind. In flight the body noses down and the abdomen stretches into a straight rudder.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:crystal_dragonfly ~ ~ ~4
/event entity @e[type=modelling:crystal_dragonfly,c=1] modelling:attack
/event entity @e[type=modelling:crystal_dragonfly,c=1] modelling:ranged
/damage @e[type=modelling:crystal_dragonfly,c=1] 1
/event entity @e[type=modelling:crystal_dragonfly,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Crystal Dragonfly front](previews/crystal_dragonfly-front.png) | ![Crystal Dragonfly back](previews/crystal_dragonfly-back.png) | ![Crystal Dragonfly left](previews/crystal_dragonfly-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Crystal Dragonfly right](previews/crystal_dragonfly-right.png) | ![Crystal Dragonfly top](previews/crystal_dragonfly-top.png) | ![Crystal Dragonfly bottom](previews/crystal_dragonfly-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Crystal Dragonfly texture](previews/crystal_dragonfly-texture.png) | ![Crystal Dragonfly icon](previews/crystal_dragonfly-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
