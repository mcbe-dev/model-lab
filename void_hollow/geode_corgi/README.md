# Geode Corgi

A stout corgi whose back has split open like a geode. Violet crystals lean out of the broken basalt crust between its big ears and its stub of a tail.

A corgi sleeps on the warmest crystal bed it can find. Over many nights a few shards take root along its back, and it guards them more jealously than any bone.

![Geode Corgi 3d](previews/geode_corgi-3d.png)

[Blockbench project](geode_corgi.bbmodel) · [Individual add-on](geode_corgi.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

112 cubes · 67 bones · 256×256 atlas · [32×32 gallery icon](geode_corgi.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Geode Corgi night](previews/geode_corgi-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.15 s

![geode_corgi full animation reel](previews/geode_corgi-all.gif)

summon → idle → walk ×5 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/geode_corgi-summon.gif) · 1.2 s · hold | [Idle](previews/geode_corgi-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![geode_corgi summon](previews/geode_corgi-summon.gif) | ![geode_corgi idle](previews/geode_corgi-idle.gif) |

| [Walk](previews/geode_corgi-walk.gif) · 0.5 s · loop | [Run](previews/geode_corgi-run.gif) · 0.45 s · loop |
|:---:|:---:|
| ![geode_corgi walk](previews/geode_corgi-walk.gif) | ![geode_corgi run](previews/geode_corgi-run.gif) |

| [Jump](previews/geode_corgi-jump.gif) · 0.5 s · hold | [Attack](previews/geode_corgi-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![geode_corgi jump](previews/geode_corgi-jump.gif) | ![geode_corgi attack](previews/geode_corgi-attack.gif) |

| [Ranged](previews/geode_corgi-ranged.gif) · 2.8 s · hold | [Hit](previews/geode_corgi-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![geode_corgi ranged](previews/geode_corgi-ranged.gif) | ![geode_corgi hit](previews/geode_corgi-hit.gif) |

[Death](previews/geode_corgi-death.gif) · 2.4 s · hold

![geode_corgi death](previews/geode_corgi-death.gif)

<!-- clips:end -->

## Combat and summoning

The corgi backs up with three shakes of its rump, then bowls forward and bumps its target with its fluffy chest.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Geode spray** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Short legs patter under a level back while the hips sway. At speed it bounds like a rabbit, low over the ground.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:geode_corgi ~ ~ ~4
/event entity @e[type=modelling:geode_corgi,c=1] modelling:attack
/event entity @e[type=modelling:geode_corgi,c=1] modelling:ranged
/damage @e[type=modelling:geode_corgi,c=1] 1
/event entity @e[type=modelling:geode_corgi,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Geode Corgi front](previews/geode_corgi-front.png) | ![Geode Corgi back](previews/geode_corgi-back.png) | ![Geode Corgi left](previews/geode_corgi-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Geode Corgi right](previews/geode_corgi-right.png) | ![Geode Corgi top](previews/geode_corgi-top.png) | ![Geode Corgi bottom](previews/geode_corgi-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Geode Corgi texture](previews/geode_corgi-texture.png) | ![Geode Corgi icon](previews/geode_corgi-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
