# 스타일 05 · 멍멍상회 (PLAYFUL COPY) — 굵은 남색 테두리, 삐뚤게 붙인 스티커, 손글씨 한마디

원본 주소: https://runday.irumai.kr/261128/examples/05-playful-copy-pet.html
공용 CSS: https://runday.irumai.kr/261128/examples/shop.css (담기 알림·하단 구매 바·챗 창·블로그 카드. 색과 모서리는 페이지의 `--c-*` 변수로 받는다)

## 한 줄 인상

모든 상자에 남색 3px 테두리를 두르고, 크게 둥글린 뒤 1~2도씩 삐뚤게 기울여 종이 스티커를 붙인 것처럼 보이게 한다.
그림자는 흐림 없이 옆으로 밀린 단색 블록(`10px 10px 0`)이고, 색은 크림·남색·하늘·빨강·노랑 다섯 가지를 면으로 크게 쓴다.
둥근 제목 글꼴 옆에 빨간 손글씨로 농담 한마디를 덧붙이는 것이 이 스타일의 핵심이다.

## 색

| 역할 | hex | 어디에 쓰나 |
|---|---|---|
| 바탕 `--bg` | `#F3EFE4` | 페이지·헤더, 옵션 카드, 구매 상자, 단계 카드, 태그 바탕, 남색 면 위 글자, `theme-color` |
| 글자·테두리 `--navy` | `#14245C` | 모든 글자, 모든 3px 테두리와 단색 그림자, 주 버튼·장바구니 알약·푸터·약속 띠 바탕 |
| 하늘 `--sky` | `#A9CBF2` | 히어로 사진 칸 바탕, 구매 섹션 바탕, 제목 낱말 밑 형광펜, 번호 동그라미, 표 머리글, 푸터 소제목 |
| 빨강 `--red` | `#E8492F` | 손글씨 메모, 제목 속 강조 낱말, 흐르는 띠 바탕, 배지, 별점, 배합 막대, 떠 있는 상담 버튼, 열린 FAQ의 `−` |
| 노랑 `--yel` | `#FFD84D` | 선택된 옵션, "추천" 카드, 배송 안내 상자, 사진 캡션 스티커, 평점 막대, 블로그 섹션 바탕, 약속 띠 제목 |
| 흰 면 | `#fff` | 섹션 위에 올린 카드(후기·숫자·FAQ·목록), 일부 섹션 바탕, 수량 버튼 |
| 옅은 노랑 | `#FFF6CC` | 표에서 강조할 행·열 |
| 흐린 남색 | `#5A6488` / `#4A5480` / `#8891B0` | 후기 부가 정보·비교표 상대 열 / 작은 설명 / 취소선 글자 |
| 아바타 면 | `#FFD84D` `#A9CBF2` `#F7B7A8` | 후기 아바타 동그라미를 번갈아 칠한다 |

## 서체

불러오기(순서 그대로 `<head>`에):
```html
<link href="https://fonts.googleapis.com/css2?family=Jua&family=Gaegu:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
```
- 기본: `body{font-family:"Pretendard Variable",sans-serif;-webkit-font-smoothing:antialiased}`. 문단은 `word-break:keep-all`.
- 역할 셋: `"Jua"`(제목·숫자·버튼·내비, 항상 `font-weight:400`) / `"Gaegu",cursive` 700(빨간 손글씨 메모) / Pretendard(설명 문단).
- 제목(h1): Jua `clamp(60px,7vw,108px)`, 행간 `1.04`, 자간 `-.03em`.
- 섹션 제목(h2): Jua `clamp(40px,4.6vw,68px)`, 행간 `1.1`, 자간 `-.02em`. 낱말 하나를 빨강으로.
- 머리말(kicker): Gaegu 700 `24px` 빨강, h2 위에 한 줄(`margin-bottom:10px`).
- 소제목(h3): Jua `28px`(상자 제목) / `23px`·`22px`·`21px`(카드 제목). 특징 3칸 제목 `34px`, 옵션 이름 `25px`, FAQ 질문 `21px`.
- 본문: 히어로·리드 문단 `18px`/`1.75`(최대 폭 `560px`/`640px`), 일반 `16px`/`1.7~1.75`, 카드 안 `15px`·`14.5px`/`1.7`, 푸터 `14px`/`1.9`.
- 작은 글씨: 후기 부가 정보 `13px`, 칩 `12.5px`, 손글씨 한마디는 Gaegu 700 `17px`~`25px`(배지 17, 스티커 18~22, 히어로 메모 25).
- 숫자·가격: 통계 Jua `clamp(46px,4.4vw,64px)` 행간 `1` 자간 `-.02em`(단위는 `.42em`) / 평점 `84px` 행간 `1`(분모 `28px`) / 합계 `46px` / 옵션 가격 `25px` / 수량 `26px` / 묶음 가격 `18px`(취소선은 Pretendard `14px` `#8891B0`).
- 로고 Jua `32px`(앞에 36px 아이콘, 간격 `10px`), 내비 Jua `18px`. 푸터 워드마크 Jua `clamp(60px,10vw,150px)` 행간 `1` 자간 `-.03em`.

