# Shardback

A squat tortoise carrying a garden of amethyst on a tiled shell.

It sleeps under a Skitter shelf until a loose crystal takes root in its shell. When the crystal starts to hum, the long walk to the Eye Reliquary begins.

![Shardback 3d](previews/shardback-3d.png)

[Blockbench project](shardback.bbmodel) · [Individual add-on](shardback.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

150 cubes · 54 bones · 256×256 atlas · [32×32 gallery icon](shardback.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Shardback night](previews/shardback-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 8 clips

### All animations · 20.15 s

![shardback full animation reel](previews/shardback-all.gif)

summon → idle → walk ×2 → run ×3 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/shardback-summon.gif) · 1.2 s · hold | [Idle](previews/shardback-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![shardback summon](previews/shardback-summon.gif) | ![shardback idle](previews/shardback-idle.gif) |

| [Walk](previews/shardback-walk.gif) · 1.5 s · loop | [Run](previews/shardback-run.gif) · 0.8 s · loop |
|:---:|:---:|
| ![shardback walk](previews/shardback-walk.gif) | ![shardback run](previews/shardback-run.gif) |

| [Attack](previews/shardback-attack.gif) · 2.5 s · hold | [Ranged](previews/shardback-ranged.gif) · 2.8 s · hold |
|:---:|:---:|
| ![shardback attack](previews/shardback-attack.gif) | ![shardback ranged](previews/shardback-ranged.gif) |

| [Hit](previews/shardback-hit.gif) · 0.5 s · hold | [Death](previews/shardback-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![shardback hit](previews/shardback-hit.gif) | ![shardback death](previews/shardback-death.gif) |

<!-- clips:end -->

## Combat and summoning

The head tucks inside the shell before a low shoulder charge.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Crystal volley** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

One foot after another carries the heavy shell. In a hurry the feet pair up diagonally and the shell stays nearly level.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:shardback ~ ~ ~4
/event entity @e[type=modelling:shardback,c=1] modelling:attack
/event entity @e[type=modelling:shardback,c=1] modelling:ranged
/damage @e[type=modelling:shardback,c=1] 1
/event entity @e[type=modelling:shardback,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Shardback front](previews/shardback-front.png) | ![Shardback back](previews/shardback-back.png) | ![Shardback left](previews/shardback-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Shardback right](previews/shardback-right.png) | ![Shardback top](previews/shardback-top.png) | ![Shardback bottom](previews/shardback-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Shardback texture](previews/shardback-texture.png) | ![Shardback icon](previews/shardback-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
