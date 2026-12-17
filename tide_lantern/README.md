# Tide Lantern

황동 테와 짙은 청록색 뚜껑 사이로 밝은 민트색 렌즈가 보이는 랜턴입니다. 손에 들거나 전시용 엔티티로 소환할 수 있습니다. 블록 배치와 주변을 밝히는 기능은 없습니다.

![Tide Lantern 사선 3D 렌더](previews/tide-3d.png)

**폭 8 × 높이 15 × 깊이 8** · 큐브 11개 · [Blockbench 원본](tide.bbmodel) · [BP](BP/) · [RP](RP/)

## 여섯 방향에서 본 모습

| 정면 | 후면 | 왼쪽 |
|:---:|:---:|:---:|
| ![정면](previews/tide-front.png) | ![후면](previews/tide-back.png) | ![왼쪽](previews/tide-left.png) |
| **오른쪽** | **위** | **아래** |
| ![오른쪽](previews/tide-right.png) | ![위](previews/tide-top.png) | ![아래](previews/tide-bottom.png) |

## 텍스처와 아이콘

| 모델 텍스처 · 64×64 | 인벤토리 아이콘 · 16×16 |
|:---:|:---:|
| ![UV 사용 영역 확대](previews/tide-uv.png) | ![아이콘 확대](previews/tide-icon.png) |

## 월드에서 확인하기

테스트 월드에 BP와 RP를 함께 적용하고 명령어를 활성화합니다. 첫 명령은 아이템을 지급하고 두 번째 명령은 전시용 랜턴을 소환합니다.

```mcfunction
/give @s modelling:tide
/summon modelling:tide_display ~ ~ ~2
```

1인칭과 3인칭에서 각각 고정된 손 자세를 사용합니다. 위 이미지는 모델과 PNG로 생성한 오프라인 렌더이며 게임 내 동작은 아직 확인하지 않았습니다.

## 파일 연결

| 확인할 모습 | 파일과 연결 |
| --- | --- |
| 인벤토리 | [BP 아이템](BP/items/tide.json)의 `minecraft:icon` → [atlas.items](RP/textures/item_texture.json)의 `modelling_tide` → [16×16 아이콘](RP/textures/items/tide.png) |
| 손에 든 랜턴 | [어태처블](RP/attachables/tide.json) → [장착 모델](RP/models/entity/tide_held.geo.json) + [손 자세](RP/animations/tide.animation.json) + [64×64 PNG](RP/textures/entity/tide.png) |
| 월드에 소환한 랜턴 | [BP 엔티티](BP/entities/tide.json) ↔ [RP 클라이언트 엔티티](RP/entity/tide.entity.json) → [기본 모델](RP/models/entity/tide.geo.json) + 같은 PNG |

이 디렉터리에서 Node.js 22 이상으로 `node check.mjs`를 실행하면 팩 참조와 UV를 검사합니다. `node preview.mjs`로 미리보기를 다시 생성할 수 있습니다.

[제작 가이드](../README.md) · [UV 배치와 팔레트](../TEXTURES.md)