## 레이아웃 규칙

- 페이지 전체 최대 폭 없음. 섹션은 화면 폭을 다 쓰고 좌우 `40px` 안쪽 여백만 준다. 일부 덩어리만 폭 제한(평점 상자 `860px`, 비교표 `980px`).
- 일반 섹션 `.sec`: `padding:90px 40px`, 아래 `border-bottom:3px solid #14245C`. 섹션마다 바탕색을 바꾼다(크림 → 흰 → 크림 → 흰 → 하늘 → 크림 → 노랑).
- 섹션 안 순서는 항상 손글씨 머리말 → h2 → (리드 문단) → `margin-top:40px` 뒤 본 내용.
- 격자: 히어로 `1.1fr .9fr` / 이야기 `.95fr 1.05fr`(gap `60px`) / 재료 `.9fr 1.1fr`(gap `56px`) / 구매·FAQ `1fr 1fr`(gap `50px`) / 맞춤 `1fr 1fr`(gap `30px`) / 숫자 4열(gap `22px`) / 하루 단계 4열(gap `20px`) / 후기 3열(gap `26px`) / 묶음 3열(gap `20px`) / 특징 3열·약속 5열(gap 없이 선으로).
- 선: 실선은 전부 `3px solid #14245C`. 상자 안 줄 구분은 `2px dashed #14245C`. 남색 면 위에서는 `2px dashed rgba(243,239,228,.35)`.
- 모서리: 큰 상자·사진 `28px`, 카드 `24px`·`22px`·`20px`, 버튼 `18px`, 태그·알약 `14px`·`12px`·`10px`, 칩 `999px`, 동그라미 `50%`.
- 그림자: 흐림 없는 단색만 — `10px 10px 0 #14245C`(사진·구매 상자), `8px 8px 0`(추천 카드), `6px 6px 0`(선택된 옵션·가운데 묶음), 사진 하나는 `-10px 10px 0 #E8492F`.
- 기울임: 카드·사진·스티커에 `rotate(-2deg)`~`rotate(6deg)`. 이웃한 카드는 방향을 번갈아 주고 짝수 번째는 `margin-top:18px`/`24px`로 살짝 내린다.

## 첫 화면 섹션 순서

