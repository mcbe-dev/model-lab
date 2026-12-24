# Eclipse Lynx

A silent lynx with tall tufted ears, a wide forked cheek ruff and dark rosettes on a basalt coat. A thin moon glows on its brow, and it stalks the garden walls at dusk.

The lynx walks the top of the garden walls and never misses a step. Bats leave the ledges when its ear tufts twitch.

![Eclipse Lynx 3d](previews/eclipse_lynx-3d.png)

[Blockbench project](eclipse_lynx.bbmodel) · [Individual add-on](eclipse_lynx.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

124 cubes · 74 bones · 256×256 atlas · [32×32 gallery icon](eclipse_lynx.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Eclipse Lynx night](previews/eclipse_lynx-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.2 s

![eclipse_lynx full animation reel](previews/eclipse_lynx-all.gif)

summon → idle → walk ×2 → run ×4 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/eclipse_lynx-summon.gif) · 1.2 s · hold | [Idle](previews/eclipse_lynx-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![eclipse_lynx summon](previews/eclipse_lynx-summon.gif) | ![eclipse_lynx idle](previews/eclipse_lynx-idle.gif) |

| [Walk](previews/eclipse_lynx-walk.gif) · 1.2 s · loop | [Run](previews/eclipse_lynx-run.gif) · 0.6 s · loop |
|:---:|:---:|
| ![eclipse_lynx walk](previews/eclipse_lynx-walk.gif) | ![eclipse_lynx run](previews/eclipse_lynx-run.gif) |

| [Jump](previews/eclipse_lynx-jump.gif) · 0.5 s · hold | [Attack](previews/eclipse_lynx-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![eclipse_lynx jump](previews/eclipse_lynx-jump.gif) | ![eclipse_lynx attack](previews/eclipse_lynx-attack.gif) |

| [Ranged](previews/eclipse_lynx-ranged.gif) · 2.8 s · hold | [Hit](previews/eclipse_lynx-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![eclipse_lynx ranged](previews/eclipse_lynx-ranged.gif) | ![eclipse_lynx hit](previews/eclipse_lynx-hit.gif) |

[Death](previews/eclipse_lynx-death.gif) · 2.4 s · hold

![eclipse_lynx death](previews/eclipse_lynx-death.gif)

<!-- clips:end -->

## Combat and summoning

The lynx crouches, wiggles its haunches three times and pounces in a high arc. Both forepaws slam down and rake back before it hops home.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Dusk claws** · Paired bolts curve apart and converge in front of the caster.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A low stalking walk with rolling shoulder blades and a perfectly level head. At speed the spine bends and stretches in long bounds.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:eclipse_lynx ~ ~ ~4
/event entity @e[type=modelling:eclipse_lynx,c=1] modelling:attack
/event entity @e[type=modelling:eclipse_lynx,c=1] modelling:ranged
/damage @e[type=modelling:eclipse_lynx,c=1] 1
/event entity @e[type=modelling:eclipse_lynx,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Eclipse Lynx front](previews/eclipse_lynx-front.png) | ![Eclipse Lynx back](previews/eclipse_lynx-back.png) | ![Eclipse Lynx left](previews/eclipse_lynx-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Eclipse Lynx right](previews/eclipse_lynx-right.png) | ![Eclipse Lynx top](previews/eclipse_lynx-top.png) | ![Eclipse Lynx bottom](previews/eclipse_lynx-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Eclipse Lynx texture](previews/eclipse_lynx-texture.png) | ![Eclipse Lynx icon](previews/eclipse_lynx-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
