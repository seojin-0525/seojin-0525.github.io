/* ============================================================
   서진의 페이지 · 디지털 문구점 — catalog logic
   ============================================================ */
(() => {
  'use strict';

  const POSTYPE = 'https://www.postype.com/@twenty06/post/';
  /* 2026-12-14 23:59:59 KST 까지 무료 */
  const FREE_END = Date.UTC(2026, 11, 14, 14, 59, 59);
  const FREE_END_DAY = '2026-12-14';

  /* 단빵이 크리스마스 카톡 테마·스티커팩 — 2026-12-17 23:59:59 KST 까지 무료, 12-18 00:00 부터 500원 */
  const XMAS_FREE_END = Date.UTC(2026, 11, 17, 14, 59, 59);
  const XMAS_FREE_END_DAY = '2026-12-17';

  /* 애플워치 사진 페이스 20종 — 2026-12-07 공개, 2026-12-20까지 무료 · 12-21 10:00 부터 500원 */
  const WATCH_FREE_END = Date.UTC(2026, 11, 21, 0, 59, 59); // 2026-12-21 09:59:59 KST
  const WATCH_FREE_END_DAY = '2026-12-20';

  /* 애플워치 심플·미니멀 60종 — 2026-12-15 공개, 2026-12-28까지 무료 · 12-29 10:00 부터 1,200원 */
  const WATCH2_FREE_END = Date.UTC(2026, 11, 29, 0, 59, 59); // 2026-12-29 09:59:59 KST

  /* 손글씨 교정 연습지 4종 — 2026-12-31 23:59:59 KST 까지 무료 · 2027-01-01 부터 유료 */
  const HAND_FREE_END = Date.UTC(2026, 11, 31, 14, 59, 59); // 2026-12-31 23:59:59 KST

  /* ── 템플릿 공개 시각 ─────────────────────────────────────────
     포스타입 예약 발행: 2026-11-30 ~ 12-14, 매일 17:00 · 18:00 두 편씩.
     1·2번만 11-30에 15시·16시로 당겨 올렸다.
     공개 시각이 지나지 않은 템플릿은 진열대에 그리지 않는다(구매 불가 링크 방지). */
  const KST_DAY0 = Date.UTC(2026, 10, 30, 0, 0, 0) - 9 * 3600000; // 2026-11-30 00:00 KST
  const PUBLISH_OVERRIDE = {
    1: '2026-11-30T14:55:00+09:00',
    2: '2026-11-30T16:00:00+09:00',
  };
  const publishAt = (no) => PUBLISH_OVERRIDE[no]
    ? Date.parse(PUBLISH_OVERRIDE[no])
    : KST_DAY0 + Math.floor((no - 1) / 2) * 86400000 + (no % 2 === 1 ? 17 : 18) * 3600000;

  /* 시즌 1 — 무료 (12/14까지, 이후 500원) */
  const S1 = [
    ['①', '데일리 투두 & 루틴 트래커', '아침·오후·저녁 세 번만 열면 하루가 정리되는 1페이지 체크리스트.', ['루틴', '투두', '하루'], '23745713'],
    ['②', '대학생 시험기간·과제 마감 트래커', '마감일만 적어두면 놓치지 않는 시험기간 전용 일정표.', ['대학생', '시험', '과제'], '23745743'],
    ['③', '1일 1줄 무드 & 감사 일기장', '한 줄로 끝나는 감사 일기, 밤에 1분이면 충분해요.', ['일기', '감사', '기분'], '23746546'],
    ['④', '심플 식단·물 마시기·체중 기록장', '아침 몸무게부터 하루 물까지 한 장에 적는 가벼운 기록장.', ['식단', '체중', '물'], '23746594'],
    ['⑤', '자취생 월간 가계부', '현금·카드·고정비를 한 달 단위로 훑는 자취 가계부.', ['가계부', '자취', '고정비'], '23746636'],
    ['⑥', '독서·강의·자격증 공부 노트', '3줄 요약으로 남기는 독서·강의·자격증 공부 노트.', ['공부', '독서', '자격증'], '23746671'],
    ['⑦', '주말·당일치기 여행 체크리스트 & 코스 플래너', '떠나기 전 30분, 체크리스트와 코스 플래너로 한 번에.', ['여행', '당일치기', '체크리스트'], '23751735'],
    ['⑧', '월간 목표 & 습관 해빗 트래커', '이번 달 목표 세 개와 매일의 습관을 점으로 채우는 트래커.', ['목표', '습관', '월간'], '23751751'],
    ['⑨', '아르바이트 시급·근무표·급여 계산기', '근무표에 시급만 넣으면 급여가 계산되는 아르바이트 노트.', ['알바', '급여', '근무표'], '23751767'],
    ['⑩', '연말·새해 버킷리스트 & 회고', '한 해를 정리하고 새해 열 가지를 적는 버킷리스트.', ['연말', '새해', '회고'], '23751777'],
  ];

  /* 시즌 2 — 라이프 (500원) */
  const S2 = [
    ['📸', '가고 싶은 카페·맛집 리스트', '가보고 싶은 카페와 맛집을 지도처럼 모아두는 리스트.', ['카페', '맛집', '리스트'], '23751906'],
    ['🎬', '드라마·영화·웹툰 감상 기록', '본 것, 볼 것, 별점까지 한눈에 남기는 감상 기록.', ['드라마', '영화', '기록'], '23751919'],
    ['💄', '스킨케어·뷰티 루틴', '아침·저녁 루틴과 쓰는 제품을 정리하는 스킨케어 노트.', ['뷰티', '스킨케어', '루틴'], '23751931'],
    ['👗', '옷장 정리 & 오늘의 코디', '내 옷장을 한 장에 펼쳐 매일의 코디를 고르는 노트.', ['옷장', '코디', '정리'], '23751955'],
    ['💗', '생리 주기 & 컨디션 캘린더', '주기와 컨디션을 달력에 조용히 기록하는 캘린더.', ['생리', '컨디션', '캘린더'], '23751988'],
    ['📝', '블로그·SNS 콘텐츠 캘린더', '쓸 글과 올릴 날을 미리 정해두는 콘텐츠 캘린더.', ['블로그', 'SNS', '콘텐츠'], '23752002'],
    ['🎧', '플레이리스트 & 노래 기록', '오늘의 노래와 기분을 함께 저장하는 플레이리스트 노트.', ['음악', '플레이리스트', '노래'], '23752020'],
    ['🎁', '생일·선물 리스트', '기념일과 선물 후보를 미리 챙기는 생일 리스트.', ['생일', '선물', '기념일'], '23752041'],
    ['🌙', '수면 & 컨디션 트래커', '잠든 시간과 컨디션을 매일 한 줄로 남기는 트래커.', ['수면', '컨디션', '기록'], '23752061'],
    ['✨', '21일 챌린지', '21일 동안 하나만 해보는, 칸 채우기 챌린지.', ['챌린지', '습관', '21일'], '23752078'],
  ];

  /* 시즌 3 — 커리어·살림 (500원) */
  const S3 = [
    ['💼', '직장인 업무 일지 & 회의 메모', '업무 일지와 회의 메모를 한 페이지에 정리하는 노트.', ['업무', '회의', '직장인'], '23754151'],
    ['💰', '목돈 모으기 & 고정지출 점검', '목표 금액까지 남은 날과 고정지출을 함께 보는 노트.', ['목돈', '저축', '고정지출'], '23754202'],
    ['🧾', '구독·자동결제 관리', '매달 빠져나가는 구독료를 한 번에 점검하는 표.', ['구독', '자동결제', '관리'], '23754261'],
    ['🏠', '자취 집 관리 & 청소 루틴', '청소 주기와 집안 물건을 정리하는 자취 관리 노트.', ['자취', '청소', '집관리'], '23754308'],
    ['🍳', '집밥 레시피 & 장보기', '해먹은 집밥과 장보기 목록을 함께 남기는 노트.', ['집밥', '레시피', '장보기'], '23754378'],
    ['✈️', '해외여행 준비 & 예산', '여권부터 환전까지, 해외여행 준비와 예산을 한 번에.', ['여행', '해외', '예산'], '23754429'],
    ['💐', '셀프케어 & 번아웃 체크인', '지친 날을 알아차리기 위한 주간 셀프케어 체크인.', ['셀프케어', '번아웃', '휴식'], '23754472'],
    ['🌱', '커리어 & 이직 준비', '이직 준비 과정과 포트폴리오를 차곡차곡 쌓는 노트.', ['커리어', '이직', '포트폴리오'], '23754542'],
    ['🩺', '건강검진 & 병원 기록', '검진 결과와 병원 방문 기록을 한곳에 모으는 노트.', ['건강검진', '병원', '기록'], '23754596'],
    ['🎯', '연간 목표 & 분기 리뷰', '연간 목표를 분기마다 돌아보는 계획·회고 노트.', ['목표', '분기', '회고'], '23754641'],
  ];

  const build = (list, seasonNo, startNo) =>
    list.map(([symbol, title, desc, tags, id], i) => ({
      no: startNo + i,
      symbol,
      title,
      desc,
      tags,
      id,
      season: seasonNo,
      url: POSTYPE + id,
      thumb: `assets/cards/${String(startNo + i).padStart(2, '0')}.jpg`,
      preview: `assets/preview/${String(startNo + i).padStart(2, '0')}.jpg`,
      publishAt: publishAt(startNo + i),
    }));

  /* 30종 전체 (아직 공개 전인 것도 포함) */
  const ALL = [
    ...build(S1, 1, 1),
    ...build(S2, 2, 11),
    ...build(S3, 3, 21),
  ];

  /* ── 모음집(합본) ─────────────────────────────────────────────
     2026-12-04 확정 가격 — 시즌 모음집 각 3,000원(낱개 10종 5,000원 대비 40% 할인),
     전 시즌 올인원 9,900원(낱개 30종 15,000원 대비 34% 할인).
     포스타입 글 발행 전에는 카드를 그리지 않는다.
     발행 후 `url`만 채우면 그 자리에서 판매 카드로 바뀐다. */
  const BUNDLES = [
    {
      key: 's1',
      tag: 'Season 1',
      name: '시즌 1 모음집',
      count: 10,
      desc: '데일리 루틴·일기·가계부까지, 심플 데일리 10종',
      price: 3000,
      listPrice: 5000,
      off: '2,000원 절약 · 40% 할인',
      open: '12월 16일 오픈',
      publishAt: '2026-12-16T17:00:00+09:00',
      url: 'https://www.postype.com/@twenty06/post/23761280',
      symbols: S1.map(([s]) => s),
    },
    {
      key: 's2',
      tag: 'Season 2',
      name: '시즌 2 모음집',
      count: 10,
      desc: '카페·감상·뷰티·수면까지, 라이프 10종',
      price: 3000,
      listPrice: 5000,
      off: '2,000원 절약 · 40% 할인',
      open: '12월 16일 오픈',
      publishAt: '2026-12-16T18:00:00+09:00',
      url: 'https://www.postype.com/@twenty06/post/23761339',
      symbols: S2.map(([s]) => s),
    },
    {
      key: 's3',
      tag: 'Season 3',
      name: '시즌 3 모음집',
      count: 10,
      desc: '업무·목돈·여행·건강까지, 커리어·살림 10종',
      price: 3000,
      listPrice: 5000,
      off: '2,000원 절약 · 40% 할인',
      open: '12월 17일 오픈',
      publishAt: '2026-12-17T17:00:00+09:00',
      url: 'https://www.postype.com/@twenty06/post/23761400',
      symbols: S3.map(([s]) => s),
    },
    {
      key: 'all',
      tag: 'All Seasons',
      name: '전 시즌 올인원',
      count: 30,
      desc: '시즌 1·2·3, 30종을 한 번에',
      price: 9900,
      listPrice: 15000,
      off: '5,100원 절약 · 34% 할인',
      best: true,
      open: '12월 17일 오픈',
      publishAt: '2026-12-17T18:00:00+09:00',
      url: 'https://www.postype.com/@twenty06/post/23761438',
      symbols: ['①', '⑤', '⑩', '📸', '🎧', '✨', '💼', '✈️', '🎯'],
    },
  ];

  /* ── 디지털 굿즈 ──────────────────────────────────────────────
     굿노트 다이어리·손글씨 연습지·카톡 테마·배경화면 같은 디지털 문구. 노션 템플릿 진열대와 따로 보여 준다.
     (배열 순서 = 진열 순서. 가장 앞이 첫 카드)
     - 2027 굿노트 다이어리 3종 + 합본: 웜 크림·세이지 그린 2026-12-20 17:00 오픈(각 1,500원),
       모노 그레이 12-21 17:00 오픈(1,500원), 3종 올인원 합본 12-21 18:00 오픈(3,500원)
     - 손글씨 교정 연습지: 모음·자음 12-18, 문장 12-19, 전체 합본 12-20 18:00 오픈.
       4종 모두 2026-12-31까지 무료 → 2027-01-01부터 모음·자음 500원 · 문장 700원 · 합본 1,200원
     - 겨울 동화 카톡 테마 3종: 2026-12-08 12:00 공개, 무료 기간 없이 상시 500원 (freeUntil 없음)
     - 단빵이 크리스마스 테마: 2026-12-02 19:00 공개 → 12-17까지 무료 → 12-18부터 500원
     - 폰 배경화면 3세트: 2026-12-04 01시 공개, 무료 기간 없이 상시 500원 (freeUntil 없음)
     - 애플워치 사진 페이스 20종: 2026-12-07 공개 → 12-20까지 무료 → 12-21부터 500원
     - 애플워치 심플·미니멀 60종: 2026-12-15 17시 공개 → 12-28까지 무료 → 12-29 10시부터 1,200원 */
  const GOODS = [
    {
      key: 'diary-2027-bundle',
      tag: 'GoodNotes Diary · 3종 합본',
      title: '2027 굿노트 다이어리 3종 올인원 합본',
      desc: '웜 크림·세이지 그린·모노 그레이, 2027 굿노트 다이어리 세 가지를 한 번에 담은 올인원 합본이에요. 취향에 따라 골라 쓰거나 기분 전환용으로 나눠 써도 좋아요.',
      points: ['웜 크림 · 세이지 그린 · 모노 그레이 3종 풀세트', '각 450쪽 하이퍼링크 PDF · PDF & ZIP', 'iPad 3:4 세로 · 구매 후 바로 내려받아요'],
      publishAt: Date.parse('2026-12-21T18:00:00+09:00'),
      price: 3500,
      note: '3종 풀세트 · 구매 후 바로 내려받아요',
      url: 'https://www.postype.com/@twenty06/post/23923680',
      thumb: 'assets/goods/diary-2027-bundle-card.jpg',
      alt: '2027 굿노트 다이어리 3종 올인원 합본 미리보기 — 웜 크림·세이지 그린·모노 그레이 표지',
    },
    {
      key: 'diary-2027-mono',
      tag: 'GoodNotes Diary · 450쪽 PDF',
      title: '2027 굿노트 다이어리 — 모노 그레이',
      desc: '블랙과 화이트만으로 정리한 모노 그레이 450쪽 하이퍼링크 다이어리예요. 표지에는 크게 적은 2027과 DAILY / SYSTEM 문구가 들어 있어요.',
      points: ['450쪽 하이퍼링크 다이어리 · iPad 3:4 세로', '2027년 대한민국 공휴일 24일 반영', 'PDF 1개 + ZIP 1개 (같은 PDF · 표지 PNG · 사용안내.txt)'],
      publishAt: Date.parse('2026-12-21T17:00:00+09:00'),
      price: 1500,
      note: '450쪽 하이퍼링크 PDF · 구매 후 바로 내려받아요',
      url: 'https://www.postype.com/@twenty06/post/23923554',
      thumb: 'assets/goods/diary-2027-mono-card.jpg',
      alt: '2027 굿노트 다이어리 모노 그레이 표지 — MONO GRAY · 2027',
    },
    {
      key: 'diary-2027-sage',
      tag: 'GoodNotes Diary · 450쪽 PDF',
      title: '2027 굿노트 다이어리 — 세이지 그린',
      desc: '연한 세이지 초록 배경에 짙은 초록 라인과 글씨, 표지 양옆의 잎사귀 라인 아트가 들어간 450쪽 하이퍼링크 다이어리예요. 위쪽에는 좌우 여백을 남긴 둥근 초록 띠로 월 제목을 얹었어요.',
      points: ['450쪽 · 하이퍼링크 9,099개 · 굿노트 목차(아웃라인) 85개', '2027년 대한민국 공휴일 24일 반영 · iPad 3:4 세로 (600×800pt)', 'PDF 1개 + ZIP 1개 (같은 PDF · 표지 PNG · 사용안내.txt)'],
      publishAt: Date.parse('2026-12-20T17:00:00+09:00'),
      price: 1500,
      note: '450쪽 하이퍼링크 PDF · 구매 후 바로 내려받아요',
      url: 'https://www.postype.com/@twenty06/post/23923459',
      thumb: 'assets/goods/diary-2027-sage-card.jpg',
      alt: '2027 굿노트 다이어리 세이지 그린 표지 — SAGE GREEN · 2027',
    },
    {
      key: 'diary-2027-warm',
      tag: 'GoodNotes Diary · 450쪽 PDF',
      title: '2027 굿노트 다이어리 — 웜 크림',
      desc: '크림빛 종이 위에 카라멜빛 갈색으로 글을 얹은 450쪽 하이퍼링크 다이어리예요. 달력의 날짜를 누르면 그날의 데일리가 열리고, 위쪽 월 탭과 아래쪽 메뉴로 어디서든 바로 이동해요.',
      points: ['450쪽 · 하이퍼링크 9,099개 · 굿노트 목차(아웃라인) 85개', '2027년 대한민국 공휴일 24일 반영 · iPad 3:4 세로 (600×800pt)', 'PDF 1개 + ZIP 1개 (같은 PDF · 표지 PNG · 사용안내.txt)'],
      publishAt: Date.parse('2026-12-20T17:00:00+09:00'),
      price: 1500,
      note: '450쪽 하이퍼링크 PDF · 구매 후 바로 내려받아요',
      url: 'https://www.postype.com/@twenty06/post/23923372',
      thumb: 'assets/goods/diary-2027-warm-card.jpg',
      alt: '2027 굿노트 다이어리 웜 크림 표지 — WARM CREAM · 2027',
    },
    {
      key: 'handwriting-bundle',
      tag: 'Trace Sheet · PDF 24장',
      title: '굿노트 손글씨 교정 연습지 전체 합본 24장',
      desc: '자음 6장·모음 6장·문장 10장에 다꾸 보너스 2장을 더한 24장 합본이에요. 숫자·요일·시간·기호를 연습하는 다꾸 기본기와 3줄 일기·버킷리스트 페이지가 들어 있어요.',
      points: ['PDF 24장 (자음 6p · 모음 6p · 문장 10p · 보너스 2p)', 'A4 세로 (210×297mm) · 굿노트·노타빌리티·플렉슬 호환', 'A4 인쇄해서 손으로 써도 좋아요'],
      publishAt: Date.parse('2026-12-20T18:00:00+09:00'),
      freeUntil: HAND_FREE_END,
      freeLabel: '2026년 12월 31일까지 무료',
      paidFrom: '2027년 1월 1일',
      price: 1200,
      url: 'https://www.postype.com/@twenty06/post/23823337',
      thumb: 'assets/goods/handwriting-bundle-card.jpg',
      alt: '굿노트 손글씨 교정 연습지 전체 합본 24장 표지 — 자음·모음·문장 22장 + 보너스 2장',
    },
    {
      key: 'handwriting-sentences',
      tag: 'Trace Sheet · PDF 10장',
      title: '굿노트 손글씨 교정 연습지 문장편 10장',
      desc: '애국가 1~4절과 윤동주 시인의 「서시」·「별 헤는 밤」 발췌, 새해 다짐 문장과 모눈·400자 원고지까지 — 긴 문장을 끝까지 반듯하게 쓰는 10장이에요.',
      points: ['PDF 10장 · A4 세로 (210×297mm)', '애국가 1~4절 · 시 필사 · 새해 다짐 · 원고지', '굿노트·노타빌리티·플렉슬 호환'],
      publishAt: Date.parse('2026-12-19T17:00:00+09:00'),
      freeUntil: HAND_FREE_END,
      freeLabel: '2026년 12월 31일까지 무료',
      paidFrom: '2027년 1월 1일',
      price: 700,
      url: 'https://www.postype.com/@twenty06/post/23823317',
      thumb: 'assets/goods/handwriting-sentences-card.jpg',
      alt: '굿노트 손글씨 교정 연습지 문장편 10장 표지 — 애국가·시 필사·새해 다짐',
    },
    {
      key: 'handwriting-consonants',
      tag: 'Trace Sheet · PDF 6장',
      title: '굿노트 손글씨 교정 연습지 자음편 6장',
      desc: '가로획 각도부터 기본 자음 14자와 쌍자음 5자, 받침과 겹받침까지 — 글자의 왼쪽과 위쪽을 잡아 주는 자음을 연습하는 6장이에요.',
      points: ['PDF 6장 · A4 세로 (210×297mm)', '기본 자음 14자 · 쌍자음 5자 · 받침 · 겹받침', '굿노트·노타빌리티·플렉슬 호환'],
      publishAt: Date.parse('2026-12-18T18:00:00+09:00'),
      freeUntil: HAND_FREE_END,
      freeLabel: '2026년 12월 31일까지 무료',
      paidFrom: '2027년 1월 1일',
      price: 500,
      url: 'https://www.postype.com/@twenty06/post/23823291',
      thumb: 'assets/goods/handwriting-consonants-card.jpg',
      alt: '굿노트 손글씨 교정 연습지 자음편 6장 표지 — 자음 19자·받침과 겹받침',
    },
    {
      key: 'handwriting-vowels',
      tag: 'Trace Sheet · PDF 6장',
      title: '굿노트 손글씨 교정 연습지 모음편 6장',
      desc: '한글 모음 21자를 세로획의 위아래 끝을 맞추고 가로획을 살짝 올려 쓰는 감각부터 익히는 6장이에요.',
      points: ['PDF 6장 · A4 세로 (210×297mm)', '한글 모음 21자 · 이중모음 · 모음별 낱말', '굿노트·노타빌리티·플렉슬 호환'],
      publishAt: Date.parse('2026-12-18T17:00:00+09:00'),
      freeUntil: HAND_FREE_END,
      freeLabel: '2026년 12월 31일까지 무료',
      paidFrom: '2027년 1월 1일',
      price: 500,
      url: 'https://www.postype.com/@twenty06/post/23823242',
      thumb: 'assets/goods/handwriting-vowels-card.jpg',
      alt: '굿노트 손글씨 교정 연습지 모음편 6장 표지 — 한글 모음 21자',
    },
    {
      key: 'winter-tales-theme',
      tag: 'KakaoTalk Theme · iOS 3종',
      title: '겨울 동화 카톡 테마 3종',
      desc: '코코아 크림 강아지, 밤하늘 토끼, 밤하늘 여우까지. 손그림 겨울 동화 일러스트로 만든 카톡 테마 3종을 한 번에 담았어요.',
      points: ['아이폰(iOS) 카카오톡 전용 (.ktheme) 3종 풀세트', '채팅방·친구 목록·암호 화면·말풍선·탭 아이콘까지', '혼자 번갈아 쓰거나 커플·친구끼리 하나씩 나눠 써도 좋아요'],
      publishAt: Date.parse('2026-12-08T12:00:00+09:00'),
      price: 500,
      note: '무료 기간 없이 상시 500원이에요',
      url: 'https://www.postype.com/@twenty06/post/23809139',
      thumb: 'assets/goods/theme-winter-tales-card.jpg',
      alt: '겨울 동화 카톡 테마 3종 미리보기 — 코코아 크림 강아지·밤하늘 토끼·밤하늘 여우 암호 화면',
    },
    {
      key: 'xmas-theme',
      tag: 'KakaoTalk Theme · iOS',
      title: '단빵이 크리스마스 카톡 테마',
      desc: '크림색 종이 질감 배경에 산타모자 쓴 단빵이가 빼꼼. 테마 적용 화면부터 채팅방·탭 아이콘까지 크리스마스 분위기로 바뀌어요.',
      points: ['아이폰(iOS) 카카오톡 전용 (.ktheme)', '테마 화면 · 채팅방 · 하단 탭 아이콘 5종', '카카오톡 8.0.0 이상에서 사용'],
      publishAt: Date.parse('2026-12-02T19:00:00+09:00'),
      freeUntil: XMAS_FREE_END,
      freeLabel: '12월 17일(목)까지 무료',
      paidFrom: '12월 18일(금)',
      price: 500,
      url: 'https://www.postype.com/@twenty06/post/23762317',
      thumb: 'assets/goods/theme-christmas-card.jpg',
      alt: '단빵이 크리스마스 카톡 테마 미리보기 — 테마 화면과 채팅방',
    },
    {
      key: 'xmas-stickers',
      tag: 'GoodNotes Stickers · 20종 PNG',
      title: '단빵이 크리스마스 스티커팩 20종',
      desc: '산타모자·목도리·붕어빵·트리까지! 다이어리 위 아무 곳에나 쏙 붙이는 투명 배경 손그림 단빵이 스티커 20종 세트예요.',
      points: ['투명 배경 고해상도 PNG 20종 (.zip)', '굿노트·노타빌리티·다꾸 앱 모두 호환', '구매 후 포스타입에서 바로 내려받아요'],
      publishAt: Date.parse('2026-12-03T10:00:00+09:00'),
      freeUntil: XMAS_FREE_END,
      freeLabel: '12월 17일(목)까지 무료',
      paidFrom: '12월 18일(금)',
      price: 500,
      url: 'https://www.postype.com/@twenty06/post/23763222',
      thumb: 'assets/goods/stickers-christmas-card.jpg',
      alt: '단빵이 크리스마스 굿노트 스티커팩 20종 미리보기',
    },
    {
      key: 'wallpaper-set1',
      tag: 'Phone Wallpaper · 10종 JPG',
      title: '단빵이 손그림 폰 배경화면 1세트 10종',
      desc: '눈등불 켜진 겨울 밤부터 벚꽃 소풍까지, 손그림 단빵이의 사계절을 담은 배경화면 10장이에요.',
      points: ['세로형 JPG 10장 (.zip)', '아이폰·안드로이드 잠금화면·홈화면에 그대로', '구매 후 포스타입에서 바로 내려받아요'],
      publishAt: Date.parse('2026-12-04T01:02:23+09:00'),
      price: 500,
      note: '무료 기간 없이 상시 500원이에요',
      url: 'https://www.postype.com/@twenty06/post/23774966',
      thumb: 'assets/goods/wallpaper-set1.jpg',
      alt: '단빵이 손그림 폰 배경화면 1세트 대표 이미지 — 눈등불 켠 겨울 단빵이',
    },
    {
      key: 'wallpaper-set2',
      tag: 'Phone Wallpaper · 10종 JPG',
      title: '단빵이 미니 친구들 폰 배경화면 2세트 10종',
      desc: '창가 햇살, 이불 속 낮잠, 비 오는 날 우산 아래까지 — 미니 친구들의 소소한 하루 10장이에요.',
      points: ['세로 1080×1920 JPG 10장 (.zip)', '아이폰·안드로이드 잠금화면·홈화면에 그대로', '구매 후 포스타입에서 바로 내려받아요'],
      publishAt: Date.parse('2026-12-04T01:12:55+09:00'),
      price: 500,
      note: '무료 기간 없이 상시 500원이에요',
      url: 'https://www.postype.com/@twenty06/post/23775043',
      thumb: 'assets/goods/wallpaper-set2.jpg',
      alt: '단빵이 미니 친구들 폰 배경화면 2세트 대표 이미지 — 우산 쓴 병아리와 강아지',
    },
    {
      key: 'wallpaper-set3',
      tag: 'Phone Wallpaper · 10종 JPG',
      title: '계절과 감성 폰 배경화면 3세트 10종',
      desc: '봄 꽃길부터 눈 내리는 밤 골목까지, 계절의 색을 손그림으로 담은 배경화면 10장이에요.',
      points: ['세로 1080×1920 JPG 10장 (.zip)', '아이폰·안드로이드 잠금화면·홈화면에 그대로', '구매 후 포스타입에서 바로 내려받아요'],
      publishAt: Date.parse('2026-12-04T01:21:55+09:00'),
      price: 500,
      note: '무료 기간 없이 상시 500원이에요',
      url: 'https://www.postype.com/@twenty06/post/23775103',
      thumb: 'assets/goods/wallpaper-set3.jpg',
      alt: '계절과 감성 폰 배경화면 3세트 대표 이미지 — 수국 핀 여름 바다',
    },
    {
      key: 'watch-faces',
      tag: 'Apple Watch Face · 20종 PNG',
      title: '애플워치 사진 페이스 배경화면 20종',
      desc: '눈 내리는 밤부터 반짝이는 하트 리본, 달빛 아래 호수, 폭신한 동물 친구들까지. 시계 숫자 자리를 비워 둔 애플워치 사진 페이스 배경화면 20장이에요.',
      points: ['4:5 세로형 PNG 20장 (.zip) · 1024×1280', '상단 35~40% 시계 숫자 공간 확보', '아이폰 Watch 앱 사진 페이스에 그대로'],
      publishAt: Date.parse('2026-12-07T00:33:00+09:00'),
      freeUntil: WATCH_FREE_END,
      freeLabel: '12월 20일(일)까지 무료',
      paidFrom: '12월 21일(월)',
      price: 500,
      url: 'https://www.postype.com/@twenty06/post/23800346',
      thumb: 'assets/goods/watch-faces-card.jpg',
      alt: '애플워치 사진 페이스 배경화면 20종 미리보기 — 겨울 밤·하트 리본·말티즈',
    },
    {
      key: 'watch-simple60',
      tag: 'Apple Watch Face · 60종 PNG',
      title: '애플워치 심플·미니멀 배경화면 60종',
      desc: '오트베이지 리본부터 오로라 빛번짐, 딥네이비·블랙 모노톤까지. 화려한 그림 대신 바탕색과 작은 포인트 하나로 손목 위를 조용히 정리해 주는 심플·미니멀 60장이에요.',
      points: ['4:5 세로형 PNG 60장 (.zip 3개 · 01~20 / 21~40 / 41~60)', '상단 35~40% 시계 숫자 공간 확보', '아이폰 Watch 앱 사진 페이스에 그대로'],
      publishAt: Date.parse('2026-12-15T17:00:00+09:00'),
      freeUntil: WATCH2_FREE_END,
      freeLabel: '12월 28일(월)까지 무료',
      paidFrom: '12월 29일(화)',
      price: 1200,
      url: 'https://www.postype.com/@twenty06/post/23800592',
      thumb: 'assets/goods/watch-simple60-card.jpg',
      alt: '애플워치 심플·미니멀 배경화면 60종 미리보기 — 오트베이지 리본·오로라·블랙 진주',
    },
    {
      key: 'desktop-jan2027',
      tag: 'Desktop Wallpaper · 20종 JPG',
      title: '2027년 1월 노트북·아이패드 배경화면 20종',
      desc: '눈 내리는 겨울 창가부터 라벤더 노을, 차콜빛 별밤까지. 1월에 어울리는 열 가지 테마를 달력 버전과 무달력 버전으로 각각 담았어요.',
      points: ['가로 1920×1080 JPG 20장 (.zip) · 달력 10 + 무달력 10', '노트북 바탕화면·아이패드 배경화면에 그대로', '구매 후 포스타입에서 바로 내려받아요'],
      publishAt: Date.parse('2026-12-07T10:00:00+09:00'),
      price: 500,
      note: '상시 500원 · 2027년 2월 1일부터 무료 전환이에요',
      url: 'https://www.postype.com/@twenty06/post/23800933',
      thumb: 'assets/goods/desktop-jan2027-card.jpg',
      alt: '2027년 1월 노트북·아이패드 배경화면 20종 미리보기 — 겨울 창가·핑크 리본·라벤더 노을·별빛',
    },
    {
      key: 'mandalart-2027',
      tag: 'PDF Planner · A4 4페이지',
      title: '2027 만다라트 & 2026 연말 회고 플래너',
      desc: '2026년을 돌아보는 열 가지 질문과 2027년 81칸 만다라트, 분기 액션플랜과 버킷리스트까지 담은 A4 4페이지 플래너예요.',
      points: ['A4 가로 PDF 4페이지', '굿노트·노타빌리티·플렉슬 필기 앱 호환', 'A4로 인쇄해 손으로 채워도 좋아요'],
      publishAt: Date.parse('2026-12-07T10:00:00+09:00'),
      price: 500,
      note: '무료 기간 없이 상시 500원이에요',
      url: 'https://www.postype.com/@twenty06/post/23801057',
      thumb: 'assets/goods/mandalart-2027-card.jpg',
      alt: '2027 만다라트·연말 회고 플래너 미리보기 — 표지·10문답·81칸 만다라트·분기 액션플랜',
    },
  ];

  const SEASON = {
    1: { name: '시즌 1', full: '시즌 1 · 심플 데일리', price: 0 },
    2: { name: '시즌 2', full: '시즌 2 · 라이프', price: 500 },
    3: { name: '시즌 3', full: '시즌 3 · 커리어·살림', price: 500 },
  };

  /* ── 시간 도우미 ────────────────────────────────────────────── */
  const won = (n) => n.toLocaleString('ko-KR');

  const kst = (ms) => {
    const d = new Date(ms + 9 * 3600000);
    return {
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      hour: d.getUTCHours(),
      week: d.getUTCDay(),
    };
  };
  const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
  const kstLabel = (ms) => {
    const t = kst(ms);
    return `${t.month}월 ${t.day}일(${WEEK[t.week]}) ${String(t.hour).padStart(2, '0')}:00`;
  };

  /* 남은 무료 기간 */
  const daysLeft = () => {
    const todayStr = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
    }).format(new Date());
    const diff = Date.parse(`${FREE_END_DAY}T00:00:00Z`) - Date.parse(`${todayStr}T00:00:00Z`);
    return Math.round(diff / 86400000);
  };
  const isFreeOpen = () => Date.now() <= FREE_END;
  const isXmasFreeOpen = () => Date.now() <= XMAS_FREE_END;

  /* 오늘(서울)과 기준일 사이의 남은 날 */
  const dayStr = (ms) => new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date(ms));
  const daysUntil = (ms) =>
    Math.round((Date.parse(`${dayStr(ms)}T00:00:00Z`) - Date.parse(`${dayStr(Date.now())}T00:00:00Z`)) / 86400000);

  /* ── 공개 상태 ──────────────────────────────────────────────── */
  const isLive = (item) => Date.now() >= item.publishAt;
  const liveItems = () => ALL.filter(isLive);
  /* 모음집은 공개 시각이 지나고 포스타입 URL까지 채워졌을 때만 카드로 그린다 */
  const liveBundles = () => BUNDLES.filter((b) => b.url && Date.now() >= Date.parse(b.publishAt));

  /* ── 상태 ───────────────────────────────────────────────────── */
  let activeTab = 'all';
  let query = '';
  let lastFocused = null;
  let live = [];

  const $ = (sel, root = document) => root.querySelector(sel);
  const grid = $('#grid');
  const empty = $('#empty');
  const countEl = $('#results-count');
  const searchInput = $('#search');
  const clearBtn = $('#search-clear');
  const modal = $('#modal');

  const normalize = (s) => s.replace(/\s+/g, '').toLowerCase();

  const seasonLabelLong = (item) => SEASON[item.season].full;

  const priceText = (item) => {
    if (item.season === 1) return isFreeOpen() ? '무료' : '500원';
    return `${won(SEASON[item.season].price)}원`;
  };

  const badgeHTML = (item) => {
    if (item.season === 1) {
      return isFreeOpen()
        ? `<span class="card__badge card__badge--free">무료</span>`
        : `<span class="card__badge card__badge--paid">500원</span>`;
    }
    return `<span class="card__badge card__badge--paid">${won(SEASON[item.season].price)}원</span>`;
  };

  const cardHTML = (item) => `
    <article class="card" data-no="${item.no}">
      <div class="card__thumb">
        ${badgeHTML(item)}
        <span class="card__season">Season ${item.season}</span>
        <img src="${item.thumb}" alt="${item.title} 노션 템플릿 미리보기" width="600" height="450" loading="eager" decoding="async">
      </div>
      <div class="card__body">
        <p class="card__meta">
          <span>No.${String(item.no).padStart(2, '0')}</span>
          <span class="card__meta-sep" aria-hidden="true"></span>
          <span>${SEASON[item.season].name}</span>
        </p>
        <h3 class="card__title">${item.symbol} ${item.title}</h3>
        <p class="card__desc">${item.desc}</p>
        <div class="card__foot">
          <span class="card__more">자세히 보기
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span class="card__price ${item.season === 1 && isFreeOpen() ? 'card__price--free' : ''}">
            ${priceText(item)}${item.season === 1 && isFreeOpen() ? '<small>12/14까지</small>' : ''}
          </span>
        </div>
      </div>
      <button class="card__open" type="button" data-open="${item.no}" aria-label="${item.title} 미리보기 열기"></button>
    </article>`;

  /* ── 모음집 카드 ────────────────────────────────────────────── */
  const bundleCTA = (b) => {
    if (b.url) {
      return `<a class="btn btn--primary btn--full bundle__btn" href="${b.url}" target="_blank" rel="noopener">
        포스타입에서 받기
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><path d="M5 11l6-6M5.5 5H11v5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </a>`;
    }
    const label = Date.now() >= Date.parse(b.publishAt) ? '오픈 준비 중' : b.open;
    return `<span class="bundle__soon"><span aria-hidden="true">🔔</span>${label}</span>`;
  };

  const bundleHTML = (b) => `
    <article class="bundle${b.best ? ' bundle--best' : ''}">
      <div class="bundle__head">
        <span class="bundle__tag">${b.tag}</span>
        ${b.best ? '<span class="bundle__pick">추천</span>' : ''}
      </div>
      <h3 class="bundle__name">${b.name} <span class="bundle__count">${b.count}종</span></h3>
      <p class="bundle__desc">${b.desc}</p>
      <ul class="bundle__symbols" aria-hidden="true">${b.symbols.map((s) => `<li>${s}</li>`).join('')}</ul>
      <div class="bundle__prices">
        <span class="bundle__now">${won(b.price)}<small>원</small></span>
        <span class="bundle__was">${won(b.listPrice)}원</span>
      </div>
      <p class="bundle__off">${b.off}</p>
      <div class="bundle__foot">${bundleCTA(b)}</div>
    </article>`;

  let bundlesKey = null;
  const renderBundles = () => {
    const list = liveBundles();
    const section = $('#bundles');
    if (!section) return;
    const key = list.map((b) => b.key).join(',');
    if (key === bundlesKey) return;
    bundlesKey = key;

    section.hidden = list.length === 0;
    $('#bundle-grid').innerHTML = list.map(bundleHTML).join('');

    const navLink = $('#nav-bundles');
    const tab = $('#tab-bundles');
    if (navLink) navLink.hidden = list.length === 0;
    if (tab) tab.hidden = list.length === 0;

    /* 지금 열린 모음집 수만큼 섹션 문구·탭 숫자를 맞춘다 (12/16은 2종, 12/17부터 4종) */
    const countEl = $('#bundles-count');
    if (countEl) countEl.textContent = String(list.length);
    const tabCount = $('#tab-count-bundles');
    if (tabCount) tabCount.textContent = `(${list.length})`;
  };

  const goodsLive = () => GOODS;

  /* freeUntil 이 없는 상품은 무료 기간 없이 상시 판매한다 */
  const isFreeOpenFor = (g) => !!g.freeUntil && Date.now() <= g.freeUntil;

  const goodsHTML = (g) => {
    const published = Date.now() >= g.publishAt;
    const hasFree = !!g.freeUntil;
    const free = isFreeOpenFor(g);
    const paidFrom = g.paidFrom || '무료 배포 종료 후';
    const price = free ? '무료' : `${won(g.price)}원`;

    let priceNote;
    if (!published) {
      priceNote = hasFree
        ? `${kstLabel(g.publishAt)} 오픈 · ${g.freeLabel} · 이후 ${won(g.price)}원`
        : `${kstLabel(g.publishAt)} 오픈 · ${won(g.price)}원`;
    } else if (free) {
      priceNote = `${g.freeLabel} · ${paidFrom}부터 ${won(g.price)}원`;
    } else if (hasFree) {
      priceNote = `${paidFrom}부터 ${won(g.price)}원에 판매 중이에요`;
    } else {
      priceNote = g.note || `구매 후 바로 내려받아요 · ${won(g.price)}원`;
    }

    const dday = free
      ? `<span class="good__dday">${daysUntil(g.freeUntil) <= 0 ? 'D-DAY' : `D-${daysUntil(g.freeUntil)}`}</span>`
      : '';
    const badgeText = !published ? '오픈 준비 중' : (free ? '무료 배포 중' : `${won(g.price)}원`);
    const ctaText = !published
      ? '포스타입에서 곧 만나요'
      : `포스타입에서 ${free ? '무료로 받기' : '구매하기'}`;

    /* 공개 전에는 예약 글이 아직 열리지 않으므로 404 로 가는 링크 대신 준비 중 표시만 둔다 */
    const thumbInner = `
        <img src="${g.thumb}" alt="${g.alt}" width="600" height="450" loading="lazy" decoding="async">
        <span class="good__badge${free ? ' good__badge--free' : ''}">${badgeText}</span>`;
    const thumb = published
      ? `<a class="good__thumb" href="${g.url}" target="_blank" rel="noopener">${thumbInner}
      </a>`
      : `<div class="good__thumb">${thumbInner}
      </div>`;
    const cta = published
      ? `<a class="btn btn--primary btn--sm" href="${g.url}" target="_blank" rel="noopener">
            ${ctaText}
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"><path d="M5 11l6-6M5.5 5H11v5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>`
      : `<span class="btn btn--primary btn--sm btn--soon">${ctaText}</span>`;
    return `
    <article class="good">
      ${thumb}
      <div class="good__body">
        <p class="good__tag">${g.tag}</p>
        <h3 class="good__title">${g.title} ${dday}</h3>
        <p class="good__desc">${g.desc}</p>
        <ul class="good__points">${g.points.map((p) => `<li>${p}</li>`).join('')}</ul>
        <div class="good__foot">
          <div class="good__prices">
            <span class="good__price${free ? ' good__price--free' : ''}">${price}</span>
            <span class="good__note">${priceNote}</span>
          </div>
          ${cta}
        </div>
      </div>
    </article>`;
  };

  let goodsKey = null;
  const renderGoods = () => {
    const section = $('#goods');
    if (!section) return;
    const list = goodsLive();
    const key = list.map((g) => `${g.key}:${Date.now() >= g.publishAt ? 'live' : 'soon'}:${isFreeOpenFor(g) ? 'free' : 'paid'}`).join(',');
    if (key === goodsKey) return;
    goodsKey = key;

    section.hidden = list.length === 0;
    $('#goods-grid').innerHTML = list.map(goodsHTML).join('');
    const navLink = $('#nav-goods');
    if (navLink) navLink.hidden = list.length === 0;
    const tab = document.querySelector('.tab[data-tab="goods"]');
    if (tab) tab.hidden = list.length === 0;
  };

  /* ── 필터 & 렌더 ────────────────────────────────────────────── */
  const matches = (item) => {
    if (activeTab !== 'all' && activeTab !== `s${item.season}`) return false;
    if (!query) return true;
    const hay = normalize([
      item.title, item.desc, item.tags.join(' '), item.symbol,
      `시즌${item.season}`, `no${item.no}`, String(item.no),
      item.season === 1 ? '무료 free 500원' : '유료 500원',
    ].join(' '));
    return query.trim().split(/\s+/).map(normalize).every((word) => hay.includes(word));
  };

  const render = () => {
    const list = live.filter(matches);
    grid.innerHTML = list.map(cardHTML).join('');
    empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;

    const tabName = activeTab === 'all' ? '전체' : SEASON[activeTab.slice(1)].full;
    countEl.innerHTML = query
      ? `<strong>${list.length}개</strong>의 템플릿을 찾았어요`
      : activeTab === 'all'
        ? `전체 <strong>${list.length}개</strong> 템플릿`
        : `${tabName} · <strong>${list.length}개</strong>`;

    // 등장 애니메이션
    const cards = grid.querySelectorAll('.card');
    cards.forEach((card, i) => {
      card.classList.add('reveal');
      card.style.animationDelay = `${Math.min(i % 6, 5) * 45}ms`;
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        cards.forEach((card) => card.classList.add('is-in'));
      });
    });
  };

  /* ── 탭 · 헤더 문구 갱신 ────────────────────────────────────── */
  const seasonTabs = [...document.querySelectorAll('.tab[data-season]')];

  const applyState = () => {
    live = liveItems();
    const counts = { 1: 0, 2: 0, 3: 0 };
    live.forEach((item) => { counts[item.season] += 1; });

    // 시즌 탭: 공개된 게 하나도 없는 시즌은 숨긴다
    seasonTabs.forEach((tab) => {
      const season = tab.dataset.season;
      const has = counts[season] > 0;
      tab.hidden = !has;
      if (activeTab === `s${season}` && !has) activeTab = 'all';
    });

    const allCount = $('#tab-count-all');
    if (allCount) allCount.textContent = `(${counts[1] + counts[2] + counts[3]})`;

    const s1Count = $('#tab-count-s1');
    if (s1Count) s1Count.textContent = `(${counts[1]}/10)`;
    const s1Label = $('#tab-s1-label');
    if (s1Label) s1Label.textContent = isFreeOpen() ? '시즌 1 · 무료' : '시즌 1 · 500원';

    // 상단 공개 수 · 다음 공개 안내
    const openCount = $('#open-count');
    if (openCount) openCount.textContent = `${live.length}종`;
    const nextLine = $('#next-open');
    if (nextLine) {
      const next = ALL.find((item) => !isLive(item));
      nextLine.textContent = next
        ? `다음 공개 · ${kstLabel(next.publishAt)} ${next.symbol} ${next.title}`
        : '이제 30종이 모두 열렸어요.';
    }

    // 히어로 통계
    const statLive = $('#stat-live');
    if (statLive) statLive.innerHTML = `${live.length}<span>종</span>`;
    const statFree = $('#stat-free');
    if (statFree) {
      statFree.innerHTML = isFreeOpen() ? '무료<span>~12/14</span>' : '500<span>원부터</span>';
    }

    // 무료 D-day
    const dday = $('#promo-dday');
    const promo = $('#promo');
    if (promo && dday) {
      if (!isFreeOpen()) {
        promo.innerHTML = '<span class="promo__gift" aria-hidden="true">📚</span><span>시즌 1 무료 배포가 끝나 이제 500원이에요.</span>';
      } else if (dday.isConnected) {
        const left = daysLeft();
        dday.textContent = left <= 0 ? 'D-DAY' : `D-${left}`;
      }
    }

    // 히어로의 카톡 테마 무료 안내
    const xmasPromo = $('#promo-xmas');
    const xmasDday = $('#promo-xmas-dday');
    if (xmasPromo) {
      if (!isXmasFreeOpen()) {
        xmasPromo.innerHTML = '<span class="promo__gift" aria-hidden="true">🎄</span><span>단빵이 크리스마스 카톡 테마, 지금은 500원에 판매 중이에요.</span>';
      } else if (xmasDday && xmasDday.isConnected) {
        const left = daysUntil(XMAS_FREE_END);
        xmasDday.textContent = left <= 0 ? 'D-DAY' : `D-${left}`;
      }
    }

    // 손글씨 교정 연습지 무료 안내 — 무료 기간이 끝나면 배지에서 내린다
    const hwPromo = $('#promo-handwriting');
    if (hwPromo && Date.now() > HAND_FREE_END) hwPromo.remove();

    renderGoods();
    renderBundles();
  };

  /* ── 탭 ─────────────────────────────────────────────────────── */
  const tabs = [...document.querySelectorAll('.tab')];

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.tab === 'soon') {
        document.getElementById('coming-soon').scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (tab.dataset.tab === 'bundles') {
        document.getElementById('bundles').scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-pressed', String(on));
      });
      activeTab = tab.dataset.tab;
      render();
    });
  });

  /* ── 검색 ───────────────────────────────────────────────────── */
  let timer = 0;
  searchInput.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      query = searchInput.value.trim();
      clearBtn.hidden = !query;
      render();
    }, 90);
  });

  const resetSearch = () => {
    searchInput.value = '';
    query = '';
    clearBtn.hidden = true;
    render();
    searchInput.focus();
  };
  clearBtn.addEventListener('click', resetSearch);
  $('#empty-reset').addEventListener('click', () => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === 'all';
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-pressed', String(on));
    });
    activeTab = 'all';
    resetSearch();
  });

  /* ── 모달 ───────────────────────────────────────────────────── */
  const openModal = (no) => {
    const item = live.find((d) => d.no === no);
    if (!item) return;

    if (!modal.open) lastFocused = document.activeElement;

    const freeOpen = item.season === 1 && isFreeOpen();
    const chip = $('#modal-season');
    chip.textContent = seasonLabelLong(item);
    chip.className = 'chip' + (item.season === 1 ? '' : ' chip--paid');

    $('#modal-no').textContent = `No.${String(item.no).padStart(2, '0')}`;
    $('#modal-title').textContent = `${item.symbol} ${item.title}`;
    $('#modal-desc').textContent = item.desc;
    $('#modal-tags').innerHTML = item.tags.map((t) => `<li>${t}</li>`).join('');

    const related = live.filter((d) => d.season === item.season && d.no !== item.no).slice(0, 4);
    $('#modal-related').innerHTML = related.map((d) => `
      <li><button type="button" data-related="${d.no}">
        <span class="related__symbol" aria-hidden="true">${d.symbol}</span>
        <span class="related__title">${d.title}</span>
      </button></li>`).join('');

    const img = $('#modal-img');
    img.src = item.preview;
    img.alt = `${item.title} 노션 템플릿 전체 미리보기`;
    $('.modal__preview').scrollTop = 0;

    let price, note, cta;
    if (item.season === 1) {
      price = freeOpen ? '무료' : '500원';
      note = freeOpen
        ? `12월 14일까지 · 이후 500원`
        : '무료 배포가 끝나 500원에 판매 중이에요';
      cta = freeOpen ? '포스타입에서 바로 받기' : '포스타입에서 구매하기';
    } else {
      price = `${won(SEASON[item.season].price)}원`;
      note = '구매 후 노션 복제 링크가 열려요';
      cta = '포스타입에서 바로 구매하기';
    }
    $('#modal-price').textContent = price;
    $('#modal-price-note').textContent = note;
    $('#modal-cta-label').textContent = cta;
    $('#modal-cta').href = item.url;

    if (!modal.open) {
      modal.showModal();
      document.body.style.overflow = 'hidden';
      $('#modal-close').focus({ preventScroll: true });
    } else {
      $('.modal__body').scrollTop = 0;
    }
  };

  const closeModal = () => modal.close();

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (btn) openModal(Number(btn.dataset.open));
  });

  $('#modal-close').addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    const rel = e.target.closest('[data-related]');
    if (rel) {
      openModal(Number(rel.dataset.related));
      return;
    }
    // 백드롭 클릭 (dialog 자체가 눌린 경우)
    if (e.target === modal) {
      const r = modal.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right &&
                     e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) closeModal();
    }
  });

  modal.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  });

  /* ── 스크롤 / 등장 ──────────────────────────────────────────── */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    : null;

  const observeReveals = (root = document) => {
    root.querySelectorAll('.section__head, .steps, .coming__head, .soon, .bundle').forEach((el) => {
      if (el.dataset.revealReady) return;
      el.dataset.revealReady = '1';
      el.classList.add('reveal');
      if (io) io.observe(el); else el.classList.add('is-in');
    });
  };

  applyState();
  render();
  observeReveals();

  /* 17시·18시가 지나면 새 템플릿이 저절로 나타나도록 1분마다 확인 */
  setInterval(() => {
    if (liveItems().length !== live.length) {
      applyState();
      render();
      observeReveals();
    } else {
      applyState();
    }
  }, 60000);
})();
