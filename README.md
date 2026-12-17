# Bedrock 모델링과 텍스처 작업대

결과물마다 전용 디렉터리에 편집 원본, BP·RP, 검사 도구와 미리보기를 모은다. 제작 절차는 [저장소 스킬](.agents/skills/bedrock-art/SKILL.md)과 [텍스처 작업표](TEXTURES.md)를 따른다. 플립북과 움직이는 애니메이션은 previews/에 재생용 GIF도 함께 둔다.

## Tide Lantern

[3D 렌더](tide/previews/tide-3d.png) · [확대 텍스처](tide/previews/tide-uv.png) · [아이콘](tide/previews/tide-icon.png)<br>
[정면](tide/previews/tide-front.png) · [후면](tide/previews/tide-back.png) · [왼쪽](tide/previews/tide-left.png) · [오른쪽](tide/previews/tide-right.png) · [위](tide/previews/tide-top.png) · [아래](tide/previews/tide-bottom.png)

저장소 루트에서 `node tide/preview.mjs`로 현재 샘플의 Box UV 모델과 PNG를 렌더한다. 게임 캡처와 구분한다. 손 자세는 시점별 고정값이므로 재생할 동작은 없다.

[Tide Lantern 원본](tide/tide.bbmodel)을 Blockbench에서 열면 PNG가 함께 로드된다. 높이 15, 폭과 깊이 8인 랜턴으로 아이템과 전시용 엔티티 두 경로를 비교한다. 이름과 색은 연습용이다. 두 대상은 같은 그림을 쓰며 배치 기능이나 실제 광원은 없다.

| 확인할 모습 | 파일과 연결 |
| --- | --- |
| 인벤토리 | [BP 아이템](tide/BP/items/tide.json)의 `minecraft:icon` → [atlas.items](tide/RP/textures/item_texture.json)의 `modelling_tide` → [16×16 아이콘](tide/RP/textures/items/tide.png) |
| 손에 든 랜턴 | [어태처블](tide/RP/attachables/tide.json) → [장착 모델](tide/RP/models/entity/tide_held.geo.json) + [손 자세](tide/RP/animations/tide.animation.json) + [64×64 PNG](tide/RP/textures/entity/tide.png) |
| 월드에 소환한 랜턴 | [BP 엔티티](tide/BP/entities/tide.json) ↔ [RP 클라이언트 엔티티](tide/RP/entity/tide.entity.json) → [기본 모델](tide/RP/models/entity/tide.geo.json) + 같은 PNG |

## 제작 순서

