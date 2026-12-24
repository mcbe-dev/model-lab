# Duskcap Bun

A silent burrower with long, ivory-tipped ears. A Duskcap grows on its head like a hat and shades its single eye.

The first bun to hear a crystal fall drums three times on the basalt. Its stolen mushroom cap muffles the echo, so a Sentinel can tell which tunnel to open.

![Duskcap Bun 3d](previews/duskcap_bun-3d.png)

[Blockbench project](duskcap_bun.bbmodel) · [Individual add-on](duskcap_bun.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

106 cubes · 68 bones · 320×248 atlas · [32×32 gallery icon](duskcap_bun.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Duskcap Bun night](previews/duskcap_bun-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 19.8 s

![duskcap_bun full animation reel](previews/duskcap_bun-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/duskcap_bun-summon.gif) · 1.2 s · hold | [Idle](previews/duskcap_bun-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![duskcap_bun summon](previews/duskcap_bun-summon.gif) | ![duskcap_bun idle](previews/duskcap_bun-idle.gif) |

| [Walk](previews/duskcap_bun-walk.gif) · 0.8 s · loop | [Run](previews/duskcap_bun-run.gif) · 0.4 s · loop |
|:---:|:---:|
| ![duskcap_bun walk](previews/duskcap_bun-walk.gif) | ![duskcap_bun run](previews/duskcap_bun-run.gif) |

| [Jump](previews/duskcap_bun-jump.gif) · 0.5 s · hold | [Attack](previews/duskcap_bun-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![duskcap_bun jump](previews/duskcap_bun-jump.gif) | ![duskcap_bun attack](previews/duskcap_bun-attack.gif) |

| [Ranged](previews/duskcap_bun-ranged.gif) · 2.8 s · hold | [Hit](previews/duskcap_bun-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![duskcap_bun ranged](previews/duskcap_bun-ranged.gif) | ![duskcap_bun hit](previews/duskcap_bun-hit.gif) |

[Death](previews/duskcap_bun-death.gif) · 2.4 s · hold

![duskcap_bun death](previews/duskcap_bun-death.gif)

<!-- clips:end -->

## Combat and summoning

The ears fold back as the bun crouches, then spring upright on a bounding headbutt.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Spore bells** · The charges rise in staggered arcs and descend together across a broad front.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The front paws land one after the other. The long hind feet swing past them and land together, and the ears trail behind.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:duskcap_bun ~ ~ ~4
/event entity @e[type=modelling:duskcap_bun,c=1] modelling:attack
/event entity @e[type=modelling:duskcap_bun,c=1] modelling:ranged
/damage @e[type=modelling:duskcap_bun,c=1] 1
/event entity @e[type=modelling:duskcap_bun,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Duskcap Bun front](previews/duskcap_bun-front.png) | ![Duskcap Bun back](previews/duskcap_bun-back.png) | ![Duskcap Bun left](previews/duskcap_bun-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Duskcap Bun right](previews/duskcap_bun-right.png) | ![Duskcap Bun top](previews/duskcap_bun-top.png) | ![Duskcap Bun bottom](previews/duskcap_bun-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Duskcap Bun texture](previews/duskcap_bun-texture.png) | ![Duskcap Bun icon](previews/duskcap_bun-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
