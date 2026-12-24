# Moon Owlet

A small owl with an obsidian mask, ivory-tipped ear tufts and a single violet eye.

From the highest basalt column, the owlet listens for the note missing from the shrine. When a Shardback arrives with the right crystal, it calls Starfin down.

![Moon Owlet 3d](previews/moon_owlet-3d.png)

[Blockbench project](moon_owlet.bbmodel) · [Individual add-on](moon_owlet.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

112 cubes · 59 bones · 256×256 atlas · [32×32 gallery icon](moon_owlet.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Moon Owlet night](previews/moon_owlet-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 17 s

![moon_owlet full animation reel](previews/moon_owlet-all.gif)

summon → idle → fly ×4 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/moon_owlet-summon.gif) · 1.2 s · hold | [Idle](previews/moon_owlet-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![moon_owlet summon](previews/moon_owlet-summon.gif) | ![moon_owlet idle](previews/moon_owlet-idle.gif) |

| [Fly](previews/moon_owlet-fly.gif) · 0.6 s · loop | [Attack](previews/moon_owlet-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![moon_owlet fly](previews/moon_owlet-fly.gif) | ![moon_owlet attack](previews/moon_owlet-attack.gif) |

| [Ranged](previews/moon_owlet-ranged.gif) · 2.8 s · hold | [Hit](previews/moon_owlet-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![moon_owlet ranged](previews/moon_owlet-ranged.gif) | ![moon_owlet hit](previews/moon_owlet-hit.gif) |

[Death](previews/moon_owlet-death.gif) · 2.4 s · hold

![moon_owlet death](previews/moon_owlet-death.gif)

<!-- clips:end -->

## Combat and summoning

The owlet lifts its wings, extends its talons and dives feet first.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Moon needles** · Paired bolts curve apart and converge in front of the caster.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The wings sweep from the shoulders, with a slow upstroke and a quick downstroke.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:moon_owlet ~ ~ ~4
/event entity @e[type=modelling:moon_owlet,c=1] modelling:attack
/event entity @e[type=modelling:moon_owlet,c=1] modelling:ranged
/damage @e[type=modelling:moon_owlet,c=1] 1
/event entity @e[type=modelling:moon_owlet,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Moon Owlet front](previews/moon_owlet-front.png) | ![Moon Owlet back](previews/moon_owlet-back.png) | ![Moon Owlet left](previews/moon_owlet-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Moon Owlet right](previews/moon_owlet-right.png) | ![Moon Owlet top](previews/moon_owlet-top.png) | ![Moon Owlet bottom](previews/moon_owlet-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Moon Owlet texture](previews/moon_owlet-texture.png) | ![Moon Owlet icon](previews/moon_owlet-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
