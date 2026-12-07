/* =========================================================
   타로 & 사주 — 유료 심화 리포트 (PRO)
   · 사주 심화: 10년 대운 · 세운(2년) · 분야별 상세 · 용신 개운법
   · 타로 심화: 추가 2장(장애물·조언) · 5장 종합 · 행동 조언
   · Polar Checkout Link 결제 + License Key API 검증 (1건 결제로 둘 다 열림)
   ========================================================= */
(function (window, document) {
  "use strict";

  const CONFIG = Object.assign(
    {
      checkoutUrl: "",
      organizationId: "",
      benefitId: "",
      portalUrl: "",
      priceText: "$2.99",
      // 기간제 이용권 — 결제일(또는 Polar expires_at)부터 accessDays일
      accessDays: 30,
      priceNote: "30일 이용권 · 타로 심화 + 사주 심화 모두 열림",
      productName: "타로 & 사주 심화 리포트",
      storageKey: "ceptall_pro_purchase_v1",
      previewParam: "preview",
      previewValue: "pro",
      apiBase: "https://api.polar.sh"
    },
    window.POLAR_CONFIG || {}
  );

  /* ---------- 기본 상수 ---------- */
  const ELS = ["wood", "fire", "earth", "metal", "water"];
  const ELN = { wood: "목", fire: "화", earth: "토", metal: "금", water: "수" };
  const ELFULL = { wood: "목(木)", fire: "화(火)", earth: "토(土)", metal: "금(金)", water: "수(水)" };
  const GAN_EL = {
    甲: "wood", 乙: "wood", 丙: "fire", 丁: "fire", 戊: "earth",
    己: "earth", 庚: "metal", 辛: "metal", 壬: "water", 癸: "water"
  };
  const GAN_YANG = { 甲: 1, 乙: 0, 丙: 1, 丁: 0, 戊: 1, 己: 0, 庚: 1, 辛: 0, 壬: 1, 癸: 0 };
  const ZHI_EL = {
    子: "water", 丑: "earth", 寅: "wood", 卯: "wood", 辰: "earth", 巳: "fire",
    午: "fire", 未: "earth", 申: "metal", 酉: "metal", 戌: "earth", 亥: "water"
  };
  const ZHI_YANG = { 子: 1, 丑: 0, 寅: 1, 卯: 0, 辰: 1, 巳: 0, 午: 1, 未: 0, 申: 1, 酉: 0, 戌: 1, 亥: 0 };
  const SHENG = { wood: "fire", fire: "earth", earth: "metal", metal: "water", water: "wood" }; // A가 B를 생
  const GEN = { fire: "wood", earth: "fire", metal: "earth", water: "metal", wood: "water" }; // B가 A를 생
  const KE = { wood: "earth", earth: "water", water: "fire", fire: "metal", metal: "wood" }; // A가 B를 극
  const INV_KE = { earth: "wood", water: "earth", fire: "water", metal: "fire", wood: "metal" }; // B가 A를 극
  const CHONG = { 子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅", 卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳" };
  const HAP = { 子: "丑", 丑: "子", 寅: "亥", 亥: "寅", 卯: "戌", 戌: "卯", 辰: "酉", 酉: "辰", 巳: "申", 申: "巳", 午: "未", 未: "午" };
  const TG_GROUP = {
    비견: "비겁", 겁재: "비겁", 식신: "식상", 상관: "식상",
    편재: "재성", 정재: "재성", 편관: "관성", 정관: "관성", 편인: "인성", 정인: "인성"
  };
  // 한글 받침 여부로 조사를 고른다 (예: 정재 → 로, 정관 → 으로)
  function hasBatchim(word) {
    const w = String(word || "").trim();
    if (!w) return false;
    const c = w.charCodeAt(w.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return false;
    return (c - 0xac00) % 28 !== 0;
  }
  function ro(word) { return word + (hasBatchim(word) ? "으로" : "로"); }
  function eun(word) { return word + (hasBatchim(word) ? "은" : "는"); }
  function iga(word) { return word + (hasBatchim(word) ? "이" : "가"); }

  const ORGAN = {
    wood: "간·담낭, 눈과 근육", fire: "심장·혈관, 시력과 수면",
    earth: "위·비장, 소화와 피부 장벽", metal: "폐·대장, 피부와 호흡기",
    water: "신장·방광, 허리와 관절"
  };

  // 오행이 과할 때 먼저 나타나는 신호
  const EXCESS = {
    wood: "눈과 근육의 긴장, 짜증과 조급함",
    fire: "얼굴 열감과 불면, 두근거림",
    earth: "더부룩한 소화와 체중 증가, 무거운 몸",
    metal: "건조함과 피부 트러블, 마른기침",
    water: "냉증과 부종, 잦은 소변과 허리 시림"
  };

  const TG_DO = {
    재성: ["수입·지출 장부를 새로 만들기", "계약·견적을 다시 협상해보기"],
    관성: ["자격·평가·승진 준비를 구체화하기", "역할을 문서로 정리해 보고하기"],
    식상: ["새 콘텐츠·기획을 하나 시작하기", "말로만 하던 제안을 실제로 꺼내기"],
    인성: ["배움에 시간과 돈을 배정하기", "도움을 청할 사람을 한 명 정하기"],
    비겁: ["동료와 함께할 프로젝트를 잡기", "내 몫과 경계를 분명히 말하기"]
  };

  const SIBG = {
    비겁: {
      theme: "내 힘으로 밀고 나가는 기운",
      open: "동료·친구와 손잡는 일이 성과로 이어지고, 내 이름을 걸고 시작한 일이 힘을 받아요.",
      care: "경쟁과 자존심 싸움이 생기기 쉬워요. 몫과 역할을 처음에 정해두면 다툼이 줄어요."
    },
    식상: {
      theme: "표현하고 만들어내는 기운",
      open: "기획·콘텐츠·영업처럼 내 생각을 밖으로 꺼내는 일이 잘 풀려요. 새 시도가 환영받는 때예요.",
      care: "말이 앞서거나 일을 벌이기만 하고 마무리가 약해지기 쉬워요. 하나를 끝내고 다음으로 넘어가세요."
    },
    재성: {
      theme: "현실의 결실을 거두는 기운",
      open: "돈이 도는 자리에 서게 돼요. 수입원을 넓히거나 계약·거래를 정리하기에 좋은 때예요.",
      care: "욕심이 앞서면 지출도 같이 커져요. 들어온 것의 절반은 건드리지 않는 규칙이 필요해요."
    },
    관성: {
      theme: "책임과 자리를 얻는 기운",
      open: "평가받는 자리와 조직에서의 역할이 커져요. 승진·시험·공식 절차에 유리한 때예요.",
      care: "부담과 압박이 늘어나요. 혼자 다 짊어지지 말고 위로 보고하는 습관을 들이세요."
    },
    인성: {
      theme: "배우고 채우는 기운",
      open: "공부·자격·문서·사람의 도움이 힘이 되는 때예요. 실력의 바탕을 다지기 좋아요.",
      care: "생각이 늘어 실행이 늦어지기 쉬워요. 결정할 기한을 먼저 정해두세요."
    }
  };

  const REMEDY = {
    wood: {
      color: "포레스트 그린", hex: "#2f5d4a", color2: "올리브 그린",
      dir: "동쪽", nums: "3 · 8", time: "아침 5~9시", season: "봄",
      food: "새싹채소 · 녹차 · 신맛", place: "공원 · 숲 · 서점 · 도서관",
      item: "화분 · 나무 소품 · 초록 계열 옷",
      act: [
        "기상 직후 15분 걷기로 하루를 열기 (목 기운은 아침에 자라요)",
        "새로 배우는 것 하나를 3개월짜리로 정해 꾸준히 이어가기",
        "책상 왼쪽에 화분이나 나뭇가지 소품 두기"
      ],
      avoid: "밤늦게 예리한 것을 다루거나 결정을 서두르는 일",
      money: "나무를 키우듯 돈을 키우는 방식이 맞아요. 매달 같은 날 자동이체로 적립하고, 오래 키울 자산에 먼저 넣으세요.",
      work: "직무를 넓히고 새로 배우는 쪽으로 움직이면 기회가 열려요. 기획·교육·콘텐츠처럼 키우는 일이 잘 맞아요.",
      love: "관계도 천천히 자라는 쪽이 편해요. 급하게 마음을 확인받으려 하기보다 함께하는 시간을 늘리는 게 효과적이에요.",
      health: "간과 근육이 피로를 먼저 알려요. 스트레칭과 눈 휴식, 음주 간격을 챙기세요."
    },
    fire: {
      color: "코랄 레드", hex: "#e8765f", color2: "버건디",
      dir: "남쪽", nums: "2 · 7", time: "낮 11~13시", season: "여름",
      food: "따뜻한 차 · 붉은 과일 · 쓴맛", place: "햇빛 드는 창가 · 카페 · 운동장",
      item: "붉은 계열 소품 · 조명 · 향초",
      act: [
        "오전에 햇빛 10분 쬐기 (화 기운은 빛을 받아야 살아나요)",
        "좋아하는 사람과 짧게라도 얼굴 보고 이야기하기",
        "집 안 어두운 곳에 조명 하나 더 밝히기"
      ],
      avoid: "밤새 화면을 보거나 흥분 상태로 말을 쏟아내는 일",
      money: "들어오면 바로 쓰는 습관이 있어요. 통장을 둘로 나눠 쓸 돈과 남길 돈을 물리적으로 분리하세요.",
      work: "사람 앞에 서는 일, 발표와 영업에서 힘이 나요. 다만 감정이 앞선 말은 하루 묵혔다 보내세요.",
      love: "표현이 빠르고 뜨거운 대신 식는 것도 빨라요. 관계의 온도를 매일 조금씩 유지하는 쪽이 오래가요.",
      health: "심장과 수면이 먼저 지쳐요. 늦은 카페인과 야식을 줄이고 잠드는 시간을 고정하세요."
    },
    earth: {
      color: "황토 베이지", hex: "#c9a25e", color2: "샴페인 골드",
      dir: "중앙(집·사무실의 중심)", nums: "5 · 10", time: "오후 1~3시", season: "환절기",
      food: "단호박 · 곡물 · 뿌리채소 · 단맛", place: "흙과 돌이 있는 곳 · 오래된 동네 · 시장",
      item: "도자기 · 황토색 소품 · 두꺼운 매트",
      act: [
        "하루 한 끼는 천천히 앉아서 먹기 (토 기운은 소화에서 시작해요)",
        "정리되지 않은 서랍 하나를 비우기",
        "발바닥이 느껴지는 신발을 신고 20분 걷기"
      ],
      avoid: "끼니를 거르거나 걱정을 혼자 오래 곱씹는 일",
      money: "부동산·예적금처럼 묵히는 쪽이 잘 맞아요. 다만 기회 앞에서 결단이 늦어지니 매수·매도 기준을 미리 숫자로 정해두세요.",
      work: "맡은 일을 끝까지 해내는 힘이 강점이에요. 새 일을 벌이기보다 이미 하고 있는 일의 완성도를 올릴 때 성과가 커져요.",
      love: "챙기고 돌보는 방식으로 마음을 표현해요. 상대가 원하는 게 돌봄인지 함께 있는 시간인지 한 번 물어보세요.",
      health: "위와 소화가 먼저 신호를 보내요. 식사 시간을 일정하게 하고 늦은 야식을 끊는 것만으로도 달라져요."
    },
    metal: {
      color: "실버 화이트", hex: "#dfe3ee", color2: "차콜 그레이",
      dir: "서쪽", nums: "4 · 9", time: "저녁 5~7시", season: "가을",
      food: "배 · 무 · 도라지 · 매운맛(적당히)", place: "정돈된 사무실 · 전시장 · 백화점",
      item: "금속 소품 · 시계 · 흰 셔츠",
      act: [
        "하루 끝에 10분 정리 루틴 만들기 (금 기운은 비울 때 맑아져요)",
        "안 쓰는 물건 세 가지를 오늘 처분하기",
        "숨을 길게 내쉬는 호흡 5분"
      ],
      avoid: "말로 사람을 베는 일, 밤늦게 결론을 내리는 습관",
      money: "결단이 빠른 대신 손실도 빨리 확정해요. 손절과 익절 기준을 숫자로 정해두면 수익이 남습니다.",
      work: "기준을 세우고 정리하는 일에서 빛나요. 사람을 다루는 일은 표현을 한 겹 부드럽게 하면 결과가 달라져요.",
      love: "표현이 간결해서 오해를 사기 쉬워요. 짧아도 자주, 다정하게 말하는 연습이 관계를 지켜줘요.",
      health: "폐와 피부가 약해지기 쉬워요. 실내 습도와 환기, 충분한 수면을 우선하세요."
    },
    water: {
      color: "딥 네이비", hex: "#26314f", color2: "스카이 블루",
      dir: "북쪽", nums: "1 · 6", time: "밤 9~11시", season: "겨울",
      food: "해조류 · 검은콩 · 조개 · 짠맛(적게)", place: "물가 · 도서관 열람실 · 조용한 방",
      item: "유리 · 거울 · 검정 계열 소품",
      act: [
        "잠들기 전 10분, 오늘 있었던 일을 글로 흘려보내기",
        "물을 자주 마시고 하루 한 번은 물소리 있는 곳에 가보기",
        "결정 전에 하루 묵히는 규칙 만들기"
      ],
      avoid: "생각만 오래 쌓아두기, 늦은 밤의 즉흥 결정",
      money: "여러 곳에서 흘러 들어오는 구조가 잘 맞아요. 다만 새는 곳을 막지 않으면 총량이 줄어요. 구독과 소액 결제부터 점검하세요.",
      work: "정보를 모으고 흐름을 읽는 일에 강해요. 다만 시작이 늦어지니 기한을 먼저 캘린더에 박아두세요.",
      love: "마음이 깊은 대신 표현이 늦어요. 느낌을 말로 옮기는 연습이 관계의 오해를 줄여요.",
      health: "신장과 허리가 먼저 지쳐요. 수분과 허리 스트레칭, 밤 시간대의 과로를 조심하세요."
    }
  };

  /* ---------- 상태 ---------- */
  const state = {
    preview: false,
    purch: null,
    expired: false,
    saju: null,
    tarot: null,
    sheetKind: "saju",
    busy: false
  };

  /* ---------- 유틸 ---------- */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const round = (v) => Math.round(v);
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function sync() {
    // iframe 임베드 시 부모 페이지 높이 동기화 (이중 스크롤 방지)
    if (typeof window.ceptallSyncHeight === "function") {
      requestAnimationFrame(function () {
        try { window.ceptallSyncHeight(); } catch (e) {}
      });
    }
  }
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(el._pt);
    el._pt = setTimeout(() => el.classList.remove("on"), 2400);
  }

  /* ---------- 결제 기록 (Polar License Key) ---------- */
  function loadPurchase() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || !(d.licenseKey || d.code)) return null;
      return d;
    } catch (e) {
      return null;
    }
  }
  function savePurchase(rec) {
    state.purch = rec;
    state.expired = false;
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(rec)); } catch (e) {}
  }
  function clearPurchase() {
    state.purch = null;
    try { localStorage.removeItem(CONFIG.storageKey); } catch (e) {}
  }
  // 기간제 이용권 — 만료 시각(없으면 확인 시점 + accessDays)이 지나면 잠근다
  function recordExpiry(rec) {
    if (!rec) return null;
    if (rec.expiresAt) {
      const t = Date.parse(rec.expiresAt);
      if (!isNaN(t)) return t;
    }
    const at = Date.parse(rec.at || "");
    const days = Number(CONFIG.accessDays);
    if (!isNaN(at) && days > 0) return at + days * 86400000;
    return null;
  }
  function recordValid(rec) {
    if (!rec || !(rec.licenseKey || rec.code)) return false;
    if (rec.status && rec.status !== "granted") return false;
    const t = recordExpiry(rec);
    return t === null || t > Date.now();
  }
  function expirePurchase() {
    state.purch = null;
    state.expired = true;
    try { localStorage.removeItem(CONFIG.storageKey); } catch (e) {}
  }
  function fmtDay(iso) {
    const t = Date.parse(iso || "");
    if (isNaN(t)) return "";
    const d = new Date(t);
    return d.getFullYear() + "." + ("0" + (d.getMonth() + 1)).slice(-2) + "." + ("0" + d.getDate()).slice(-2);
  }
  function isUnlocked() {
    return !!(state.preview || recordValid(state.purch));
  }
  function maskCode(c) {
    if (!c) return "";
    const s = String(c);
    if (s.length <= 12) return s;
    return s.slice(0, 6) + "…" + s.slice(-4);
  }

  /* ---------- Polar 이용권 코드 검증 ----------
     고객용 공개 엔드포인트만 사용한다 (인증 토큰 없음, 브라우저에서 호출 가능).
       POST {apiBase}/v1/customer-portal/license-keys/validate  200 = 유효 / 404 = 무효
       POST {apiBase}/v1/customer-portal/license-keys/activate  (기기 활성화 한도가 켜진 상품일 때)
     요청 본문: { key, organization_id, benefit_id? }
  ------------------------------------------------ */
  function polarReady() {
    return !!(CONFIG.organizationId && String(CONFIG.organizationId).trim());
  }
  function polarUrl(path) {
    const base = String(CONFIG.apiBase || "https://api.polar.sh").replace(/\/+$/, "");
    return base + "/v1/customer-portal/license-keys/" + path;
  }
  function polarBody(key) {
    const body = { key: key, organization_id: String(CONFIG.organizationId).trim() };
    if (CONFIG.benefitId) body.benefit_id = String(CONFIG.benefitId).trim();
    return body;
  }
  function deviceLabel() {
    const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
    return "ceptall web · " + (/iPhone|iPad|Android/i.test(ua) ? "mobile" : "desktop");
  }

  async function polarCall(path, body) {
    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
    try {
      const res = await fetch(polarUrl(path), {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ctl ? ctl.signal : undefined,
        cache: "no-store",
        credentials: "omit"
      });
      const data = await res.json().catch(function () { return null; });
      return { ok: res.ok, status: res.status, data: data || {} };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function acceptedRecord(key, activationId, data) {
    const d = data || {};
    const rec = {
      licenseKey: key,
      code: key,
      activationId: activationId || (d.activation && d.activation.id) || "",
      customerId: d.customer_id || "",
      status: d.status || "granted",
      expiresAt: d.expires_at || null,
      product: CONFIG.productName,
      at: new Date().toISOString()
    };
    // Polar가 만료 시각을 주지 않으면 확인 시점부터 accessDays일로 계산한다.
    if (!rec.expiresAt && Number(CONFIG.accessDays) > 0)
      rec.expiresAt = new Date(Date.parse(rec.at) + Number(CONFIG.accessDays) * 86400000).toISOString();
    rec.checkedAt = rec.at;
    return rec;
  }

  // 이용권 코드(License Key)를 Polar로 확인한다. validate → (404면) activate
  async function verifyLicense(rawKey) {
    const typed = String(rawKey || "").trim();
    if (!typed) return { ok: false, msg: "이용권 코드를 입력해 주세요." };
    if (!polarReady())
      return {
        ok: false,
        msg: "Polar 연동 준비 중이에요. Organization ID가 연결되면 이용권 코드를 바로 확인할 수 있어요."
      };

    // 코드는 대문자로 발급되므로, 소문자로 붙여넣은 경우 한 번 더 시도한다.
    const tries = [typed];
    const upper = typed.toUpperCase();
    if (upper !== typed) tries.push(upper);

    let notFound = false;
    let netError = false;
    let serverError = false;

    for (let i = 0; i < tries.length; i++) {
      let r;
      try {
        r = await polarCall("validate", polarBody(tries[i]));
      } catch (e) {
        netError = true;
        break;
      }
      if (r.ok) {
        const rec = acceptedRecord(tries[i], "", r.data);
        if (!recordValid(rec))
          return { ok: false, msg: "이용권 코드의 이용 기간이 끝났거나 사용이 중지됐어요. Polar 고객 포털에서 상태를 확인하거나 새 이용권을 구매해 주세요." };
        return {
          ok: true,
          rec: rec,
          data: r.data,
          msg: "이용권 코드가 확인됐어요. 심화 리포트를 열었습니다."
        };
      }
      if (r.status === 404) { notFound = true; continue; }
      if (r.status === 400)
        return { ok: false, msg: "이용권 코드의 사용 한도를 넘었어요. Polar 고객 포털에서 남은 사용량을 확인해 주세요." };
      if (r.status === 422) {
        // 대개 organization_id(UUID) 설정 오류다.
        const bad = JSON.stringify((r.data && r.data.detail) || "");
        if (bad.indexOf("organization_id") >= 0)
          return { ok: false, msg: "Polar 설정(Organization ID)이 올바르지 않아요. 운영자가 assets/pro-config.js의 organizationId를 확인해야 합니다." };
        return { ok: false, msg: "이용권 코드 형식이 맞지 않아요. 결제 메일의 코드를 그대로 복사해 붙여넣어 주세요." };
      }
      if (r.status >= 500) { serverError = true; break; }
      notFound = true;
    }

    // 404는 '없는 코드'이거나 '기기 활성화가 먼저 필요함'일 수 있다.
    // 활성화 한도가 켜진 상품이면 activate가 200으로 응답하고, 아니면 403이 온다.
    if (notFound && !netError && !serverError) {
      for (let i = 0; i < tries.length; i++) {
        let a;
        try {
          a = await polarCall("activate", Object.assign(polarBody(tries[i]), { label: deviceLabel() }));
        } catch (e) {
          netError = true;
          break;
        }
        if (a.ok) {
          const actId = (a.data && a.data.id) || "";
          const lk = (a.data && a.data.license_key) || a.data || {};
          const rec = acceptedRecord(tries[i], actId, lk);
          if (!recordValid(rec))
            return { ok: false, msg: "이용권 코드의 이용 기간이 끝났거나 사용이 중지됐어요. Polar 고객 포털에서 상태를 확인하거나 새 이용권을 구매해 주세요." };
          return {
            ok: true,
            rec: rec,
            data: a.data,
            msg: "이용권 코드가 확인됐어요. 심화 리포트를 열었습니다."
          };
        }
        if (a.status >= 500) { serverError = true; break; }
        // 403(활성화 미지원·한도 초과) · 404(없는 코드) → 다음 후보로 넘어간다
      }
    }

    if (netError)
      return { ok: false, msg: "Polar에 연결하지 못했어요. 네트워크를 확인한 뒤 다시 시도해 주세요." };
    if (serverError)
      return { ok: false, msg: "Polar가 응답하지 않아요. 잠시 후 다시 시도해 주세요." };
    return {
      ok: false,
      msg: "이용권 코드를 확인하지 못했어요. 결제 완료 메일이나 Polar 고객 포털에 있는 코드를 그대로 붙여넣어 주세요."
    };
  }

  /* ---------- 페이지 로드 시 기간 · 상태 재검증 ----------
     · 저장된 만료 시각이 지났으면 네트워크 없이 바로 잠근다.
     · Polar에 다시 물어 status가 granted가 아니면 잠근다.
     · 네트워크·서버 오류에서는 결제한 사람을 잠그지 않도록 저장된 기록을 둔다.
  ------------------------------------------------ */
  async function revalidatePurchase() {
    const rec = state.purch;
    if (!rec || state.preview) return;
    const exp = recordExpiry(rec);
    if (exp !== null && exp <= Date.now()) { expirePurchase(); return; }
    if (!polarReady()) return;
    const key = rec.licenseKey || rec.code;
    let r;
    try {
      r = await polarCall("validate", polarBody(key));
    } catch (e) {
      return;
    }
    if (r.ok) {
      const d = r.data || {};
      const status = d.status || "granted";
      if (status !== "granted") { expirePurchase(); return; }
      const next = Object.assign({}, rec, {
        status: status,
        expiresAt: d.expires_at || rec.expiresAt || null,
        checkedAt: new Date().toISOString()
      });
      if (!recordValid(next)) { expirePurchase(); return; }
      savePurchase(next);
      return;
    }
    if (r.status === 404) {
      // 기기 활성화가 필요한 상품이면 validate가 404다. activate로 한 번 더 확인한다.
      let a;
      try {
        a = await polarCall("activate", Object.assign(polarBody(key), { label: deviceLabel() }));
      } catch (e) {
        return;
      }
      if (a.ok) {
        const lk = (a.data && a.data.license_key) || a.data || {};
        const next = Object.assign({}, rec, {
          status: lk.status || "granted",
          expiresAt: lk.expires_at || rec.expiresAt || null,
          checkedAt: new Date().toISOString()
        });
        if (!recordValid(next)) { expirePurchase(); return; }
        savePurchase(next);
        return;
      }
      if (a.status === 404) { expirePurchase(); return; } // 없는 코드 = 회수·삭제된 이용권
      return; // 403(활성화 한도) 등은 저장된 기록 유지
    }
    // 5xx·기타 오류는 서버 점검으로 보고 저장된 기록을 유지한다.
  }

  /* =========================================================
     사주 분석
     ========================================================= */
  function tenGod(dayGan, other) {
    if (!GAN_EL[other]) return "";
    const de = GAN_EL[dayGan];
    const oe = GAN_EL[other];
    const same = GAN_YANG[dayGan] === GAN_YANG[other];
    if (oe === de) return same ? "비견" : "겁재";
    if (SHENG[de] === oe) return same ? "식신" : "상관";
    if (KE[de] === oe) return same ? "편재" : "정재";
    if (KE[oe] === de) return same ? "편관" : "정관";
    if (SHENG[oe] === de) return same ? "편인" : "정인";
    return "";
  }
  // 지지는 본기 오행을 글자로 써서 십성을 구한다
  function zhiTenGod(dayGan, zhi) {
    const el = ZHI_EL[zhi];
    if (!el) return "";
    const de = GAN_EL[dayGan];
    const same = GAN_YANG[dayGan] === (ZHI_YANG[zhi] === 1);
    if (el === de) return same ? "비견" : "겁재";
    if (SHENG[de] === el) return same ? "식신" : "상관";
    if (KE[de] === el) return same ? "편재" : "정재";
    if (KE[el] === de) return same ? "편관" : "정관";
    if (SHENG[el] === de) return same ? "편인" : "정인";
    return "";
  }

  function yearGanZhi(year) {
    try {
      return Solar.fromYmd(year, 7, 1).getLunar().getYearInGanZhiExact();
    } catch (e) {
      return "";
    }
  }

  function analyzeSaju(s) {
    const dayGan = s.dayGan;
    const dayEl = GAN_EL[dayGan];
    const pct = s.pct || {};
    const cnt = s.cnt || {};
    const gender = s.gender === 0 ? 0 : 1;

    // 원국 (년·월·일·시 순)
    const order = ["년", "월", "일", "시"];
    const src = {};
    (s.pillars || []).forEach((p) => (src[p.pos] = p));
    const chart = order.map((pos) => {
      const p = src[pos] || { pos: pos, gan: "", zhi: "", na: "", known: false };
      return {
        pos: pos,
        gan: p.gan,
        zhi: p.zhi,
        na: p.na,
        known: p.known,
        ganEl: GAN_EL[p.gan] || null,
        zhiEl: ZHI_EL[p.zhi] || null,
        tg: p.known ? tenGod(dayGan, p.gan) : "",
        ztg: p.known ? zhiTenGod(dayGan, p.zhi) : ""
      };
    });

    // 신강·신약
    const support = (pct[dayEl] || 0) + (pct[GEN[dayEl]] || 0);
    const strength = support >= 56 ? "strong" : support <= 42 ? "weak" : "balanced";

    // 용신 / 희신 / 기신 (억부 요약)
    const candStrong = [KE[dayEl], INV_KE[dayEl], SHENG[dayEl]];
    const candWeak = [dayEl, GEN[dayEl]];
    const byPct = (a, b) => (pct[a] || 0) - (pct[b] || 0);
    let yongEl, huiEl, giEl;
    if (strength === "strong") {
      const c = candStrong.slice().sort(byPct);
      yongEl = c[0];
      huiEl = c[1];
      giEl = [dayEl, GEN[dayEl]].sort((a, b) => (pct[b] || 0) - (pct[a] || 0))[0];
    } else if (strength === "weak") {
      const c = candWeak.slice().sort(byPct);
      yongEl = c[0];
      huiEl = c[1];
      giEl = candStrong.slice().sort((a, b) => (pct[b] || 0) - (pct[a] || 0))[0];
    } else {
      yongEl = ELS.slice().sort(byPct)[0];
      huiEl = ELS.slice().sort(byPct)[1];
      giEl = ELS.slice().sort((a, b) => (pct[b] || 0) - (pct[a] || 0))[0];
    }
    if (giEl === yongEl) giEl = ELS.filter((e) => e !== yongEl).sort((a, b) => (pct[b] || 0) - (pct[a] || 0))[0];

    const A = {
      dayGan, dayEl, pct, cnt, gender, chart, support, strength,
      yongEl, huiEl, giEl,
      jaeEl: KE[dayEl], gwanEl: INV_KE[dayEl],
      spouseEl: gender === 1 ? KE[dayEl] : INV_KE[dayEl],
      bioEl: gender === 1 ? INV_KE[dayEl] : KE[dayEl],
      strongest: ELS.slice().sort((a, b) => (pct[b] || 0) - (pct[a] || 0))[0],
      weakest: ELS.slice().sort(byPct)[0],
      chong: [], hap: []
    };

    // 원국 지지 관계
    const zhis = chart.filter((c) => c.known && c.zhi);
    for (let i = 0; i < zhis.length; i++) {
      for (let j = i + 1; j < zhis.length; j++) {
        if (CHONG[zhis[i].zhi] === zhis[j].zhi) A.chong.push(zhis[i].pos + "지·" + zhis[j].pos + "지 충");
        if (HAP[zhis[i].zhi] === zhis[j].zhi) A.hap.push(zhis[i].pos + "지·" + zhis[j].pos + "지 합");
      }
    }

    // 대운
    A.yun = { list: [], startAge: null, forward: null, note: "", usable: false };
    try {
      const yun = s.ec.getYun(gender, 1);
      A.yun.forward = !!yun.isForward();
      const dy = yun.getDaYun(9) || [];
      A.yun.usable = dy.length > 1;
      if (dy.length > 1) A.yun.startAge = dy[1].getStartAge();
      for (let i = 1; i < dy.length; i++) {
        const d = dy[i];
        const gz = d.getGanZhi();
        if (!gz) continue;
        const ganEl = GAN_EL[gz.charAt(0)];
        const zhiEl = ZHI_EL[gz.charAt(1)];
        const item = {
          gz, ganEl, zhiEl,
          gan: gz.charAt(0), zhi: gz.charAt(1),
          startYear: d.getStartYear(), endYear: d.getEndYear(),
          startAge: d.getStartAge(), endAge: d.getEndAge(),
          tg: tenGod(dayGan, gz.charAt(0)),
          ztg: zhiTenGod(dayGan, gz.charAt(1))
        };
        item.chong = [];
        zhis.forEach((c) => {
          if (CHONG[c.zhi] === gz.charAt(1)) item.chong.push(c.pos + "지 " + c.zhi);
        });
        item.score = clamp(luckScore(ganEl, zhiEl, A) - item.chong.length * 5, 28, 96);
        item.lv = lvOf(item.score);
        A.yun.list.push(item);
      }
    } catch (e) {
      A.yun.note = "출생 시간이 없어 대운의 출발 시점은 어림값으로 계산했어요.";
    }
    if (!A.yun.usable) A.yun.note = "대운을 계산하지 못했어요. 생년월일을 다시 확인해 주세요.";
    const nowY = new Date().getFullYear();
    A.yun.nowIndex = -1;
    A.yun.list.forEach((d, i) => {
      if (nowY >= d.startYear && nowY <= d.endYear) A.yun.nowIndex = i;
    });

    // 세운: 올해 · 내년
    A.years = [];
    [nowY, nowY + 1].forEach((y) => {
      const gz = yearGanZhi(y);
      if (!gz || gz.length < 2) return;
      const ganEl = GAN_EL[gz.charAt(0)];
      const zhiEl = ZHI_EL[gz.charAt(1)];
      const yr = {
        y, gz, gan: gz.charAt(0), zhi: gz.charAt(1), ganEl, zhiEl,
        tg: tenGod(dayGan, gz.charAt(0)),
        ztg: zhiTenGod(dayGan, gz.charAt(1)),
        chong: [], hap: []
      };
      zhis.forEach((c) => {
        if (CHONG[c.zhi] === gz.charAt(1)) yr.chong.push(c.pos + "지 " + c.zhi);
        if (HAP[c.zhi] === gz.charAt(1)) yr.hap.push(c.pos + "지 " + c.zhi);
      });
      yr.score = clamp(luckScore(ganEl, zhiEl, A) - yr.chong.length * 6 + yr.hap.length * 2, 28, 96);
      yr.lv = lvOf(yr.score);
      A.years.push(yr);
    });

    A.nowYear = A.years[0] || null;
    A.nextYear = A.years[1] || null;
    A.fields = buildFields(A);
    return A;
  }

  function relDelta(elA, A) {
    const de = A.dayEl;
    if (elA === de) return A.strength === "strong" ? -2 : 6;
    if (SHENG[elA] === de) return 8; // 인성: 나를 생함
    if (SHENG[de] === elA) return 4; // 식상
    if (KE[de] === elA) return A.strength === "strong" ? 7 : 2; // 재성
    if (KE[elA] === de) return A.strength === "weak" ? 7 : 4; // 관성
    return 0;
  }
  function luckScore(ganEl, zhiEl, A) {
    let sc = 55;
    sc += relDelta(ganEl, A) * 1.7;
    sc += relDelta(zhiEl, A) * 1.4;
    if (ganEl === A.yongEl) sc += 13; else if (ganEl === A.huiEl) sc += 6;
    if (zhiEl === A.yongEl) sc += 9; else if (zhiEl === A.huiEl) sc += 4;
    if (ganEl === A.giEl) sc -= 9;
    if (zhiEl === A.giEl) sc -= 6;
    if ((A.pct[ganEl] || 0) >= 40) sc -= 4;
    return clamp(round(sc), 28, 96);
  }
  function lvOf(score) {
    if (score >= 78) return { k: "good", label: "좋음" };
    if (score >= 62) return { k: "mid", label: "무난" };
    if (score >= 48) return { k: "care", label: "주의" };
    return { k: "care", label: "조심" };
  }
  function stageOf(age) {
    if (age < 10) return "환경이 성격의 바탕을 만드는 시기예요.";
    if (age < 20) return "배움과 관계의 틀이 잡히는 시기예요.";
    if (age < 30) return "자리를 잡고 시야를 넓히는 시기예요.";
    if (age < 40) return "실력을 쌓아 이름을 만드는 시기예요.";
    if (age < 50) return "결과를 거두고 판을 키우는 시기예요.";
    if (age < 60) return "쌓은 것을 지키며 사람을 키우는 시기예요.";
    if (age < 70) return "내려놓는 법과 즐기는 법을 배우는 시기예요.";
    return "편안함과 건강이 가장 큰 재산이 되는 시기예요.";
  }

  function yongsinLine(A, els) {
    const hit = els.filter(Boolean);
    if (hit.indexOf(A.yongEl) >= 0)
      return "이 흐름에는 이 사주의 열쇠인 " + ELFULL[A.yongEl] + " 기운이 들어와, 막혀 있던 부분이 풀리는 흐름이 만들어져요.";
    if (hit.indexOf(A.huiEl) >= 0)
      return "희신인 " + ELFULL[A.huiEl] + " 기운이 함께해 힘을 보태주는 흐름이에요.";
    if (hit.indexOf(A.giEl) >= 0)
      return "기신인 " + ELFULL[A.giEl] + " 기운이 세지는 때라, 같은 자리에서 반복되는 실수를 조심해야 해요.";
    return "열쇠가 되는 " + ELFULL[A.yongEl] + " 기운은 이 흐름에 직접 들어오지 않아요. " +
      REMEDY[A.yongEl].color + " 계열과 " + REMEDY[A.yongEl].dir + " 방향으로 부족한 기운을 채워주세요.";
  }

  function dayunParagraph(A, d) {
    const grp = TG_GROUP[d.tg] || "비겁";
    const sb = SIBG[grp];
    const zgrp = TG_GROUP[d.ztg] || grp;
    const zsb = SIBG[zgrp];
    const p1 = d.startYear + "~" + d.endYear + "년(" + d.startAge + "~" + d.endAge + "세)은 " + sb.theme + "의 시기예요. " +
      stageOf(d.startAge) + " " + sb.open;
    const p2 = "천간은 " + d.tg + "(" + grp + "), 지지는 " + d.ztg + "(" + zgrp + ")으로 읽혀요. " +
      (zgrp !== grp ? zsb.care + " " : "") + sb.care +
      (d.chong && d.chong.length ? " 이 대운에는 " + d.chong.join(", ") + "의 충이 겹쳐, 그 자리의 일이 한 번 흔들릴 수 있어요." : "");
    const p3 = yongsinLine(A, [d.ganEl, d.zhiEl]) +
      (d.score >= 78 ? " 전체적으로 힘을 실어주는 대운이라, 미뤄둔 큰 결정을 이 안에서 처리하면 좋아요."
        : d.score >= 62 ? " 무리하지 않으면 안정적으로 흘러가는 대운이에요."
        : " 속도를 낮추고 지키는 쪽에 무게를 두면 손실을 줄일 수 있어요.");
    return { p1, p2, p3 };
  }

  function yearReading(A, yr) {
    const grp = TG_GROUP[yr.tg] || "비겁";
    const sb = SIBG[grp];
    const zgrp = TG_GROUP[yr.ztg] || grp;
    const zsb = SIBG[zgrp];
    const p1 = yr.y + "년은 " + yr.gz + "년이에요. 일간 " + A.dayGan + " 기준으로 천간은 " + ro(yr.tg) + ", 지지는 " + ro(yr.ztg) +
      " 들어옵니다. " + sb.theme + "이 한 해의 중심이 돼요.";
    const p2 = sb.open + (zgrp !== grp ? " " + zsb.care : "") + " " + sb.care;
    let rel = "";
    if (yr.chong.length) rel += " 원국의 " + yr.chong.join(", ") + "와 충이 생겨요. 그 자리의 일(관계·직장·건강)이 흔들릴 수 있으니 큰 변경은 충이 지나간 뒤로 미루는 편이 안전해요.";
    if (yr.hap.length) rel += " " + yr.hap.join(", ") + "와는 합이 들어와 사람을 통해 일이 풀려요. 소개와 인연을 적극적으로 받아들이세요.";
    if (!rel) rel = " 원국과 특별한 충돌 없이 들어오는 해라, 흐름을 크게 흔들지 않고 쌓는 쪽이 유리해요.";
    const p3 = yongsinLine(A, [yr.ganEl, yr.zhiEl]) +
      (yr.score >= 78 ? " 이 해에는 밀어붙인 만큼 결과가 남아요."
        : yr.score >= 62 ? " 무난하게 흐르는 해라, 새 일보다 벌여둔 일을 정리하는 게 이득이에요."
        : " 지키는 쪽에 무게를 두세요. 큰 지출과 큰 결심은 한 번 더 검토하는 게 좋아요.");
    const doList = (TG_DO[grp] || TG_DO.비겁).slice();
    if (zgrp !== grp) (TG_DO[zgrp] || []).forEach((x) => { if (doList.indexOf(x) < 0 && doList.length < 3) doList.push(x); });
    const avoidList = {
      재성: "감정적인 소비와 보증",
      관성: "혼자 다 떠안는 야근",
      식상: "확인 없는 말과 약속",
      인성: "결정 미루기와 과한 준비",
      비겁: "자존심 싸움과 무리한 확장"
    }[grp];
    return { p1, p2, p3, rel, do: doList, avoid: avoidList };
  }

  /* ---------- 분야별 상세 ---------- */
  function buildFields(A) {
    const p = A.pct;
    const st = A.strength;
    const yong = A.yongEl, hui = A.huiEl, gi = A.giEl;

    // 재물
    const jae = A.jaeEl;
    const mp = p[jae] || 0;
    const moneyScore = clamp(round(
      50 + (mp - 20) * 1.15 + (st === "strong" ? 7 : st === "weak" ? -3 : 2) +
      (yong === jae ? 12 : hui === jae ? 6 : 0) - (gi === jae ? 8 : 0)
    ), 28, 95);

    // 직업·사업
    const gwan = A.gwanEl;
    const gp = p[gwan] || 0;
    const workScore = clamp(round(
      50 + (gp - 18) * 1.2 + (st === "weak" ? 6 : st === "strong" ? 0 : 4) +
      (yong === gwan ? 10 : hui === gwan ? 5 : 0) - (gi === gwan ? 7 : 0) +
      ((p[A.bioEl] || 0) >= 30 ? 4 : 0)
    ), 28, 95);

    // 연애·대인
    const sp = A.spouseEl;
    const spp = p[sp] || 0;
    const loveScore = clamp(round(
      50 + (spp - 20) * 1.05 + A.hap.length * 3 - A.chong.length * 4 +
      (yong === sp ? 8 : hui === sp ? 4 : 0)
    ), 28, 95);

    // 건강
    const maxP = Math.max(p.wood || 0, p.fire || 0, p.earth || 0, p.metal || 0, p.water || 0);
    const minP = Math.min(p.wood || 0, p.fire || 0, p.earth || 0, p.metal || 0, p.water || 0);
    const healthScore = clamp(round(74 - Math.max(0, maxP - 38) * 1.15 - (minP < 8 ? 7 : 0) + (st === "balanced" ? 4 : 0)), 28, 95);

    const F = {};

    /* --- 재물운 --- */
    const moneyHead =
      moneyScore >= 70 ? "벌어들이는 힘과 지키는 힘이 함께 있는 사주" :
      moneyScore >= 50 ? "버는 힘은 있지만 관리가 성패를 가르는 사주" :
      "재물이 새지 않게 구조를 만드는 것이 먼저인 사주";
    const moneyP1 =
      "재물을 뜻하는 " + ELFULL[jae] + " 기운이 " + mp + "%로 " + (mp >= 30 ? "사주 안에서 힘을 가진 편" : mp >= 15 ? "무난한 편" : "약한 편") + "이에요. " +
      (st === "strong"
        ? "일간(나)의 힘이 단단해서 번 것을 붙잡아 두는 힘이 있습니다. 기회가 왔을 때 밀어붙일 수 있는 체력이 있는 구조예요."
        : st === "weak"
          ? "나를 세우는 힘은 약한 편이라, 돈이 들어와도 손에서 새기 쉬운 구조예요. 그래서 버는 힘보다 남기는 시스템이 더 중요합니다."
          : "일간의 힘과 재물의 무게가 비슷해서, 관리 방식에 따라 결과가 크게 갈리는 구조예요.");
    const moneyP2 =
      (moneyScore >= 70
        ? "재성이 힘을 받으면 협상에서 쉽게 밀리지 않고, 내가 정한 값에 가깝게 거래를 끌고 갈 수 있어요. 지금 가진 재능을 돈으로 바꾸는 경로를 하나 더 만들어볼 만합니다."
        : moneyScore >= 50
          ? "큰돈을 한 번에 노리기보다 작은 수입을 여러 곳에서 만드는 편이 훨씬 안정적이에요. 현금 흐름이 끊기지 않는 것이 이 사주의 재물 복을 지키는 방법입니다."
          : "들어오는 돈의 크기보다 나가는 돈의 구멍을 먼저 막아야 해요. 결제·구독·생활비를 한 달만 기록해보면 새는 곳이 눈에 보입니다.") +
      " 재물운의 기준은 " + ELFULL[jae] + "이니, " + REMEDY[jae].money;
    F.money = {
      ico: "🪙", title: "재물운", score: moneyScore, head: moneyHead,
      p1: moneyP1, p2: moneyP2,
      act: moneyScore >= 70
        ? "이번 달 안에 수입원 후보 3개를 적고, 하나만 골라 준비를 시작해 보세요."
        : "이번 주에 고정 지출을 전부 적어보고, 쓰지 않는 것 하나를 끊어 보세요."
    };

    /* --- 직업·사업운 --- */
    const workHead =
      workScore >= 70 ? "조직과 평가의 자리에서 힘을 받는 사주" :
      workScore >= 50 ? "실력으로 인정받되 표현이 관건인 사주" :
      "내 방식대로 일할 때 강점이 살아나는 사주";
    const workP1 =
      "직업과 책임을 뜻하는 " + ELFULL[gwan] + " 기운이 " + gp + "%예요. " +
      (gp < 10
        ? "관성이 거의 없어 정해진 틀에 묶이기보다 내 방식으로 일하는 구조예요. 조직의 평가보다 결과물 자체로 인정받는 쪽이 잘 맞습니다."
        : st === "weak"
          ? "나를 세우는 힘이 약한 편이라 관성(책임·평가)이 부담으로 다가오기 쉽지만, 그만큼 조직과 시스템 안에서 안정을 얻는 구조이기도 해요."
          : st === "strong"
            ? "내 힘이 강한 편이라 관성을 스스로 통제하려는 성향이 있어요. 상사의 지시보다 내 판단이 앞서기 쉽습니다."
            : "관성과 일간의 균형이 좋아, 맡은 역할을 안정적으로 수행하는 힘이 있어요.");
    const workP2 =
      (workScore >= 70
        ? "승진·평가·계약 같은 공식 절차에서 유리한 흐름이에요. 이름과 경력을 남기는 일(자격, 포트폴리오, 공식 프로젝트)에 투자하면 결과가 따라옵니다."
        : workScore >= 50
          ? "실력은 충분한데 말로 정리하는 데서 손해를 보기 쉬워요. 한 일을 숫자와 결과로 요약해 두는 습관이 평가를 바꿉니다."
          : "정해진 틀보다 내가 만든 방식에서 성과가 나는 사주예요. 다만 혼자 판단하기 전에 한 번 공유하는 절차를 넣어두세요.") +
      " 일에서 보태면 좋은 " + ELFULL[gp >= 10 ? gwan : A.yongEl] + " 기준으로는, " + REMEDY[gp >= 10 ? gwan : A.yongEl].work;
    F.work = {
      ico: "💼", title: "직업·사업운", score: workScore, head: workHead,
      p1: workP1, p2: workP2,
      act: workScore >= 70
        ? "다음 평가나 제안 앞에서 내 성과를 한 장으로 정리해 두세요."
        : "하고 있는 일 중 하나를 골라 결과물 형태로 남겨 보세요."
    };

    /* --- 연애·대인운 --- */
    const spouseName = A.gender === 1 ? "재성" : "관성";
    const loveHead =
      loveScore >= 70 ? "인연이 들어오는 통로가 넓은 사주" :
      loveScore >= 50 ? "표현을 조금만 더하면 관계가 깊어지는 사주" :
      "관계의 거리 조절이 중요한 사주";
    const loveP1 =
      "배우자성(남자는 재성, 여자는 관성)은 이 사주에서 " + spouseName + ", " + ELFULL[sp] + " 기운이고 사주 안 비중은 " + spp + "%예요. " +
      (spp >= 25
        ? "인연의 기운이 넉넉하게 있어서 사람을 통해 배우고 채워지는 일이 많아요."
        : spp >= 12
          ? "인연의 기운이 적당히 있어, 스스로 다가가면 관계가 열리는 구조예요."
          : "인연의 기운이 적은 편이라 먼저 다가가는 쪽이 아니면 관계가 시작되기 어려운 구조예요.");
    const loveP2 =
      (A.chong.length
        ? "원국에 " + A.chong.join(", ") + "이 있어 관계에서 부딪히는 지점이 분명해요. 갈등이 생기면 상대를 바꾸려 하기보다 내가 반복하는 말버릇을 먼저 살펴보세요. "
        : "") +
      (A.hap.length
        ? A.hap.join(", ") + "의 합이 있어 사람을 통해 인연이 이어지는 힘이 있어요. 소개와 모임을 피하지 않는 게 좋아요. "
        : "합이 많지 않아 스스로 관계를 만들어가는 편이에요. ") +
      (loveScore >= 70
        ? "지금은 표현을 아끼지 않을수록 좋은 때예요. 마음이 있다면 말과 행동으로 한 번 더 보여주세요."
        : loveScore >= 50
          ? "상대는 이미 신호를 보내고 있을 수 있어요. 확인하지 않고 혼자 해석하지 마세요."
          : "관계의 속도를 낮추고, 상대가 원하는 거리를 한 번 물어보세요. 그 한 마디가 오해를 줄여요.");
    F.love = {
      ico: "💗", title: "연애·대인운", score: loveScore, head: loveHead,
      p1: loveP1, p2: loveP2,
      act: spp >= 20
        ? "이번 주에 보고 싶었던 사람에게 먼저 연락해 보세요."
        : "내 마음을 한 문장으로 정리해 전달하는 연습을 해보세요."
    };

    /* --- 건강운 --- */
    const healthHead =
      healthScore >= 70 ? "기운의 균형이 비교적 잘 잡힌 사주" :
      healthScore >= 50 ? "한 곳이 과하면 다른 곳이 비는 사주" :
      "생활 리듬으로 기운을 채워야 하는 사주";
    const healthP1 =
      "가장 강한 기운은 " + ELN[A.strongest] + "(" + (p[A.strongest] || 0) + "%), 가장 약한 기운은 " +
      ELN[A.weakest] + "(" + (p[A.weakest] || 0) + "%)예요. 강한 쪽은 " + ORGAN[A.strongest] + "에 부담이 쌓이고, 약한 쪽은 " + ORGAN[A.weakest] + "이 먼저 신호를 보내기 쉬워요.";
    const healthP2 =
      (minP < 8
        ? ELFULL[A.weakest] + " 기운이 거의 없어 그 자리의 기능이 쉽게 지칩니다. "
        : "") +
      (maxP >= 40
        ? ELFULL[A.strongest] + " 기운이 과해 " + EXCESS[A.strongest] + " 쪽 신호가 먼저 나타나기 쉬워요. "
        : "") +
      "건강운은 타고난 것보다 리듬에서 갈려요. " + REMEDY[A.weakest].health +
      " 특히 " + ORGAN[A.strongest] + " 쪽 피로 신호를 놓치지 마세요.";
    F.health = {
      ico: "🌿", title: "건강운", score: healthScore, head: healthHead,
      p1: healthP1, p2: healthP2,
      act: minP < 12 || maxP >= 40
        ? "‘" + REMEDY[A.weakest].act[0].replace(/\s*\([^)]*\)/, "") + "’ — 이 습관 하나를 2주만 반복해 보세요."
        : "수면 시간을 일정하게 유지하는 것만으로도 기운이 안정됩니다."
    };

    return F;
  }

  /* =========================================================
     사주 심화 HTML
     ========================================================= */
  function chartHTML(A) {
    return '<div class="pro-chart">' + A.chart.map((c) => {
      const me = c.pos === "일";
      if (!c.known) {
        return '<div class="pc"><div class="pos">' + c.pos + "주</div>" +
          '<span class="g" style="color:#5d5670">?</span><span class="z" style="color:#4b4560">?</span>' +
          '<div class="tg">시간 모름</div><div class="elz">시주 제외</div></div>';
      }
      return '<div class="pc' + (me ? " me" : "") + '">' +
        '<div class="pos">' + c.pos + "주</div>" +
        '<span class="g">' + c.gan + "</span>" +
        '<span class="z">' + c.zhi + "</span>" +
        '<div class="tg">' + c.tg + "</div>" +
        '<div class="elz">' + ELN[c.ganEl] + "·" + ELN[c.zhiEl] + " · " + c.ztg + "</div>" +
        "</div>";
    }).join("") + "</div>";
  }

  function chartTagsHTML(A) {
    const tags = [];
    tags.push('<span class="pro-tag is-gold">일간 ' + A.dayGan + "(" + ELN[A.dayEl] + ")</span>");
    tags.push('<span class="pro-tag">' + (A.strength === "strong" ? "신강" : A.strength === "weak" ? "신약" : "중화") + " " + A.support + "%</span>");
    tags.push('<span class="pro-tag is-violet">용신 ' + ELFULL[A.yongEl] + "</span>");
    tags.push('<span class="pro-tag">희신 ' + ELFULL[A.huiEl] + "</span>");
    A.chong.forEach((t) => tags.push('<span class="pro-tag">' + t + "</span>"));
    A.hap.forEach((t) => tags.push('<span class="pro-tag">' + t + "</span>"));
    if (A.yun.forward !== null)
      tags.push('<span class="pro-tag">대운 ' + (A.yun.forward ? "순행" : "역행") + (A.yun.startAge ? " · " + A.yun.startAge + "세 시작" : "") + "</span>");
    return '<div class="pro-chart-note">' + tags.join("") + "</div>";
  }

  function elBarsHTML(A) {
    return '<div class="el-bars">' + ELS.map((k) =>
      '<div class="elbar"><span>' + ELN[k] + '</span><div class="t"><i class="el-' + k +
      '" data-w="' + (A.pct[k] || 0) + '"></i></div><em>' + (A.pct[k] || 0) + "%</em></div>"
    ).join("") + "</div>";
  }

  function dayunRailHTML(A) {
    if (!A.yun.list.length) return '<p class="pro-sub">' + esc(A.yun.note) + "</p>";
    return '<div class="pro-rail">' + A.yun.list.map((d, i) =>
      '<div class="pro-railcard' + (i === A.yun.nowIndex ? " is-now" : "") + '">' +
      '<div class="ry">' + d.startYear + "–" + d.endYear + "</div>" +
      '<div class="rgz">' + d.gz + "</div>" +
      '<div class="rage">' + d.startAge + "~" + d.endAge + "세</div>" +
      '<span class="rlv lv-' + d.lv.k + '">' + d.lv.label + " " + d.score + "</span>" +
      "</div>"
    ).join("") + "</div>";
  }

  function yearCardHTML(yr) {
    return '<div class="pro-year">' +
      '<div class="yl"><b>' + yr.y + "년 " + yr.gz + "년</b><span>" + yr.tg + " · " + yr.ztg + " · " + (yr.lv.label) + "</span></div>" +
      '<div class="ys"><b>' + yr.score + '</b><span>기운</span></div>' +
      "</div>";
  }

  function deepSajuHTML(s, A) {
    const name = (s && s.name) || "";
    const nowD = A.nowYear;
    const nextD = A.nextYear;
    const nowIdx = A.yun.nowIndex;
    const cur = nowIdx >= 0 ? A.yun.list[nowIdx] : null;
    const next = nowIdx >= 0 ? A.yun.list[nowIdx + 1] : A.yun.list[0];
    const R = REMEDY[A.yongEl];

    const dayunDetail = A.yun.list.map((d) => {
      const t = dayunParagraph(A, d);
      return '<div class="pro-card" style="padding:15px">' +
        "<h4><span class=\"ico\">🕰</span>" + d.startYear + "~" + d.endYear + " · " + d.gz + " 대운 · " + d.lv.label + " " + d.score + "</h4>" +
        "<p>" + t.p1 + "</p><p>" + t.p2 + "</p><p>" + t.p3 + "</p>" +
        "</div>";
    }).join("");

    const yearBlocks = A.years.map((yr) => {
      const t = yearReading(A, yr);
      return '<div class="pro-card" style="padding:16px">' +
        "<h4><span class=\"ico\">📅</span>" + yr.y + "년 " + yr.gz + " · " + yr.tg + " · " + yr.lv.label + " " + yr.score + "</h4>" +
        "<p>" + t.p1 + "</p>" +
        "<p>" + t.p2 + t.rel + "</p>" +
        "<p>" + t.p3 + "</p>" +
        '<div class="pro-tip" style="margin-top:11px"><span class="ti">✅</span><span><b>이 해에 하면 좋은 것</b><br>' +
        t.do.map((x) => "· " + x).join("<br>") + "</span></div>" +
        '<div class="pro-tip" style="margin-top:7px;background:rgba(232,118,95,.09);border-color:rgba(232,118,95,.26);color:#f0b6a6"><span class="ti">⚠️</span><span><b>이 해에 피할 것</b><br>' +
        eun(t.avoid) + " 특히 조심하세요. 큰 결정은 하루 묵혀서 다시 보세요.</span></div>" +
        "</div>";
    }).join("");

    const fieldBlocks = ["money", "work", "love", "health"].map((k) => {
      const f = A.fields[k];
      return '<div class="pro-card">' +
        "<h4><span class=\"ico\">" + f.ico + "</span>" + f.title + " · " + f.head + "</h4>" +
        '<div class="pro-meter"><span>기운 지수</span><div class="bar"><i data-w="' + f.score + '"></i></div><em>' + f.score + "</em></div>" +
        '<p style="margin-top:11px">' + f.p1 + "</p>" +
        "<p>" + f.p2 + "</p>" +
        '<div class="pro-tip"><span class="ti">👉</span><span>' + f.act + "</span></div>" +
        "</div>";
    }).join("");

    const remedyHTML =
      '<div class="pro-remedy">' +
      '<div><b>행운의 색</b><span><i class="swatch" style="background:' + R.hex + '"></i>' + R.color + "</span></div>" +
      "<div><b>행운의 방위</b><span>" + R.dir + "</span></div>" +
      "<div><b>행운의 숫자</b><span>" + R.nums + "</span></div>" +
      "<div><b>좋은 시간</b><span>" + R.time + "</span></div>" +
      "<div><b>기운의 계절</b><span>" + R.season + "</span></div>" +
      "<div><b>음식</b><span style=\"font-size:11.5px\">" + R.food + "</span></div>" +
      "<div style=\"grid-column:1/-1\"><b>공간 · 소품</b><span style=\"font-size:12px\">" + R.place + " · " + R.item + "</span></div>" +
      "</div>";

    return '' +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🀄</span>" + (name ? esc(name) + " 님의 " : "") + "사주 원국과 용신</h4>" +
      chartHTML(A) +
      chartTagsHTML(A) +
      "<p style=\"margin-top:11px\">일간은 " + A.dayGan + "(" + ELN[A.dayEl] + "), 이 사주의 중심이에요. " +
      "나를 도와주는 기운이 " + A.support + "%로 " + (A.strength === "strong" ? "넉넉한 편(신강)" : A.strength === "weak" ? "부족한 편(신약)" : "균형에 가까운 편(중화)") +
      "이라, " + (A.strength === "strong"
        ? "가진 힘을 밖으로 쓰는 쪽(일·재물·표현)에서 성과가 나고, 힘을 더 보태는 것보다 덜어내는 선택이 유리해요."
        : A.strength === "weak"
          ? "내 힘을 채워주는 쪽(배움·사람·휴식)을 먼저 챙겨야 일과 관계가 안정돼요."
          : "상황에 따라 쓰는 방향을 바꾸면 균형이 유지돼요.") +
      " 그래서 이 사주의 열쇠인 용신은 " + ELFULL[A.yongEl] + ", 힘을 보태는 희신은 " + ELFULL[A.huiEl] + "이에요.</p>" +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🌿</span>오행 균형</h4>" +
      elBarsHTML(A) +
      "<p style=\"margin-top:12px\">가장 강한 기운은 " + ELN[A.strongest] + "(" + (A.pct[A.strongest] || 0) + "%), 가장 약한 기운은 " + ELN[A.weakest] +
      "(" + (A.pct[A.weakest] || 0) + "%)예요. " +
      (A.giEl === A.dayEl
        ? "일간과 같은 " + ELFULL[A.giEl] + " 기운이 과하게 몰려 있어 에너지가 안으로만 도는 구조예요. 나를 챙기느라 정작 필요한 곳에 손을 못 대는 패턴을 조심하세요."
        : A.pct[A.giEl] >= 35
          ? "기신인 " + ELFULL[A.giEl] + " 기운이 세게 자리 잡고 있어, 이 기운이 들어오는 해에는 같은 실수가 반복되기 쉬워요."
          : "강한 기운이 과하지는 않아, 생활 습관으로 충분히 균형을 잡을 수 있어요.") +
      " 부족한 " + ELFULL[A.weakest] + " 기운은 희신과 함께 보태면 좋고, 아래 개운법은 용신 " + ELFULL[A.yongEl] + " 기준으로 골랐어요.</p>" +
      "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">10년 대운</div>' +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🕰</span>대운의 큰 흐름</h4>" +
      dayunRailHTML(A) +
      "<p style=\"margin-top:8px\">" +
      (A.yun.startAge ? "태어난 때로부터 " + A.yun.startAge + "세 무렵 첫 대운이 시작되고, 이후 10년마다 기운의 자리가 바뀌어요." : "") +
      (cur ? " 지금은 " + cur.gz + " 대운(" + cur.startYear + "~" + cur.endYear + ") 안에 있어요." : "") +
      " 표시된 점수는 이 사주의 용신·기신과의 관계로 계산한 흐름 지수예요.</p>" +
      "</div>" +
      (cur
        ? '<div class="pro-card"><h4><span class="ico">📍</span>지금 대운 · ' + cur.startYear + "~" + cur.endYear + " (" + cur.gz + ")</h4>" +
        "<p>" + dayunParagraph(A, cur).p1 + "</p>" +
        "<p>" + dayunParagraph(A, cur).p2 + "</p>" +
        "<p>" + dayunParagraph(A, cur).p3 + "</p></div>"
        : "") +
      (next && next !== cur
        ? '<div class="pro-card"><h4><span class="ico">➡️</span>다음 대운 · ' + next.startYear + "~" + next.endYear + " (" + next.gz + ")</h4>" +
        "<p>" + dayunParagraph(A, next).p1 + "</p>" +
        "<p>" + dayunParagraph(A, next).p3 + "</p></div>"
        : "") +
      '<div id="dayun-all" class="hidden">' + dayunDetail + "</div>" +
      '<button class="pro-linkbtn" type="button" data-pro-toggle="dayun-all" style="margin:2px 2px 0">대운 8개 전체 해설 보기 ▾</button>' +
      "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">세운 · ' + (nowD ? nowD.y : "") + " / " + (nextD ? nextD.y : "") + "</div>" +
      (nowD ? yearCardHTML(nowD) : "") +
      (nextD ? yearCardHTML(nextD) : "") +
      yearBlocks +
      "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">분야별 상세 리포트</div>' + fieldBlocks + "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">맞춤 개운법 · ' + ELFULL[A.yongEl] + " 보충</div>" +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🍀</span>용신 " + ELFULL[A.yongEl] + " 보충법</h4>" +
      "<p>이 사주는 " + ELFULL[A.yongEl] + " 기운이 들어올 때 가장 편안해져요. 아래 항목은 오늘부터 바로 할 수 있는 것들로만 골랐어요.</p>" +
      remedyHTML +
      '<ul class="pro-steps" style="margin-top:4px">' +
      R.act.map((a) => "<li>" + a + "</li>").join("") +
      "</ul>" +
      '<div class="pro-tip"><span class="ti">🚫</span><span>' + R.avoid + "은 기운을 더 흩트려요. 특히 " + ELFULL[A.giEl] + " 기운이 강한 날(세운 참고)에는 한 번 더 미루세요.</span></div>" +
      "</div></div>" +

      '<p class="pro-fineprint">사주 심화 리포트는 만세력(lunar-javascript)으로 계산한 원국과 억부(抑扶) 방식의 용신 요약을 바탕으로 만들어집니다. ' +
      "같은 생년월일이라도 태어난 시간과 성별에 따라 대운의 방향과 출발점이 달라질 수 있어요. 결과는 재미와 성찰을 위한 것이며, 의료·투자·법률 판단의 근거는 아닙니다.</p>";
  }

  function sajuPreviewHTML(s, A) {
    // 잠금 상태에서 보여줄 블러 미리보기 (원국 + 대운 일부)
    const cur = A.yun.nowIndex >= 0 ? A.yun.list[A.yun.nowIndex] : null;
    return '<div class="pro-blur"><div class="pro-blur-in">' +
      "<h4 style=\"margin:0 0 10px;font-size:13px;font-weight:800\">🀄 " + (s.name ? esc(s.name) + " 님의 " : "") + "사주 원국과 용신</h4>" +
      chartHTML(A) + chartTagsHTML(A) +
      "<h4 style=\"margin:14px 0 8px;font-size:13px;font-weight:800\">🕰 대운의 큰 흐름</h4>" +
      dayunRailHTML(A) +
      (cur ? "<p style=\"margin-top:10px;font-size:12.5px\">" + dayunParagraph(A, cur).p1 + "</p>" : "") +
      "</div><span class=\"pro-blur-tag\">🔒 심화 리포트 본문은 이용권 코드 확인 후 열려요</span></div>";
  }

  function lockHTML(kind) {
    const isSaju = kind === "saju";
    const forSale = !!CONFIG.checkoutUrl;
    const title = isSaju
      ? "사주 심화 리포트 전체 열기"
      : "심층 2카드 추가 리딩 &amp; 종합 행동 조언";
    const desc = isSaju
      ? "지금 본 무료 사주는 여덟 글자와 오늘의 기운까지예요. 심화 리포트에서는 앞으로 80년의 흐름과 분야별 답을 함께 봐요."
      : "지금 뽑은 3장에 두 장을 더해, 지금 막고 있는 것과 숨은 조언까지 읽어요. 카드가 실제로 계산되고, 조언도 뽑힌 카드에서 나옵니다.";
    const feats = isSaju
      ? [
          "<b>10년 대운</b> — 연령대별 간지와 운세 지수, 지금 대운의 해설",
          "<b>" + (new Date().getFullYear()) + "·" + (new Date().getFullYear() + 1) + " 세운</b> — 올해와 내년에 할 일·피할 일",
          "<b>분야별 상세</b> — 재물 · 직업·사업 · 연애·대인 · 건강",
          "<b>맞춤 개운법</b> — 용신 기반 행운 색·방위·숫자·실천 팁"
        ]
      : [
          "<b>추가 2장</b> — 핵심 장애물 · 숨은 조언 카드",
          "<b>5장 종합 해석</b> — 카드 사이의 관계까지 이어서 읽기",
          "<b>정·역방향 비율과 키워드</b> — 이번 리딩의 중심 주제",
          "<b>종합 행동 조언</b> — 오늘·이번 주에 실제로 할 일"
        ];
    return '<div class="pro-lock">' +
      '<div class="lock-ico">🔒</div>' +
      "<h3>" + title + (forSale ? " — " + esc(CONFIG.priceText) : "") + "</h3>" +
      (state.expired
        ? '<div class="pro-notice is-err" style="margin-bottom:12px"><span>⏳</span><span>이용권 이용 기간(' + esc(String(CONFIG.accessDays)) + '일)이 끝나 잠금 상태로 돌아갔어요. 새 이용권 코드를 입력하면 다시 열려요.</span></div>'
        : "") +
      '<p class="lock-desc">' + desc + "</p>" +
      '<ul class="pro-feats">' + feats.map((f) => '<li><span class="tick">✦</span><span>' + f + "</span></li>").join("") + "</ul>" +
      (forSale
        ? '<div class="pro-price-row"><span class="pro-price">' + esc(CONFIG.priceText) + "<small>" + esc(CONFIG.priceNote) + "</small></span></div>" +
          '<button class="pro-cta" type="button" data-pro-act="open">심화 리포트 전체 열기 · ' + esc(CONFIG.priceText) + "</button>" +
          '<div class="pro-cta-line"><button class="pro-cta is-ghost" type="button" data-pro-act="key">이용권 코드 입력</button></div>'
        : '<div class="pro-cta-line"><button class="pro-cta" type="button" data-pro-act="key">이용권 코드 입력하고 열기</button></div>') +
      '<p class="pro-lockfoot">' +
      (forSale
        ? esc(String(CONFIG.accessDays)) + "일 이용권이에요. 결제하면 타로 심화와 사주 심화가 함께 열리고, Polar 결제 후 발급되는 이용권 코드(License Key)를 입력하면 이 브라우저에 저장돼 " + esc(String(CONFIG.accessDays)) + "일 동안 유지됩니다."
        : "이용권 코드(License Key)가 있으면 심화 리포트를 볼 수 있어요. 코드를 입력하면 이 브라우저에 저장돼 " + esc(String(CONFIG.accessDays)) + "일 동안 유지됩니다.") +
      "</p>" +
      "</div>";
  }

  function openBarHTML() {
    if (state.preview) {
      return '<div class="pro-openbar is-preview"><span class="dot-live"></span><span>심화 미리보기 모드예요 — 실제 결제 없이 열린 화면</span>' +
        '<button class="ob-btn" type="button" data-pro-act="preview-off">끄기</button></div>';
    }
    const until = state.purch ? fmtDay(state.purch.expiresAt) : "";
    return '<div class="pro-openbar"><span class="dot-live"></span><span>심화 리포트 열림 · 이용권 코드 ' + maskCode((state.purch && (state.purch.licenseKey || state.purch.code)) || "") + (until ? " · " + until + "까지" : "") + "</span>" +
      '<button class="ob-btn" type="button" data-pro-act="key">이용권 코드 변경</button></div>';
  }

  function sajuProHTML(s) {
    const A = analyzeSaju(s);
    return '<div class="pro-hd"><h2><span class="spark">✦</span>사주 심화 리포트</h2><span class="pro-badge">PRO</span></div>' +
      (isUnlocked()
        ? openBarHTML() + '<div class="pro-wrap">' + deepSajuHTML(s, A) + "</div>"
        : lockHTML("saju") + sajuPreviewHTML(s, A));
  }

  /* =========================================================
     타로 심화
     ========================================================= */
  const POS5 = [
    { k: "마음", d: "지금 내 안의 마음" },
    { k: "흐름", d: "눈앞의 흐름" },
    { k: "결과", d: "앞으로의 결과" },
    { k: "장애물", d: "핵심 장애물" },
    { k: "조언", d: "숨은 조언" }
  ];
  const W5 = [0.85, 1.0, 1.1, 1.05, 1.15];

  function pickExtra(cards) {
    const used = {};
    cards.forEach((c) => (used[c.card.id] = 1));
    const pool = (window.CARDS || []).filter((c) => !used[c.id]);
    const out = [];
    for (let i = 0; i < 2; i++) {
      if (!pool.length) break;
      const idx = Math.floor(Math.random() * pool.length);
      const c = pool.splice(idx, 1)[0];
      out.push({ card: c, rev: Math.random() < 0.3 });
    }
    while (out.length < 2) out.push({ card: window.CARDS[0], rev: false });
    return out;
  }

  function analyzeTarot(cards, extra, scores) {
    const all = cards.concat(extra);
    const texts = all.map((c) => (c.rev ? c.card.rev : c.card.up));
    const deep = {};
    ["love", "money", "work"].forEach((k) => {
      let s = 50;
      all.forEach((c, i) => {
        const e = (c.card.e[k] || 0) * (c.rev ? -1 : 1);
        s += e * W5[i] * 4.8;
      });
      deep[k] = clamp(round(s), 24, 96);
    });
    deep.general = round((deep.love + deep.money + deep.work) / 3);

    // 키워드 집계 (뒤쪽 카드에 가중)
    const kw = {};
    all.forEach((c, i) => {
      c.card.kw.forEach((k) => {
        kw[k] = (kw[k] || 0) + (i >= 3 ? 1.4 : 1);
      });
    });
    const topKw = Object.keys(kw).sort((a, b) => kw[b] - kw[a]).slice(0, 6);
    const repKw = Object.keys(kw).filter((k) => kw[k] >= 2);

    const revCount = all.filter((c) => c.rev).length;

    return { all, texts, deep, topKw, repKw, revCount, extra };
  }

  function revText(n) {
    if (n <= 1)
      return "역방향이 " + n + "장뿐이에요. 카드가 대체로 앞을 향하고 있어서 지금 가는 방향을 크게 바꾸지 않아도 된다는 신호예요. 다만 완전히 편하지도 않으니, 한 번 더 확인할 것만 확인하고 움직이세요.";
    if (n === 2)
      return "정 3 · 역 2, 반은 순조롭고 반은 걸리는 상태예요. 잘 풀리는 쪽에 힘을 싣고, 걸리는 쪽은 오늘 결정하지 않는 게 좋아요. 특히 역방향 카드가 가리키는 영역은 한 박자 늦추세요.";
    if (n === 3)
      return "역이 3장이에요. 지금은 밀어붙이는 힘보다 멈춰서 확인할 것이 더 많은 때예요. 오늘의 목표를 줄이고, 이미 벌인 일을 마무리하는 쪽에 시간을 쓰세요.";
    return "역방향이 " + n + "장으로 대부분 뒤집혀 있어요. 카드들이 오늘은 새로 시작하는 것보다 정리하고 내려놓는 쪽을 가리키고 있어요. 결정은 내일로 미뤄도 충분합니다.";
  }

  function combiText(a, b, roleA, roleB, mode) {
    const both = !a.rev && !b.rev;
    const bothRev = a.rev && b.rev;
    const head = eun(roleA) + " " + a.card.name + ", " + eun(roleB) + " " + b.card.name + " — " +
      (both ? "둘 다 정방향이에요." : bothRev ? "둘 다 역방향이에요." : "하나는 정방향, 하나는 역방향이에요.");
    let body;
    if (mode === "advice") {
      if (both)
        body = "결론과 조언이 같은 방향을 가리켜요. 지금 가는 길이 맞다는 신호이니 크게 틀지 말고, 작은 실행 하나만 더하세요.";
      else if (bothRev)
        body = "결론도 조언도 뒤집혀 있어요. 결과를 억지로 만들기보다 판을 한 번 정리하고 다시 잡는 쪽이 빠릅니다.";
      else
        body = a.rev
          ? "결론이 막혀 있는데 조언 카드는 문이 열려 있어요. 결과를 붙잡으려 하지 말고 조언이 가리키는 작은 행동을 먼저 해보세요."
          : "결론은 열려 있는데 조언 쪽에 힘이 실리지 않았어요. 좋은 흐름을 그냥 두지 말고 구체적인 한 걸음으로 옮겨야 결과가 남습니다.";
    } else {
      if (both)
        body = "마음과 걸림돌이 같은 방향을 보고 있어요. 그래서 멈추지 않고 밀고 나가기 쉬운데, 그만큼 걸림돌을 못 보고 지나칠 수 있어요. 오늘은 확인할 것 하나만 정해두세요.";
      else if (bothRev)
        body = "마음속 망설임과 실제 장애물이 같은 뿌리에서 나오고 있어요. 밖에서 원인을 찾기보다 내가 미루고 있는 한 가지를 먼저 처리하면 두 카드가 함께 풀려요.";
      else
        body = a.rev
          ? "마음은 먼저 지쳐 있는데 걸림돌 쪽은 아직 움직일 여지가 있어요. 에너지를 회복한 뒤에 손을 대면 결과가 달라져요."
          : "마음은 가득한데 걸림돌이 발목을 잡고 있어요. 의욕만으로 밀어붙이지 말고, 막는 것을 하나 없애는 데 먼저 시간을 쓰세요.";
    }
    return head + " " + body;
  }

  function miniCardHTML(c, pos, hidden) {
    const face = window.CardArt ? window.CardArt.cardFace(Object.assign({}, c.card, { rev: c.rev })) : "";
    return '<div class="pro-mini"><div class="mi' + (hidden ? " is-hidden" : "") + '">' + face +
      (hidden ? '<span class="lockmini">🔒</span>' : "") + "</div>" +
      '<div class="ml">' + pos.k + "</div>" +
      '<div class="mn">' + (hidden ? "??? " : c.card.name) + (c.rev && !hidden ? " <span class=\"mrev\">역</span>" : "") + "</div></div>";
  }

  function deepTarotHTML(cards, extra, A) {
    const all = A.all;
    const scores0 = A.deep;
    const a0 = extra[0], a1 = extra[1];
    const t0 = a0.rev ? a0.card.rev : a0.card.up;
    const t1 = a1.rev ? a1.card.rev : a1.card.up;
    const mind = cards[0], flow = cards[1], last = cards[2];
    const worst = ["love", "money", "work"].sort((x, y) => scores0[x] - scores0[y])[0];
    const wName = { love: "연애·관계", money: "금전", work: "일·학업" }[worst];
    const seed = hash(all.map((c) => c.card.id + (c.rev ? "r" : "u")).join("-"));
    const LUCKY = window.LUCKY || { times: ["오후 2~4시"], directions: ["동쪽"] };
    const when = LUCKY.times[seed % LUCKY.times.length];
    const where = LUCKY.directions[Math.floor(seed / 7) % LUCKY.directions.length];

    const steps = [
      { t: "지금 바로 — " + iga(a1.card.name) + " 주는 한 걸음", b: t1.general + " 오늘 안에 이 하나만: '" + (a1.card.kw[0] || "정리") + "'에 해당하는 일을 골라 10분 타이머로 시작해 보세요." },
      { t: "이번 주 — 걸림돌 치우기", b: t0.general + " 장애물 카드가 " + a0.card.name + "이니, 이 카드가 가리키는 것을 없애는 데 이번 주 시간을 먼저 배정하세요. 해결이 아니라 축소만 해도 충분해요." },
      { t: "관계 — " + mind.card.name + "에서 시작", b: (mind.rev ? mind.card.rev.love : mind.card.up.love) + " 확인하지 않고 넘겨짚는 대화를 오늘 하나 줄이는 것만으로도 달라져요." },
      { t: "돈·일 — " + last.card.name + "의 결과", b: t0.money + " " + t0.work + " 큰 지출과 큰 제안은 " + when + "에 다시 보세요." },
      { t: "피할 것 — " + wName + "에서 서두르기", b: wName + " 지수가 " + scores0[worst] + "점이에요. 이 영역은 오늘 새로 시작하지 말고, 이미 하고 있는 것만 이어가세요." }
    ];

    const gaugeRows = [
      { n: "💗 연애", v: scores0.love }, { n: "🪙 금전", v: scores0.money },
      { n: "📚 일·학업", v: scores0.work }, { n: "✨ 종합", v: scores0.general }
    ];

    return '' +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🔎</span>종합 해석</h4>" +
      "<p><b>" + a0.card.name + (a0.rev ? " 역방향" : "") + " — 핵심 장애물.</b> " + t0.general + " " +
      "이 카드가 " + POS5[3].d + "로 나온 건, 지금의 막힘이 바깥 상황이 아니라 " + (a0.rev ? "아직 정리되지 않은 마음" : "내가 붙잡고 있는 방식") + "에서 온다는 뜻이에요.</p>" +
      "<p><b>" + a1.card.name + (a1.rev ? " 역방향" : "") + " — 숨은 조언.</b> " + t1.general + " " +
      "세 장이 말한 결론(" + last.card.name + ")에 이 카드를 겹쳐 보면, " + (a1.rev ? "지금은 밀어붙이기보다 한 발 물러서는 쪽이 답이에요." : "작게라도 먼저 움직이는 쪽이 답이에요.") + "</p>" +
      "<p>" + (scores0.general >= 70
        ? "전체 기운이 좋은 편이에요. 다만 좋은 흐름일수록 확인을 건너뛰기 쉬우니, 결정 전에 한 번만 되짚으세요."
        : scores0.general >= 50
          ? "무난하게 흐르는 날이에요. 큰 변화를 만들기보다 지금 하는 일을 안정시키는 데 쓰면 좋아요."
          : "오늘은 속도를 줄이는 게 이득이에요. 중요한 결정은 미루고, 정리와 점검에 시간을 쓰세요.") + "</p>" +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">⚖️</span>정·역방향 비율과 키워드</h4>" +
      '<div class="tagline" style="margin-top:0;margin-bottom:10px">' +
      '<span>정방향 ' + (5 - A.revCount) + "장</span>" +
      '<span>역방향 ' + A.revCount + "장</span>" +
      '<span>종합 ' + scores0.general + "점</span></div>" +
      "<p>" + revText(A.revCount) + "</p>" +
      (A.topKw.length
        ? '<div class="kw" style="margin:11px 0 8px">' + A.topKw.map((k) => "<span>" + k + "</span>").join("") + "</div>" +
          "<p>이번 리딩의 키워드는 <b>" + A.topKw.slice(0, 3).join(" · ") + "</b>예요. " +
          (A.repKw.length
            ? "특히 <b>" + A.repKw.join(", ") + "</b>이 두 장 이상에서 겹쳤어요. 같은 단어가 반복될수록 그 주제가 지금 내 상황의 중심이라는 뜻이에요."
            : "키워드가 겹치지 않고 흩어져 있어요. 한 가지에 집중하기보다 여러 일을 병행하는 날이에요.") + "</p>"
        : "") +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">📊</span>5장 반영 운세 밸런스</h4>" +
      gaugeRows.map((g) =>
        '<div class="pro-meter"><span>' + g.n + '</span><div class="bar"><i data-w="' + g.v + '"></i></div><em>' + g.v + "</em></div>"
      ).join("") +
      "<p style=\"margin-top:12px\">추가된 두 장까지 반영해 다시 계산했어요. 3장만 봤을 때보다 지금 막고 있는 것까지 반영된 숫자예요.</p>" +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🔗</span>카드 조합 리딩</h4>" +
      "<p>" + combiText(mind, a0, "마음의 카드", "장애물 카드", "obstacle") + "</p>" +
      "<p>" + combiText(last, a1, "결과 카드", "조언 카드", "advice") + "</p>" +
      (flow.card
        ? "<p>가운데 흐름의 카드(" + flow.card.name + ")가 두 조합을 잇는 다리예요. " + (flow.rev ? flow.card.rev.general : flow.card.up.general) + "</p>"
        : "") +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🧭</span>종합 행동 조언</h4>" +
      '<ul class="pro-steps">' + steps.map((s) => "<li><b>" + s.t + "</b>" + s.b + "</li>").join("") + "</ul>" +
      '<div class="pro-tip"><span class="ti">⏱</span><span>오늘의 실행 타이밍은 <b>' + when + "</b>, 자리는 <b>" + where + "</b>이 좋아요. 미뤄둔 연락과 정산을 이 시간대에 처리해 보세요.</span></div>" +
      "</div>" +

      '<div class="pro-card" style="background:rgba(217,184,120,.08);border-color:rgba(217,184,120,.28)">' +
      "<h4><span class=\"ico\">🕯</span>오늘의 한 줄</h4>" +
      "<p style=\"font-family:var(--serif);font-size:14.5px;line-height:1.8;color:#f4e6c9\">" +
      iga(a1.card.name) + " 건네는 말 — “" + (a1.rev ? a1.card.rev.general : a1.card.up.general) + "”</p>" +
      "</div>" +

      '<p class="pro-fineprint">심화 리딩은 뽑힌 5장의 키워드·방향·영역 점수를 조합해 계산합니다. 같은 카드라도 함께 나온 카드에 따라 해석이 달라지며, 결과는 재미와 성찰을 위한 것입니다.</p>';
  }

  function tarotPreviewHTML(cards, extra) {
    return '<div class="pro-blur"><div class="pro-blur-in">' +
      '<div class="pro-spread5">' +
      cards.map((c, i) => miniCardHTML(c, POS5[i], false)).join("") +
      extra.map((c, i) => miniCardHTML(c, POS5[i + 3], true)).join("") +
      "</div>" +
      "<h4 style=\"margin:10px 0 8px;font-size:13px;font-weight:800\">🔎 종합 해석</h4>" +
      "<p style=\"font-size:12.5px;line-height:1.75\">" + (extra[0].rev ? extra[0].card.rev.general : extra[0].card.up.general) + " " +
      (extra[1].rev ? extra[1].card.rev.general : extra[1].card.up.general) + "</p>" +
      "</div><span class=\"pro-blur-tag\">🔒 추가 2장과 행동 조언은 이용권 코드 확인 후 열려요</span></div>";
  }

  function tarotProHTML(cards, extra, scores) {
    const A = analyzeTarot(cards, extra, scores);
    const locked = !isUnlocked();
    return '<div class="pro-hd"><h2><span class="spark">✦</span>타로 심화 리딩</h2><span class="pro-badge">PRO</span></div>' +
      (locked
        ? lockHTML("tarot") + tarotPreviewHTML(cards, extra)
        : openBarHTML() +
          '<div class="pro-spread5">' +
          cards.map((c, i) => miniCardHTML(c, POS5[i], false)).join("") +
          extra.map((c, i) => miniCardHTML(c, POS5[i + 3], false)).join("") +
          "</div>" +
          '<p class="pro-sub" style="margin:2px 2px 12px">3장이 오늘의 흐름을 말했다면, 두 장이 더해져 <b style="color:#f0d9a8">무엇이 막고 있는지</b>와 ' +
          '<b style="color:#f0d9a8">어디로 움직이면 되는지</b>가 드러났어요. 추가된 두 장은 기존 카드와 겹치지 않게 새로 뽑았습니다.</p>' +
          '<div class="pro-wrap">' + deepTarotHTML(cards, extra, A) + "</div>");
  }

  /* =========================================================
     붙이기 / 재렌더
     ========================================================= */
  function animateMeters(root) {
    requestAnimationFrame(function () {
      Array.prototype.forEach.call(root.querySelectorAll(".pro-meter .bar > i"), function (i) {
        i.style.width = i.dataset.w + "%";
      });
      Array.prototype.forEach.call(root.querySelectorAll(".elbar .t > i"), function (i) {
        i.style.width = i.dataset.w + "%";
      });
    });
  }

  function bindPro(root, kind) {
    Array.prototype.forEach.call(root.querySelectorAll("[data-pro-act]"), function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const act = btn.getAttribute("data-pro-act");
        if (act === "open") openSheet(kind === "tarot" ? "tarot" : "saju");
        else if (act === "key") openSheet("key");
        else if (act === "preview-on") {
          state.preview = true;
          rerender();
          toast("심화 미리보기 모드로 열었어요 · 저장되지 않아요");
        } else if (act === "preview-off") {
          state.preview = false;
          rerender();
        }
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-pro-toggle]"), function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const t = document.getElementById(btn.getAttribute("data-pro-toggle"));
        if (!t) return;
        const hide = t.classList.toggle("hidden");
        btn.textContent = hide ? "대운 8개 전체 해설 보기 ▾" : "대운 8개 전체 해설 접기 ▴";
        sync();
      });
    });
  }

  function attachSaju(s) {
    if (!s) return;
    state.saju = s;
    const host = document.getElementById("saju-result");
    if (!host) return;
    let box = document.getElementById("saju-pro");
    if (!box) {
      box = document.createElement("div");
      box.id = "saju-pro";
      host.appendChild(box);
    }
    box.innerHTML = sajuProHTML(s);
    bindPro(box, "saju");
    animateMeters(box);
    sync();
  }

  function attachTarot(cards, scores, keepExtra) {
    if (!cards || !cards.length) return;
    const extra = keepExtra && state.tarot && state.tarot.extra ? state.tarot.extra : pickExtra(cards);
    state.tarot = { cards: cards, scores: scores, extra: extra };
    const host = document.getElementById("tarot-result");
    if (!host) return;
    let box = document.getElementById("tarot-pro");
    if (!box) {
      box = document.createElement("div");
      box.id = "tarot-pro";
      host.appendChild(box);
    }
    box.innerHTML = tarotProHTML(cards, extra, scores);
    bindPro(box, "tarot");
    animateMeters(box);
    sync();
  }

  function rerender() {
    if (state.saju) attachSaju(state.saju);
    if (state.tarot) attachTarot(state.tarot.cards, state.tarot.scores, true);
  }

  /* =========================================================
     결제 / 이용권 시트
     ========================================================= */
  let modalEl = null;

  // iframe 임베드에서는 position:fixed 가 iframe 맨 아래(부모 화면 밖)에 붙는다.
  // 그래서 임베드일 때는 결제 버튼이 있던 자리에 시트를 띄운다.
  let lastTriggerBottom = 0;
  function embedMode() {
    return !!(window.parent && window.parent !== window);
  }
  function trackTrigger(e) {
    const t = e.target && e.target.closest
      ? e.target.closest("[data-pro-act],[data-pro-pay],[data-pro-activate],[data-pro-close]")
      : null;
    if (!t) return;
    const r = t.getBoundingClientRect();
    lastTriggerBottom = Math.round(r.bottom + (window.pageYOffset || 0));
  }

  function buildSheet(kind, notice) {
    const isPay = kind === "pay";
    const kindName = state.sheetKind === "saju" ? "사주 심화 리포트" : "타로 심화 리딩";
    const noLink = !CONFIG.checkoutUrl;
    return '<div class="pm-bg" data-pro-close="1"></div>' +
      '<div class="pm-sheet" role="dialog" aria-modal="true" aria-label="심화 리포트 열기">' +
      '<div class="pm-grab"></div>' +
      '<div class="pm-head"><h3>' + (isPay ? "심화 리포트 열기" : "이용권 코드 입력") + "</h3>" +
      '<button class="pm-x" type="button" data-pro-close="1" aria-label="닫기">✕</button></div>' +
      '<p class="pm-desc">' +
      (isPay
        ? kindName + (hasBatchim(kindName) ? "을" : "를") + " 포함해, 결제 1건으로 타로 심화와 사주 심화가 " + esc(String(CONFIG.accessDays)) + "일 동안 열려요. Polar 결제창에서 결제를 마치면 이용권 코드(License Key)가 메일과 Polar 고객 포털에 발급되고, 그 코드를 아래에 입력하면 이 브라우저에 저장돼 다음에도 열려요."
        : "이용권 코드(License Key)를 받았다면 그대로 붙여넣어 주세요. 확인되면 잠금이 풀리고, 이 브라우저에 저장돼 " + esc(String(CONFIG.accessDays)) + "일 동안 열려 있어요.") +
      "</p>" +

      (isPay
        ? '<div class="pro-box"><div class="bx-t"><b>' + esc(CONFIG.productName) + '</b><span>' + esc(CONFIG.priceText) + "</span></div>" +
          '<p>' + esc(CONFIG.priceNote) + "<br>결제는 Polar(Polar Software, Inc.) 보안 결제창에서 이뤄지고, 카드 정보는 이 사이트에 저장되지 않아요.</p></div>"
        : "") +

      (notice ? '<div class="pro-notice ' + (notice.tone === "err" ? "is-err" : notice.tone === "ok" ? "is-ok" : "") + '" data-live="1">' +
        '<span>' + (notice.tone === "err" ? "⚠️" : notice.tone === "ok" ? "✅" : "ℹ️") + "</span><span>" + esc(notice.msg) + "</span></div>" : "") +

      (isPay
        ? '<button class="pro-cta" type="button" data-pro-pay="1">' +
          (noLink ? "Polar 스토어 연동 준비 중" : "Polar 결제창 열기 · " + esc(CONFIG.priceText)) + "</button>" +
          (noLink
            ? '<div class="pro-notice" style="margin-top:10px"><span>🛠</span><span>결제 링크가 아직 연결되지 않았어요. 이용권 코드(License Key)가 있으면 아래에 입력해 주세요.</span></div>'
            : "") +
          '<hr class="pro-hr" />'
        : "") +

      '<div class="pro-form">' +
      '<label for="pro-key">이용권 코드 (License Key)</label>' +
      '<input id="pro-key" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="예: TAROT-1C285B2D-6CE6-4BC7-B8BE-ADB6A7E304DA" />' +
      '<button class="pro-cta" type="button" data-pro-activate="1">이용권 코드 확인하고 열기</button>' +
      "</div>" +
      (CONFIG.portalUrl
        ? '<p class="pro-fineprint" style="margin-top:2px"><a href="' + esc(CONFIG.portalUrl) + '" target="_blank" rel="noopener" style="color:#f0d9a8">Polar 고객 포털에서 내 이용권 코드 찾기</a></p>'
        : "") +
      '<p class="pro-fineprint">· 코드 확인은 Polar의 고객용 공개 License Key API로 처리하며, 인증 토큰은 페이지에 들어가지 않아요. 확인된 기록은 이 브라우저에만 저장돼요.<br>' +
      "· 코드가 보이지 않으면 결제 완료 메일에 온 링크나 Polar 고객 포털에서도 같은 코드를 볼 수 있어요.</p>" +
      "</div>";
  }

  function openSheet(kind, notice) {
    state.sheetKind = kind === "tarot" ? "tarot" : kind === "saju" ? "saju" : state.sheetKind;
    if (!modalEl) return;
    modalEl.innerHTML = buildSheet(kind === "key" ? "key" : "pay", notice);
    if (embedMode()) {
      const docH = (document.body && document.body.scrollHeight) || 0;
      const top = docH > 700 ? Math.min(lastTriggerBottom, docH - 640) : lastTriggerBottom;
      modalEl.style.top = Math.max(0, top) + "px";
      modalEl.classList.add("is-anchored");
    } else {
      modalEl.style.top = "";
      modalEl.classList.remove("is-anchored");
    }
    modalEl.classList.add("on");
    bindSheet();
    sync();
    const inp = modalEl.querySelector("#pro-key");
    if (kind === "key" && inp) setTimeout(() => inp.focus(), 260);
  }

  function closeSheet() {
    if (!modalEl) return;
    modalEl.classList.remove("on");
    modalEl.classList.remove("is-anchored");
    modalEl.style.top = "";
    modalEl.innerHTML = "";
    sync();
  }

  function liveNotice(tone, msg) {
    if (!modalEl) return;
    let live = modalEl.querySelector(".pro-notice[data-live]");
    if (!live) {
      const form = modalEl.querySelector(".pro-form");
      if (!form) return;
      live = document.createElement("div");
      live.setAttribute("data-live", "1");
      form.insertBefore(live, form.firstChild);
    }
    live.className = "pro-notice" + (tone === "err" ? " is-err" : tone === "ok" ? " is-ok" : "");
    live.innerHTML = "<span>" + (tone === "err" ? "⚠️" : tone === "ok" ? "✅" : "ℹ️") + "</span><span>" + esc(msg) + "</span>";
    sync();
  }

  function bindSheet() {
    Array.prototype.forEach.call(modalEl.querySelectorAll("[data-pro-close]"), function (el) {
      el.addEventListener("click", closeSheet);
    });

    const pay = modalEl.querySelector("[data-pro-pay]");
    if (pay)
      pay.addEventListener("click", function () {
        if (!CONFIG.checkoutUrl) {
          const inp = modalEl.querySelector("#pro-key");
          if (inp) inp.focus();
          liveNotice("", "Polar 스토어 연동 준비 중이에요. Checkout Link가 연결되면 이 버튼에서 바로 Polar 결제창이 열립니다. 지금은 미리보기로 심화 화면을 확인할 수 있어요.");
          toast("Polar 스토어 연동 준비 중이에요");
          return;
        }
        startCheckout();
      });

    const act = modalEl.querySelector("[data-pro-activate]");
    if (act)
      act.addEventListener("click", async function () {
        if (state.busy) return;
        const inp = modalEl.querySelector("#pro-key");
        const code = inp ? inp.value : "";
        state.busy = true;
        const label = act.textContent;
        act.disabled = true;
        act.textContent = "이용권 코드 확인 중…";
        let res;
        try {
          res = await verifyLicense(code);
        } catch (e) {
          res = { ok: false, msg: "이용권 코드를 확인하지 못했어요. 잠시 후 다시 시도해 주세요." };
        }
        state.busy = false;
        act.disabled = false;
        act.textContent = label;
        if (res.ok) {
          if (res.rec) savePurchase(res.rec);
          closeSheet();
          rerender();
          toast("이용권 코드가 확인됐어요 · 심화 리포트를 열었어요");
        } else {
          liveNotice("err", res.msg || "확인하지 못했어요.");
        }
      });

    const inp = modalEl.querySelector("#pro-key");
    if (inp)
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          const b = modalEl.querySelector("[data-pro-activate]");
          if (b) b.click();
        }
      });
  }

  // Polar Checkout Link 열기 (iframe 안에서는 새 탭)
  function startCheckout() {
    const url = CONFIG.checkoutUrl;
    if (!url) return false;
    const inFrame = !!(window.parent && window.parent !== window);
    if (!inFrame) {
      try { location.href = url; } catch (e) { window.top.location.href = url; }
      return true;
    }
    // 임베드된 페이지에서는 Polar 결제창을 iframe 안에 띄울 수 없어 새 탭으로 연다.
    try {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return true;
    } catch (e) {}
    try { window.top.location.href = url; } catch (err) { location.href = url; }
    return true;
  }

  // Polar 결제 후 돌아온 주소의 파라미터 처리
  //   ?license_key=…  → 바로 검증 (Success URL에 넣어 두면 자동으로 열린다)
  //   ?checkout_id=…  → 결제 세션 ID일 뿐 코드가 아니므로 코드 입력을 안내
  async function checkReturnParams() {
    let params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    const licKey = params.get("license_key") || params.get("licenseKey") || params.get("licensekey") || "";
    const checkoutId = params.get("checkout_id") || params.get("checkoutId") || "";
    if (!licKey && !checkoutId) return;

    // 주소에서 값을 지워 새로고침 시 재검증/오작동을 막는다
    try {
      const u = new URL(location.href);
      ["license_key", "licenseKey", "licensekey", "checkout_id", "checkoutId", "session_id"].forEach(function (k) {
        u.searchParams.delete(k);
      });
      history.replaceState({}, "", u.pathname + u.search + u.hash);
    } catch (e) {}

    if (licKey) {
      openSheet("key", { tone: "", msg: "결제 후 받은 이용권 코드를 확인하고 있어요…" });
      const res = await verifyLicense(licKey);
      if (res.ok) {
        if (res.rec) savePurchase(res.rec);
        closeSheet();
        rerender();
        toast("이용권 코드가 확인됐어요 · 심화 리포트를 열었어요");
      } else {
        liveNotice("err", res.msg);
        const inp = modalEl && modalEl.querySelector("#pro-key");
        if (inp) inp.value = licKey;
      }
      return;
    }

    openSheet("key", {
      tone: "",
      msg: "Polar 결제 후 돌아왔어요. 결제 완료 메일이나 Polar 고객 포털의 이용권 코드(License Key)를 붙여넣으면 심화 리포트가 열려요."
    });
  }

  /* =========================================================
     부트
     ========================================================= */
  function previewFromUrl() {
    try {
      return new URLSearchParams(location.search).get(CONFIG.previewParam) === CONFIG.previewValue;
    } catch (e) {
      return false;
    }
  }

  function init() {
    state.preview = state.preview || previewFromUrl();
    state.purch = loadPurchase();

    // 기간제 검증 — 만료됐거나 Polar에서 granted가 아니면 잠금 화면으로 되돌린다
    if (state.purch) {
      const exp = recordExpiry(state.purch);
      if (exp !== null && exp <= Date.now()) {
        expirePurchase();
        rerender();
      } else {
        revalidatePurchase().then(function () { rerender(); });
      }
    }

    modalEl = document.createElement("div");
    modalEl.className = "pro-modal";
    document.body.appendChild(modalEl);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modalEl && modalEl.classList.contains("on")) closeSheet();
    });
    document.addEventListener("click", trackTrigger, true);

    // ?preview=pro 안내
    if (state.preview) {
      document.documentElement.setAttribute("data-pro-preview", "1");
    }
    // Polar 결제 후 ?license_key=... / ?checkout_id=... 로 돌아온 경우 처리
    checkReturnParams();
  }

  /* 공개 API */
  window.Pro = {
    attachSaju: attachSaju,
    attachTarot: attachTarot,
    isUnlocked: isUnlocked,
    openSheet: openSheet,
    config: CONFIG,
    preview: function () { state.preview = true; rerender(); },
    lock: function () { state.preview = false; rerender(); }
  };

  // 스크립트 실행 시점에 미리보기 상태를 잡아둔다 (app.js 가 먼저 그리는 경우 대비)
  state.preview = previewFromUrl();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