1. **용도와 크기**를 먼저 정한다. 아이콘만 필요하면 첫 줄로 끝난다. 손에 장착한 모델은 인벤토리·바닥·액자의 3D 표시까지 보장하지 않는다. 그 범위가 필요하면 [위키의 블록 아이템 경로](https://github.com/mcbe-dev/wiki/blob/main/docs/guides/custom-items-3d.mdx)에서 `block_placer`, `replace_block_item`, `item_display_transforms`의 적용 조건을 따로 확인한다.
2. **Blockbench → Bedrock Model**에서 시작한다. 한 블록을 16단위로 보고 바닥 중앙을 원점으로 둔다. 정면과 측면에서 외곽선을 잡고 실제 두께가 필요한 곳만 큐브로 만든다. 같은 평면이 겹쳐 깜박이면 치수부터 조정한다. 리벳과 홈은 그림으로 처리한다.
3. **Outliner**에서 함께 움직이는 부품을 그룹으로 묶는다. 예제는 `base` 아래 `lens`와 `handle`이 있다. 손잡이는 힌지 [0,12,0]을 중심으로 시험 회전시켜 간섭을 본다. 본 이름은 고유하게 유지한다. 본을 바꾸면 애니메이션과 렌더 컨트롤러의 참조도 갱신한다.
4. **[텍스처 작업표](TEXTURES.md)**에 따라 UV를 확정한 뒤 채색한다. Edit에서 치수를 바꿨다면 Paint에서 뒤·밑면까지 다시 확인한다.
5. **저장과 내보내기**를 구분한다. 편집 원본은 `.bbmodel`로 저장하고 Bedrock Geometry와 PNG를 각각 RP 경로로 내보낸다. 원본의 내장 PNG와 RP 파일은 독립된 복사본이다. 기본 모델을 수정하면 장착 모델에도 같은 본과 UV를 반영하고 아래의 전용 루트를 유지한다. 아이콘은 별도로 다시 그린다.

## 두 가지 연결 방식

**손에 드는 아이템** — BP와 RP 어태처블의 ID는 `modelling:tide`로 맞춘다. 장착용 geometry는 `geometry.modelling.tide_held`로 구분한다. 포맷 1.16.0 이상에서 최상위 그룹 하나에 Edit Binding → Item Slot을 적용한다. JSON에서는 `binding`이 `q.item_slot_to_bone_name(c.item_slot)`인지 확인한다. 이 예제의 `grip_root` 아래에 `base`가 있다. 갑옷은 슬롯에 따라 머리·몸·팔다리 본을 따로 검토한다.

기본 `controller.render.item_default`용으로 default와 enchanted 재질·텍스처를 모두 선언했다. `scripts.animate`가 hold를 실행하며 `c.is_first_person`으로 시점을 나눈다. 위키의 활 자세를 시작값으로 사용했다. 손잡이가 손바닥에 오도록 위치를 한 축씩 조정하고 회전과 크기를 맞춘다. 발밑에 나오면 포맷과 바인딩, 사라지면 손 숨김 옵션·시야 밖 이동·컬링 범위를 확인한다.

**엔티티** — BP의 `entities/`와 RP의 `entity/`에서 ID를 `modelling:tide_display`로 맞춘다. BP는 소환·중력·충돌을, RP는 외형을 담당한다. 충돌 폭 0.5와 높이 0.94는 이 크기에 맞춘 예시다. `visible_bounds_*`는 렌더링 범위이므로 큰 동작이 있으면 동작 전체를 포함하도록 조정한다.

기본 렌더 컨트롤러는 클라이언트 정의의 Geometry.default, Texture.default, Material.default를 사용한다. 변형이 필요하면 RP/render_controllers에서 geometry는 문자열, textures는 배열, materials는 본별 대응으로 작성하고 클라이언트에 등록한다. 애니메이션은 Animate에서 본별 키프레임을 만들고 RP/animations로 내보낸다. 전체 ID를 클라이언트의 animations 별칭에 매핑하고 scripts.animate에서 호출한다. 대기·걷기 등 상태 전환이 복잡해지면 animation_controllers를 추가한다.

## 확인 절차

저장소 루트에서 Node.js 22 이상으로 `node tide/check.mjs`를 실행한다. 초기 샘플의 참조와 Box UV를 확인하는 검사다. 실제 렌더링은 별도로 확인한다.

테스트 월드에 BP와 RP를 함께 적용한다. manifest 최소 엔진은 예제 기준 1.21.90이다. 명령 사용이 가능한 월드에서 아래 두 대상을 따로 확인한다.

```mcfunction
/give @s modelling:tide
/summon modelling:tide_display ~ ~ ~2
```

- 핫바 원본 크기, 밝고 어두운 배경, 주손 1인칭과 3인칭 앞뒤, 휘두르기, 인벤토리 인형을 확인한다.
- 소환물의 바닥 접촉, 앞뒤와 밑면, 근거리와 원거리, 화면 가장자리에서 갑자기 사라지는지 본다.
- 콘텐츠 로그에서 첫 오류부터 고친다. 아이콘만 누락되면 아틀라스 키, 모델만 누락되면 geometry ID와 controller 별칭, 그림만 깨지면 경로와 UV를 추적한다.
- 기록에는 게임 버전, 기기, 그래픽 모드, 팩 순서, 시점, 스크린샷, 로그를 남긴다. 현재 샘플은 게임 실측 전이다.

## 조사 기준

[mcbe-dev/wiki의 조사 시점 코드](https://github.com/mcbe-dev/wiki/tree/f33270c11c80465aa6f17bc18611dd0faf977c3e/docs)에서 아래 문서를 참고했다. 위키의 특정 빌드 실측과 커뮤니티 제보는 버전별로 다시 확인한다. 샘플의 치수와 팔레트는 작업 예시다.

- [도구](https://github.com/mcbe-dev/wiki/blob/main/docs/tools/modeling.mdx) · [모델과 컬링](https://github.com/mcbe-dev/wiki/blob/main/docs/rendering/models-and-geometry.mdx) · [커스텀 엔티티](https://github.com/mcbe-dev/wiki/blob/main/docs/guides/custom-entity.mdx)
- [어태처블 실측과 제약](https://github.com/mcbe-dev/wiki/blob/main/docs/rendering/attachables-and-items.mdx) · [Microsoft 장착 방식](https://learn.microsoft.com/en-us/minecraft/creator/documents/attachables?view=minecraft-bedrock-stable)
- [렌더 컨트롤러](https://github.com/mcbe-dev/wiki/blob/main/docs/rendering/render-controllers.mdx) · [애니메이션](https://github.com/mcbe-dev/wiki/blob/main/docs/rendering/animations-and-controllers.mdx)
