/* ============================================================
   서진의 페이지 · 디지털 문구점 — catalog logic
   ============================================================ */
(() => {
  'use strict';

  const POSTYPE = 'https://www.postype.com/@twenty06/post/';
  /* 2026-12-14 23:59:59 KST 까지 무료 */
  const FREE_END = Date.UTC(2026, 11, 14, 14, 59, 59);
  const FREE_END_DAY = '2026-12-14';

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

  /* 시즌 2 — 라이프 (800원) */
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

  /* 시즌 3 — 커리어·살림 (1,000원) */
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
    }));

  const DATA = [
    ...build(S1, 1, 1),
    ...build(S2, 2, 11),
    ...build(S3, 3, 21),
  ];

  const SEASON = {
    1: { name: '시즌 1', full: '시즌 1 · 심플 데일리', price: 0 },
    2: { name: '시즌 2', full: '시즌 2 · 라이프', price: 800 },
    3: { name: '시즌 3', full: '시즌 3 · 커리어·살림', price: 1000 },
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
  const won = (n) => n.toLocaleString('ko-KR');

  /* ── 상태 ───────────────────────────────────────────── */
  let activeTab = 'all';
  let query = '';
  let lastFocused = null;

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

  /* ── 필터 & 렌더 ────────────────────────────────────── */
  const matches = (item) => {
    if (activeTab !== 'all' && activeTab !== `s${item.season}`) return false;
    if (!query) return true;
    const hay = normalize([
      item.title, item.desc, item.tags.join(' '), item.symbol,
      `시즌${item.season}`, `no${item.no}`, String(item.no),
      item.season === 1 ? '무료 free 500원' : item.season === 2 ? '유료 800원' : '유료 1000원 1,000원',
    ].join(' '));
    return query.trim().split(/\s+/).map(normalize).every((word) => hay.includes(word));
  };

  const render = () => {
    const list = DATA.filter(matches);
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

  /* ── 탭 ─────────────────────────────────────────────── */
  const tabs = [...document.querySelectorAll('.tab')];

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.tab === 'soon') {
        document.getElementById('coming-soon').scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  /* ── 검색 ───────────────────────────────────────────── */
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

  /* ── 모달 ───────────────────────────────────────────── */
  const openModal = (no) => {
    const item = DATA.find((d) => d.no === no);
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

    const related = DATA.filter((d) => d.season === item.season && d.no !== item.no).slice(0, 4);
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

  /* ── 무료 D-day ─────────────────────────────────────── */
  const promo = $('#promo');
  const dday = $('#promo-dday');
  const left = daysLeft();
  if (isFreeOpen()) {
    dday.textContent = left <= 0 ? 'D-DAY' : `D-${left}`;
  } else {
    promo.innerHTML = '<span class="promo__gift" aria-hidden="true">📚</span><span>시즌 1 무료 배포가 끝나 이제 500원이에요.</span>';
  }

  /* ── 스크롤 / 등장 ──────────────────────────────────── */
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

  document.querySelectorAll('.section__head, .steps, .coming__head, .soon').forEach((el) => {
    el.classList.add('reveal');
    if (io) io.observe(el); else el.classList.add('is-in');
  });

  render();
})();
