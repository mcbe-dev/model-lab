# Shard Crow

A clever, swaggering crow of basalt feathers. A mohawk of three leaning crystal shards stands above its single eye and its strong dagger beak.

Crows pick loose shards out of the old basalt walls and stack them on the columns. Owlets complain about the noise, but the stacks mark every safe path home.

![Shard Crow 3d](previews/shard_crow-3d.png)

[Blockbench project](shard_crow.bbmodel) · [Individual add-on](shard_crow.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

111 cubes · 74 bones · 256×256 atlas · [32×32 gallery icon](shard_crow.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Shard Crow night](previews/shard_crow-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.85 s

![shard_crow full animation reel](previews/shard_crow-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/shard_crow-summon.gif) · 1.2 s · hold | [Idle](previews/shard_crow-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![shard_crow summon](previews/shard_crow-summon.gif) | ![shard_crow idle](previews/shard_crow-idle.gif) |

| [Walk](previews/shard_crow-walk.gif) · 0.9 s · loop | [Run](previews/shard_crow-run.gif) · 0.55 s · loop |
|:---:|:---:|
| ![shard_crow walk](previews/shard_crow-walk.gif) | ![shard_crow run](previews/shard_crow-run.gif) |

| [Jump](previews/shard_crow-jump.gif) · 0.5 s · hold | [Attack](previews/shard_crow-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![shard_crow jump](previews/shard_crow-jump.gif) | ![shard_crow attack](previews/shard_crow-attack.gif) |

| [Ranged](previews/shard_crow-ranged.gif) · 2.8 s · hold | [Hit](previews/shard_crow-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![shard_crow ranged](previews/shard_crow-ranged.gif) | ![shard_crow hit](previews/shard_crow-hit.gif) |

[Death](previews/shard_crow-death.gif) · 2.4 s · hold

![shard_crow death](previews/shard_crow-death.gif)

<!-- clips:end -->

## Combat and summoning

The crow hops twice, throws its wings high and stabs down with the dagger beak.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Shard caw** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A proud two-legged strut. The head stays still while a foot is planted and then thrusts forward. It hurries in two-footed hops with half-open wings.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:shard_crow ~ ~ ~4
/event entity @e[type=modelling:shard_crow,c=1] modelling:attack
/event entity @e[type=modelling:shard_crow,c=1] modelling:ranged
/damage @e[type=modelling:shard_crow,c=1] 1
/event entity @e[type=modelling:shard_crow,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Shard Crow front](previews/shard_crow-front.png) | ![Shard Crow back](previews/shard_crow-back.png) | ![Shard Crow left](previews/shard_crow-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Shard Crow right](previews/shard_crow-right.png) | ![Shard Crow top](previews/shard_crow-top.png) | ![Shard Crow bottom](previews/shard_crow-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Shard Crow texture](previews/shard_crow-texture.png) | ![Shard Crow icon](previews/shard_crow-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