1. 헤더 — `position:sticky;top:0`, `padding:16px 40px`, 아래 3px 선, 크림 바탕. 왼쪽 로고(아이콘+이름), 오른쪽 내비(간격 `26px`, 호버 빨강) 끝에 장바구니 알약(남색 바탕, `border-radius:14px`, `padding:6px 14px`, 개수 표시).
2. 히어로 — `1.1fr .9fr`, `min-height:calc(100vh - 75px)`, 아래 3px 선. 왼쪽(`padding:56px 40px`, 오른쪽 3px 선, 세로 가운데): 세 줄 h1(낱말 하나에 하늘색 형광펜) → 문단(일부 취소선) → 버튼 + 옆에 손글씨 한마디. 오른쪽 위 구석에 `rotate(6deg)` 빨간 손글씨 메모와 손그림 화살표(SVG, 선 3px, 둥근 끝). 오른쪽 칸: 하늘 바탕에 사진을 꽉 채우고 말풍선 태그 2개를 기울여 붙인다(좌상 `rotate(-6deg)`, 우하 `rotate(4deg)`).
3. 흐르는 띠 — 빨강 바탕 흰 글자 Jua `24px`, `padding:14px 0`, 아래 3px 선. 혜택 문구가 끊임없이 왼쪽으로 흐른다.
4. 특징 3칸 — 칸 `padding:46px 40px`, 세로 3px 선. 큰 제목 → 설명 → 빨간 손글씨 한마디.
5. 이야기 — 왼쪽 기울인 세로 사진(4:5), 오른쪽 머리말·h2·번호 카드 3장(`62px 1fr`, 흰 바탕, 하늘 동그라미 번호 52px).
6. 숫자 4장 — 흰 카드를 번갈아 기울이고 일부 카드 위 모서리에 노란 손글씨 스티커.
7. 재료·급여량(흰 바탕) — 왼쪽 기울인 정사각 사진, 오른쪽 배합 막대 → 왼쪽 선 달린 이유 문단 → 표.
8. 맞는 집·안 맞는 집 — 2장. 추천은 노랑 + 그림자 + `rotate(-1deg)`, 비추천은 흰색 + `rotate(1deg)`.
9. 비교표 → 하루 단계 카드 4장 + 보관 3칸 상자(흰 바탕) → 남색 약속 띠 5칸(섹션 여백 없이 붙음).
10. 구매(하늘 바탕) → 후기(평점 상자 + 카드 6장) → FAQ + 배송 안내 → 블로그(노랑 바탕).
11. 푸터 — 남색 바탕 크림 글자, `padding:70px 40px 100px`. 초대형 워드마크(마침표만 노랑) → 3열 안내(소제목 하늘색) → 점선 위 안내문.

## 상품 정보·구매 영역

- 하늘색 섹션 안에 `1fr 1fr`: 왼쪽 옵션 카드 세로 목록(gap `14px`), 오른쪽 구매 상자. 위쪽 정렬.
- 옵션 카드(버튼): `grid-template-columns:1fr auto`, 크림 바탕, 3px 테두리, `border-radius:20px`, `padding:20px 22px`. 첫 줄 왼쪽 이름(Jua 25px) + 오른쪽 가격(Jua 25px), 둘째 줄 전폭 설명 14.5px/1.6. 이름 옆 배지: Gaegu 700 17px, 빨강 바탕 흰 글자, `border-radius:10px`, `padding:2px 8px`.
- 선택된 옵션: 바탕 노랑 + `box-shadow:6px 6px 0 #14245C` + `rotate(-1deg)`. 호버는 `rotate(-.6deg)`.
- 구매 상자: 크림 바탕, 3px 테두리, `border-radius:28px`, `padding:30px`, `box-shadow:10px 10px 0 #14245C`.
- 상자 안 행(수량·배송·포장): 양끝 정렬, `padding:14px 0`, 아래 `2px dashed`, 16px.
- 수량: 동그란 버튼 `44px`(흰 바탕, 3px 테두리, Jua 24px) − 숫자(Jua 26px) − 동그란 버튼, 간격 `14px`. 범위 1~20.
- 합계 줄: 왼쪽 "합계"(Jua 22px), 오른쪽 금액(Jua 46px), 밑선 맞춤, `margin:22px 0`. 옵션·수량을 바꾸면 바로 바뀐다.
- 담기 버튼: 상자 폭 100%, 기울이지 않음(호버 시 `rotate(-1deg)`). 아래에 빨간 손글씨 한 줄(가운데, 20px), 그 아래 점선 위 "상자 안에 든 것" 안내(14.5px/1.75).
- 묶음 카드 3장: 크림 바탕 `3px dashed` 테두리 `border-radius:22px` `padding:22px`. 가운데 카드만 실선 + `rotate(-1deg)` + `6px 6px 0` 그림자. 손글씨 머리말 → 제목 → 설명 → 가격 줄(취소선 원가 + 묶음 가격).
- 담으면 화면 위 가운데에 알림(남색 바탕 크림 글자, `border-radius:20px`)과 "장바구니 보기 →" 링크. 하단 구매 바는 남색 바탕 `border-radius:20px`, 버튼은 빨강·흰 글자 `border-radius:16px`.

