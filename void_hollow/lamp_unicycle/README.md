# Lamp Unicycle

A basalt stove box balanced on one big enamel wheel. Two caged lanterns swing from its side arms and help it stay upright.

A unicycle carries two lit lanterns along the narrowest garden wall. They hardly sway, even when the lynx walks the same wall.

![Lamp Unicycle 3d](previews/lamp_unicycle-3d.png)

[Blockbench project](lamp_unicycle.bbmodel) · [Individual add-on](lamp_unicycle.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

133 cubes · 58 bones · 256×256 atlas · [32×32 gallery icon](lamp_unicycle.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Lamp Unicycle night](previews/lamp_unicycle-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 19.5 s

![lamp_unicycle full animation reel](previews/lamp_unicycle-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/lamp_unicycle-summon.gif) · 1.2 s · hold | [Idle](previews/lamp_unicycle-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![lamp_unicycle summon](previews/lamp_unicycle-summon.gif) | ![lamp_unicycle idle](previews/lamp_unicycle-idle.gif) |

| [Walk](previews/lamp_unicycle-walk.gif) · 0.8 s · loop | [Run](previews/lamp_unicycle-run.gif) · 0.5 s · loop |
|:---:|:---:|
| ![lamp_unicycle walk](previews/lamp_unicycle-walk.gif) | ![lamp_unicycle run](previews/lamp_unicycle-run.gif) |

| [Jump](previews/lamp_unicycle-jump.gif) · 0.5 s · hold | [Attack](previews/lamp_unicycle-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![lamp_unicycle jump](previews/lamp_unicycle-jump.gif) | ![lamp_unicycle attack](previews/lamp_unicycle-attack.gif) |

| [Ranged](previews/lamp_unicycle-ranged.gif) · 2.8 s · hold | [Hit](previews/lamp_unicycle-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lamp_unicycle ranged](previews/lamp_unicycle-ranged.gif) | ![lamp_unicycle hit](previews/lamp_unicycle-hit.gif) |

[Death](previews/lamp_unicycle-death.gif) · 2.4 s · hold

![lamp_unicycle death](previews/lamp_unicycle-death.gif)

<!-- clips:end -->

## Combat and summoning

The unicycle rocks back on its wheel and headbutts the target with its bezel. Then the wheel runs after the head to catch it.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Lamp beam** · Three rings align and channel a violet beam through the eye.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

It pedals forward on the single wheel and leans into the ride while the lanterns trail behind.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:lamp_unicycle ~ ~ ~4
/event entity @e[type=modelling:lamp_unicycle,c=1] modelling:attack
/event entity @e[type=modelling:lamp_unicycle,c=1] modelling:ranged
/damage @e[type=modelling:lamp_unicycle,c=1] 1
/event entity @e[type=modelling:lamp_unicycle,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lamp Unicycle front](previews/lamp_unicycle-front.png) | ![Lamp Unicycle back](previews/lamp_unicycle-back.png) | ![Lamp Unicycle left](previews/lamp_unicycle-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Lamp Unicycle right](previews/lamp_unicycle-right.png) | ![Lamp Unicycle top](previews/lamp_unicycle-top.png) | ![Lamp Unicycle bottom](previews/lamp_unicycle-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Lamp Unicycle texture](previews/lamp_unicycle-texture.png) | ![Lamp Unicycle icon](previews/lamp_unicycle-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
