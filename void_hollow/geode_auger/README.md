# Geode Auger

A basalt drilling rig on four rolling wheels. Raw geode crystals ride on the front deck above a stepped auger that slides out on a carriage.

Augers bore new seams wherever the island cracks. Every geode they bring up rides on the front deck until a Shard Crow claims it.

![Geode Auger 3d](previews/geode_auger-3d.png)

[Blockbench project](geode_auger.bbmodel) · [Individual add-on](geode_auger.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

153 cubes · 56 bones · 256×256 atlas · [32×32 gallery icon](geode_auger.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Geode Auger night](previews/geode_auger-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 19.5 s

![geode_auger full animation reel](previews/geode_auger-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/geode_auger-summon.gif) · 1.2 s · hold | [Idle](previews/geode_auger-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![geode_auger summon](previews/geode_auger-summon.gif) | ![geode_auger idle](previews/geode_auger-idle.gif) |

| [Walk](previews/geode_auger-walk.gif) · 0.8 s · loop | [Run](previews/geode_auger-run.gif) · 0.5 s · loop |
|:---:|:---:|
| ![geode_auger walk](previews/geode_auger-walk.gif) | ![geode_auger run](previews/geode_auger-run.gif) |

| [Jump](previews/geode_auger-jump.gif) · 0.5 s · hold | [Attack](previews/geode_auger-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![geode_auger jump](previews/geode_auger-jump.gif) | ![geode_auger attack](previews/geode_auger-attack.gif) |

| [Ranged](previews/geode_auger-ranged.gif) · 2.8 s · hold | [Hit](previews/geode_auger-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![geode_auger ranged](previews/geode_auger-ranged.gif) | ![geode_auger hit](previews/geode_auger-hit.gif) |

[Death](previews/geode_auger-death.gif) · 2.4 s · hold

![geode_auger death](previews/geode_auger-death.gif)

<!-- clips:end -->

## Combat and summoning

The rig backs up, spins the auger to a howl and drives it forward and down. Contact throws the carriage back once before the auger bores in again.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Drill grit** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The rig tracks level on its wheels while the auger turns. The cab compresses only when the drill bites.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:geode_auger ~ ~ ~4
/event entity @e[type=modelling:geode_auger,c=1] modelling:attack
/event entity @e[type=modelling:geode_auger,c=1] modelling:ranged
/damage @e[type=modelling:geode_auger,c=1] 1
/event entity @e[type=modelling:geode_auger,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Geode Auger front](previews/geode_auger-front.png) | ![Geode Auger back](previews/geode_auger-back.png) | ![Geode Auger left](previews/geode_auger-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Geode Auger right](previews/geode_auger-right.png) | ![Geode Auger top](previews/geode_auger-top.png) | ![Geode Auger bottom](previews/geode_auger-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Geode Auger texture](previews/geode_auger-texture.png) | ![Geode Auger icon](previews/geode_auger-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
