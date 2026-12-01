# 서진의 페이지 · 디지털 문구점 (Seojin Studio)

포스타입 노션 템플릿 30종을 한눈에 보고, 카드를 눌러 미리보기와 구매 링크로 이동하는 정적 쇼케이스 사이트입니다.
빌드 도구 없이 `index.html` + `style.css` + `app.js` 만으로 동작합니다.

## 파일 구성

```
web/seojin-shop/
├── index.html          # 전체 마크업 (히어로 · 카탈로그 · 받는 방법 · Coming Soon · 푸터 · 모달)
├── style.css           # 디자인 시스템(크림/세이지/테라코타), 반응형, 애니메이션
├── app.js              # 30종 데이터, 탭·검색 필터, 상세 모달, 무료 D-day 계산
└── assets/
    ├── cards/01~30.jpg      # 카드 썸네일 (4:3, 600×450, 상단 크롭)
    ├── preview/01~30.jpg    # 모달용 전체 미리보기 (900px 폭)
    └── fonts/               # Pretendard 400·500·600·700, Noto Serif KR 400·700 (woff2)
```

## 데이터

- 30종 제목·회차·시즌·가격·포스타입 URL은 `notes/postype_series_plan.md` 진행표와 1:1 대조해 검증했습니다.
- URL 규칙: `https://www.postype.com/@twenty06/post/{postId}`
- 시즌 1(1~10번): **2026-12-14 23:59 KST까지 무료, 이후 900원** — `app.js`의 `FREE_END` 기준으로 배지·가격·CTA 문구가 자동으로 바뀝니다. 히어로의 `D-13` 표시도 같은 값에서 계산됩니다.
- 시즌 2(11~20번)·시즌 3(21~30번): 각 1,000원.

## 이미지 매핑

| 번호 | 원본 (`downloads/postype/`) |
| --- | --- |
| 1~10 | `preview_s1_01.png` ~ `preview_s1_10.png` |
| 11~20 | `preview_s2_01.png` ~ `preview_s2_10.png` |
| 21~30 | `preview_s3_21.png` ~ `preview_s3_30.png` |

원본을 900px 폭 JPEG로 줄여 `assets/preview/`에, 상단 4:3 영역을 600×450으로 잘라 `assets/cards/`에 두었습니다.

## 미리보기

```bash
cd web/seojin-shop && python3 -m http.server 8000
# http://localhost:8000
```

`index.html`을 파일로 바로 열어도 동작합니다(외부 요청 없음, 폰트·이미지 모두 로컬).

## 수정할 때

- 템플릿 추가·가격 변경: `app.js` 상단 `S1` / `S2` / `S3` 배열.
- 색상·타이포: `style.css` 상단 `:root` 토큰.
- 시즌 1 무료 종료일: `app.js`의 `FREE_END`, `FREE_END_DAY`.

## 참고

- 이모지(🎁 · 📸 등)는 기기 OS 이모지 폰트로 렌더링됩니다.
- 실제 배포 시에는 Noto Serif KR(약 3MB/weight)을 사용 글자만 서브셋하면 훨씬 가벼워집니다.
