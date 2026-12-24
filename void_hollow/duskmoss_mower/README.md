# Duskmoss Mower

A low basalt reel mower that trims the duskmoss terraces. Its helical reel turns in front of the eye and the clippings fill a slatted catcher with a hinged lid.

The mowers keep the duskmoss short on the terraces so the buns can find dropped shards. Kits ride in the catcher when nobody is looking.

![Duskmoss Mower 3d](previews/duskmoss_mower-3d.png)

[Blockbench project](duskmoss_mower.bbmodel) · [Individual add-on](duskmoss_mower.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

154 cubes · 56 bones · 256×256 atlas · [32×32 gallery icon](duskmoss_mower.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Duskmoss Mower night](previews/duskmoss_mower-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 19.5 s

![duskmoss_mower full animation reel](previews/duskmoss_mower-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/duskmoss_mower-summon.gif) · 1.2 s · hold | [Idle](previews/duskmoss_mower-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![duskmoss_mower summon](previews/duskmoss_mower-summon.gif) | ![duskmoss_mower idle](previews/duskmoss_mower-idle.gif) |

| [Walk](previews/duskmoss_mower-walk.gif) · 0.8 s · loop | [Run](previews/duskmoss_mower-run.gif) · 0.5 s · loop |
|:---:|:---:|
| ![duskmoss_mower walk](previews/duskmoss_mower-walk.gif) | ![duskmoss_mower run](previews/duskmoss_mower-run.gif) |

| [Jump](previews/duskmoss_mower-jump.gif) · 0.5 s · hold | [Attack](previews/duskmoss_mower-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![duskmoss_mower jump](previews/duskmoss_mower-jump.gif) | ![duskmoss_mower attack](previews/duskmoss_mower-attack.gif) |

| [Ranged](previews/duskmoss_mower-ranged.gif) · 2.8 s · hold | [Hit](previews/duskmoss_mower-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![duskmoss_mower ranged](previews/duskmoss_mower-ranged.gif) | ![duskmoss_mower hit](previews/duskmoss_mower-hit.gif) |

[Death](previews/duskmoss_mower-death.gif) · 2.4 s · hold

![duskmoss_mower death](previews/duskmoss_mower-death.gif)

<!-- clips:end -->

## Combat and summoning

The mower rolls back, lunges onto its front roller until the tail kicks up, then drops and chews forward in three bites.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Clipping spray** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

It rolls on two big wheels with a steady frame while the reel churns in front. Small bumps reach only the roller, the handle and the lid.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:duskmoss_mower ~ ~ ~4
/event entity @e[type=modelling:duskmoss_mower,c=1] modelling:attack
/event entity @e[type=modelling:duskmoss_mower,c=1] modelling:ranged
/damage @e[type=modelling:duskmoss_mower,c=1] 1
/event entity @e[type=modelling:duskmoss_mower,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Duskmoss Mower front](previews/duskmoss_mower-front.png) | ![Duskmoss Mower back](previews/duskmoss_mower-back.png) | ![Duskmoss Mower left](previews/duskmoss_mower-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Duskmoss Mower right](previews/duskmoss_mower-right.png) | ![Duskmoss Mower top](previews/duskmoss_mower-top.png) | ![Duskmoss Mower bottom](previews/duskmoss_mower-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Duskmoss Mower texture](previews/duskmoss_mower-texture.png) | ![Duskmoss Mower icon](previews/duskmoss_mower-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