## 컴포넌트

- 주 버튼 `.btn`: 남색 바탕 크림 글자, Jua `24px`, `padding:18px 30px`, `border-radius:18px`, 테두리 없음, 기본 `rotate(-1.5deg)`. 호버 `rotate(1deg) scale(1.03)`.
- 말풍선 태그·스티커: Gaegu 700 20~22px, 크림 또는 노랑 바탕, 3px 테두리, `border-radius:12~14px`, `padding:6px 12px`~`8px 14px`, 기울임.
- 형광펜: 제목 낱말 뒤에 `::after`로 하늘색 막대(높이 `.3em`, `bottom:.1em`, 좌우 `-.04em`, `border-radius:4px`, 글자 뒤).
- 카드(공통): 흰색 또는 크림 바탕 + 3px 테두리 + `border-radius:20~28px` + `padding:22~30px`. 격자 안에서 번갈아 기울인다.
- 후기 카드: 머리(글자 한 자 든 48px 동그라미 아바타 + Jua 20px 이름 + 13px 정보) → 칩 줄 → 본문 16px/1.75 → 빨간 별(18px, 자간 `2px`). 칩은 12.5px, `2px` 테두리, `999px`, `padding:2px 10px`. 재구매 칩만 빨강 바탕 흰 글자.
- 평점 상자: `240px 1fr`(gap `40px`), 흰 바탕, `border-radius:28px`, `padding:28px 32px`, `rotate(-.5deg)`. 분포 행 `34px 1fr 64px`, 막대 높이 `16px` 2px 테두리 `border-radius:10px` 노랑 채움.
- 비율 막대: 행 `110px 1fr 52px`, 막대 높이 `22px` 3px 테두리 `border-radius:12px`, 빨강 채움 끝에 3px 남색 선.
- 표: 바깥 `overflow-x:auto` + 3px 테두리 + `border-radius:20px`. 칸 `13px 14px`, 줄 사이 `2px dashed`, 머리글 Jua 17px 하늘 바탕 아래 3px 실선. 강조 행·열 `#FFF6CC`(머리는 노랑), 핵심 숫자 Jua 19px 빨강.
- 체크 목록: `30px 1fr`, 추천은 `○`(남색), 비추천은 `×`(빨강), 항목 아래 손글씨 덧말.
- FAQ: `<details>` 흰 카드(3px, `border-radius:20px`, 간격 `14px`). 질문 `18px 22px` Jua 21px, 오른쪽 `+`(26px) → 열리면 빨간 `−`. 답 `0 22px 20px` 15px/1.75.
- 안내 상자: 노랑 바탕, 3px, `border-radius:24px`, `padding:28px`. 행 `100px 1fr`, 점선 구분, 왼쪽 라벨 Jua.
- 약속 띠: 남색 바탕, 칸 `26px 22px`, 점선 세로 구분, 제목 Jua 22px 노랑, 설명 14px.
- 떠 있는 상담 버튼: `position:fixed;right:22px;bottom:22px`, 빨강 바탕 흰 글자 Jua 18px, `padding:14px 20px`, 3px 남색 테두리, 말풍선 모양 `border-radius:20px 20px 4px 20px`. 챗 창은 3px 테두리, `border-radius:20px`, 머리 하늘색.

## 사진 쓰는 법

- 히어로: 오른쪽 칸 전체를 채운다(`position:absolute;inset:0;object-fit:cover`). 칸 바탕은 하늘색, 테두리는 칸의 3px 선.
- 본문 사진은 스티커처럼: 3px 테두리 + `border-radius:28px` + `overflow:hidden` + 기울임 + 단색 그림자. 세로 사진 `aspect-ratio:4/5`(`rotate(-2deg)`, 남색 그림자), 정사각 `aspect-ratio:1/1`(`rotate(2deg)`, 빨강 그림자, 바탕 하늘).
- 블로그 썸네일: `aspect-ratio:16/10`, 3px 테두리, `border-radius:16px`, 흰 카드 안쪽에 `14px` 여백을 두고 넣는다.
- 사진 위 글자는 사진에 직접 쓰지 않고 불투명 스티커에 담는다 — 크림/노랑 바탕 + 3px 테두리 + 손글씨. 위치는 모서리에서 `16px`~`30px` 안쪽, 일부는 기울인다. 문구는 사진 속 주인공이 하는 말이나 농담 한 줄.
- 사진에 어두운 덮개·그라데이션·흐림을 씌우지 않는다.

