# SkyGear Sieve

Three frame finishes share one footprint and one server-driven fill sequence. A tied oak frame marks the hand sieve. A bronze drive ring identifies the automatic sieve. The magic sieve carries a violet stone in a gold setting.

![Hand sieve](previews/skygear_sieve-3d.png)

## Preview key

Each motion preview cycles through gravel, sand, dirt, dust, red sand, soul sand, crushed deepslate, crushed netherrack, crushed blackstone and crushed end stone. Each pass displays the actual eight load heights and then the empty mesh. The 150 ms steps and longer endpoint holds are for inspection. Server progress controls timing in play. Five vanilla materials use illustrative swatches in the GIFs. The server resolves their terrain keys from the player's pack.

The mesh previews begin with the bare frame and then show string, flint, iron, gold, diamond and netherite. A fitted mesh is independent of frame type. Each editable project opens with one sample mesh. Enable just one content group to inspect its dust placeholder.

## Mesh materials

All six samples use the same hand sieve, camera and lighting. All six inventory icons use the stepped corners and notched edges of the diamond mesh in their own material colors. The installed mesh uses one 14 × 14 plane at Y = 9.75, a quarter unit below the active fill. Its two faces share the same 96 opaque texels, with the underside aligned to the top. The openings stay transparent.

| Material | Item | Installed texture | Fitted to the hand sieve |
| --- | :---: | :---: | :---: |
| Twisted ivory thread | ![string icon](previews/mesh-string-icon.png) | ![string texture](previews/mesh-string-texture.png) | ![string 3d](previews/mesh-string-3d.png) |
| Chipped blue-grey flint | ![flint icon](previews/mesh-flint-icon.png) | ![flint texture](previews/mesh-flint-texture.png) | ![flint 3d](previews/mesh-flint-3d.png) |
| Riveted iron with a cool reflection | ![iron icon](previews/mesh-iron-icon.png) | ![iron texture](previews/mesh-iron-texture.png) | ![iron 3d](previews/mesh-iron-3d.png) |
| Polished gold with amber shadows | ![gold icon](previews/mesh-gold-icon.png) | ![gold texture](previews/mesh-gold-texture.png) | ![gold 3d](previews/mesh-gold-3d.png) |
| Mint and cyan diamond facets | ![diamond icon](previews/mesh-diamond-icon.png) | ![diamond texture](previews/mesh-diamond-texture.png) | ![diamond 3d](previews/mesh-diamond-3d.png) |
| Dark netherite with copper pins | ![netherite icon](previews/mesh-netherite-icon.png) | ![netherite texture](previews/mesh-netherite-texture.png) | ![netherite 3d](previews/mesh-netherite-3d.png) |

![Mesh inventory icons](previews/mesh-icons.gif)

## [Hand sieve](skygear_sieve.bbmodel)

| All loads | Mesh selection | Frame texture |
| --- | --- | --- |
| ![Hand all](previews/skygear_sieve-all.gif) | ![Hand meshes](previews/skygear_sieve-meshes.gif) | ![Hand texture](previews/skygear_sieve-texture.png) |

| front | back | left |
| --- | --- | --- |
| ![Hand front](previews/skygear_sieve-front.png) | ![Hand back](previews/skygear_sieve-back.png) | ![Hand left](previews/skygear_sieve-left.png) |

| right | top | bottom |
| --- | --- | --- |
| ![Hand right](previews/skygear_sieve-right.png) | ![Hand top](previews/skygear_sieve-top.png) | ![Hand bottom](previews/skygear_sieve-bottom.png) |

## [Automatic sieve](skygear_auto_sieve.bbmodel)

![Automatic 3d](previews/skygear_auto_sieve-3d.png)

| All loads | Mesh selection | Frame texture |
| --- | --- | --- |
| ![Automatic all](previews/skygear_auto_sieve-all.gif) | ![Automatic meshes](previews/skygear_auto_sieve-meshes.gif) | ![Automatic texture](previews/skygear_auto_sieve-texture.png) |

| front | back | left |
| --- | --- | --- |
| ![Automatic front](previews/skygear_auto_sieve-front.png) | ![Automatic back](previews/skygear_auto_sieve-back.png) | ![Automatic left](previews/skygear_auto_sieve-left.png) |

| right | top | bottom |
| --- | --- | --- |
| ![Automatic right](previews/skygear_auto_sieve-right.png) | ![Automatic top](previews/skygear_auto_sieve-top.png) | ![Automatic bottom](previews/skygear_auto_sieve-bottom.png) |

## [Magic sieve](skygear_magic_sieve.bbmodel)

![Magic 3d](previews/skygear_magic_sieve-3d.png)

| All loads | Mesh selection | Frame texture |
| --- | --- | --- |
| ![Magic all](previews/skygear_magic_sieve-all.gif) | ![Magic meshes](previews/skygear_magic_sieve-meshes.gif) | ![Magic texture](previews/skygear_magic_sieve-texture.png) |

| front | back | left |
| --- | --- | --- |
| ![Magic front](previews/skygear_magic_sieve-front.png) | ![Magic back](previews/skygear_magic_sieve-back.png) | ![Magic left](previews/skygear_magic_sieve-left.png) |

| right | top | bottom |
| --- | --- | --- |
| ![Magic right](previews/skygear_magic_sieve-right.png) | ![Magic top](previews/skygear_magic_sieve-top.png) | ![Magic bottom](previews/skygear_magic_sieve-bottom.png) |

## Integration and checks

Use the [SkyGear patch](skygear-sieve.patch) with SkyGear dev at 1ab67566. Run git apply --check first. The [shared geometry](RP/models/blocks/sieve.geo.json) uses the original mesh and content bindings. The patch includes the generator, frame and mesh PNGs, atlas mappings and regression test. The block requires the SkyGear server.

Run python build.py with the absolute path to the revised SkyGear checkout using Pillow and NumPy. The [exporter](build.py) overwrites the editable snapshots and previews. The generator in SkyGear is authoritative. The grid layout and load heights follow [Ex Nihilo Fabrico](ExNihiloFabrico-MIT.txt).

Offline checks cover the eight height groups, embedded textures, UV bounds, gallery timing and 487 states per kind. Blockbench import, inventory shading, adjacent placement and live client playback remain unverified.
