# Shardback

A squat tortoise carrying a garden of amethyst on a tiled shell.

It sleeps under a Skitter shelf until a loose crystal takes root in its shell. When the crystal starts to hum, the long walk to the Eye Reliquary begins.

![Shardback 3d](previews/shardback-3d.png)

[Blockbench project](shardback.bbmodel) · [Individual add-on](shardback.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

28 cubes · 10 bones · 128×128 atlas · [32×32 gallery icon](shardback.png)

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 13.45 s

![shardback full animation reel](previews/shardback-all.gif)

summon → idle → walk ×2 → run ×3 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/shardback-summon.gif) · 1.2 s · once | [Idle](previews/shardback-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![shardback summon](previews/shardback-summon.gif) | ![shardback idle](previews/shardback-idle.gif) |

| [Walk](previews/shardback-walk.gif) · 1.2 s · loop | [Run](previews/shardback-run.gif) · 0.8 s · loop |
|:---:|:---:|
| ![shardback walk](previews/shardback-walk.gif) | ![shardback run](previews/shardback-run.gif) |

| [Attack](previews/shardback-attack.gif) · 1.6 s · once | [Hit](previews/shardback-hit.gif) · 0.5 s · once |
|:---:|:---:|
| ![shardback attack](previews/shardback-attack.gif) | ![shardback hit](previews/shardback-hit.gif) |

[Death](previews/shardback-death.gif) · 0.95 s · hold

![shardback death](previews/shardback-death.gif)

<!-- clips:end -->

## Combat and summoning

The head tucks inside the shell before a low shoulder charge.

The dying eye flashes, cracks and loses its light before the body gives way. A rotating rift opens under the creature. It rises through the surface at full size and sinks back into the rift on death. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal.

## Movement

The feet alternate in diagonal pairs. A shorter stride keeps the heavy shell nearly level at speed.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Open the project in Blockbench and select Animate to inspect each clip. The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:shardback ~ ~ ~4
/event entity @e[type=modelling:shardback,c=1] modelling:attack
/damage @e[type=modelling:shardback,c=1] 1
```

Run one command at a time. The attack plays on request. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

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