## 움직임

- 흐르는 띠: 같은 문구를 두 번 이어 붙이고 `animation:m 26s linear infinite`, `@keyframes m{to{transform:translateX(-50%)}}`.
- 버튼·옵션 카드·블로그 카드: `transition:transform .15s`. 호버 시 기울기가 바뀐다(버튼 `rotate(1deg) scale(1.03)`, 옵션 `rotate(-.6deg)`, 블로그 카드 `rotate(0) translateY(-4px)`).
- 블로그 썸네일 호버: 이미지 `scale(1.04)`, `.4s`.
- `html{scroll-behavior:smooth}`. 스크롤 등장 애니메이션은 없다.
- 담기 알림: 위에서 내려옴 `.35s cubic-bezier(.2,.8,.2,1)`, 3.2초 뒤 사라짐. 하단 구매 바: 스크롤이 화면 높이 90%를 넘으면 올라오고 구매 영역이 15% 이상 보이면 숨는다(같은 easing). 챗 창 `.25s` 페이드 + `translateY(14px)→0`.

## 모바일 (좁은 화면) 규칙

`@media(max-width:820px)`
- 헤더 `padding:14px 18px`, 로고 `26px`, 내비 링크 숨기고 장바구니 알약만 남긴다.
- 히어로 1열. 글 칸 `padding:40px 18px`, 오른쪽 선 대신 아래 3px 선. 손글씨 메모는 제목 위 제자리로(`position:static`, `rotate(-3deg)`, 왼쪽 정렬), 화살표 숨김. 사진 칸 `min-height:460px`.
- 섹션 `padding:60px 18px`. 푸터 `50px 18px 100px`, 안내 1열.
- 2열 덩어리(이야기·구매·FAQ·재료·맞춤)는 1열, gap `34px`. 특징 3칸·보관 3칸은 1열로 쌓고 세로 선을 가로 선으로.
- 숫자 4장 → 2열(gap `16px`, 카드 `22px 16px`), 단계 4장 → 2열(gap `14px`), 후기·묶음 → 1열, 약속 5칸 → 2열(마지막 칸 전폭). 내려 두었던 `margin-top`은 0.
- 평점 상자 1열, `padding:24px 20px`. 맞춤 카드 `padding:24px 20px`. 배합 막대 행 `84px 1fr 44px`.

`@media(max-width:480px)`
- 숫자·단계 카드 1열, 숫자 카드 기울기는 모두 `rotate(-.6deg)`.
- 표 글자 `14px`, 칸 `11px 10px`. 가로로 밀어야 하는 표 아래에 빨간 손글씨 안내 한 줄을 보여 준다.

## 이 스타일을 망치는 것 — 하지 말 것

- 테두리를 1px로 얇게 하거나 회색으로 바꾸지 않는다. 실선은 전부 남색 3px이다.
- 흐린 그림자(blur)를 쓰지 않는다. 그림자는 옆으로 밀린 단색 블록뿐이다.
- 카드를 전부 반듯하게 세우지 않는다. 반대로 3도 넘게 기울이지도 않는다(본문 상자는 2도 이내, 작은 스티커만 4~6도).
- 다섯 색 밖의 색(보라·초록·회색 계열)을 더하지 않는다. 검정 글자도 쓰지 않는다 — 글자는 남색이다.
- 손글씨 글꼴로 긴 문단을 쓰지 않는다. 손글씨는 한 줄짜리 덧말·머리말·스티커에만 쓴다.
- 제목 글꼴(Jua)에 굵기 700을 주지 않는다. 한 굵기뿐이라 억지 굵게가 되어 뭉개진다.
- 사진을 직각으로 두거나 사진 위에 흰 글자를 바로 얹지 않는다. 사진은 둥근 테두리 스티커, 글자는 불투명 말풍선에 담는다.
