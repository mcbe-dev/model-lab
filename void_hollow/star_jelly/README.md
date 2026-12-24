# Star Jelly

A drifting jellyfish that carries a small night sky in its bell. Eight scalloped lappets open and close around four frilled arms and six glowing streamers.

Star Jellies rose out of the hollow the night the star fell. They drift where the old island once floated and pulse in time with the Eye Reliquary.

![Star Jelly 3d](previews/star_jelly-3d.png)

[Blockbench project](star_jelly.bbmodel) · [Individual add-on](star_jelly.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

108 cubes · 85 bones · 256×256 atlas · [32×32 gallery icon](star_jelly.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Star Jelly night](previews/star_jelly-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 17.8 s

![star_jelly full animation reel](previews/star_jelly-all.gif)

summon → idle → fly ×2 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/star_jelly-summon.gif) · 1.2 s · hold | [Idle](previews/star_jelly-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![star_jelly summon](previews/star_jelly-summon.gif) | ![star_jelly idle](previews/star_jelly-idle.gif) |

| [Fly](previews/star_jelly-fly.gif) · 1.6 s · loop | [Attack](previews/star_jelly-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![star_jelly fly](previews/star_jelly-fly.gif) | ![star_jelly attack](previews/star_jelly-attack.gif) |

| [Ranged](previews/star_jelly-ranged.gif) · 2.8 s · hold | [Hit](previews/star_jelly-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![star_jelly ranged](previews/star_jelly-ranged.gif) | ![star_jelly hit](previews/star_jelly-hit.gif) |

[Death](previews/star_jelly-death.gif) · 2.4 s · hold

![star_jelly death](previews/star_jelly-death.gif)

<!-- clips:end -->

## Combat and summoning

The bell squeezes shut and rises, then darts forward and cracks its streamers like a whip.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Star rain** · The charges rise in staggered arcs and descend together across a broad front.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A quick squeeze lifts the bell and a slow drift lets it sink. The streamers follow each pulse from root to tip.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:star_jelly ~ ~ ~4
/event entity @e[type=modelling:star_jelly,c=1] modelling:attack
/event entity @e[type=modelling:star_jelly,c=1] modelling:ranged
/damage @e[type=modelling:star_jelly,c=1] 1
/event entity @e[type=modelling:star_jelly,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Star Jelly front](previews/star_jelly-front.png) | ![Star Jelly back](previews/star_jelly-back.png) | ![Star Jelly left](previews/star_jelly-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Star Jelly right](previews/star_jelly-right.png) | ![Star Jelly top](previews/star_jelly-top.png) | ![Star Jelly bottom](previews/star_jelly-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Star Jelly texture](previews/star_jelly-texture.png) | ![Star Jelly icon](previews/star_jelly-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
