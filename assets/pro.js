/* =========================================================
   타로 카드 리딩 — 유료 심화 리포트 (PRO · 다국어)
   · 타로 심화: 추가 2장(장애물·조언) · 5장 종합 · 카드별 심층 · 4영역(연애·재물·직장·건강) · 시기별 흐름 · 행동 조언
   · PayPal Checkout (JavaScript SDK) $1.99 / 페이앱 1,900원 · 이 앱 전용 24시간 이용권
   · 모든 문구는 assets/lang/*.js 팩에서 온다 (계산은 키로만)
   ========================================================= */
(function (window, document) {
  "use strict";

  const I = window.I18N;
  function P() { return I.pack(); }
  function T(k, v) { return I.t(k, v); }
  function F(s, v) { return I.fmt(s, v); }
  function PR() { return P().pro || {}; }

  const CONFIG = Object.assign(
    {
      // PayPal Live — Client ID는 공개 값입니다. Secret key는 절대 프론트엔드에 넣지 않습니다.
      clientId: "",
      currency: "USD",
      intent: "capture",
      amount: "1.99",
      priceText: "$1.99",
      // 기간제 이용권 — 결제 완료 시점부터 24시간 (accessDays: 1일) · 이 앱의 심화 리포트만 열림
      accessDays: 1,
      accessHours: 24,
      priceNote: "24시간 이용권 · 타로 심화 리포트",
      productName: "타로 심화 리포트",
      // PayPal 결제창에 표시되는 상품 설명
      itemDesc: "ceptall Tarot Deep Report",
      sdkUrl: "",
      appId: "tarot",
      // 이 앱 전용 이용권 저장 키 (앱끼리 서로 열어 주지 않는다)
      storageKey: "ceptall_pro_purchase_tarot_v2",
      // 예전 기록 호환(읽기만): 타로&사주 통합 24시간 이용권 → 구 30일 올패스
      legacyStorageKeys: ["ceptall_pro_purchase_tarot_v1", "ceptall_pro_purchase_v1"],
      legacyStorageKey: "",
      previewParam: "preview",
      previewValue: "pro",
      dodo: { enabled: false, default: false, payParam: "pay", appCode: "", checkoutUrl: "", verifyUrl: "" },
      payapp: { enabled: false, default: false, payParam: "pay", appId: "", krw: 0, krwText: "", createUrl: "", verifyUrl: "", healthUrl: "", jsUrl: "https://lite.payapp.kr/public/api/v2/payapp-lite.js" }
    },
    window.PAYPAL_CONFIG || {}
  );
  CONFIG.dodo = Object.assign(
    { enabled: false, default: false, payParam: "pay", appCode: "", checkoutUrl: "", verifyUrl: "" },
    CONFIG.dodo || {}
  );
  CONFIG.payapp = Object.assign(
    { enabled: false, default: false, payParam: "pay", appId: "", krw: 0, krwText: "", createUrl: "", verifyUrl: "", healthUrl: "", jsUrl: "https://lite.payapp.kr/public/api/v2/payapp-lite.js" },
    CONFIG.payapp || {}
  );


  /* ---------- 기본 상수 ---------- */
  const ELS = ["wood", "fire", "earth", "metal", "water"];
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

  /* ---------- 상태 ---------- */
  const state = {
    preview: false,
    purch: null,
    expired: false,
    tarot: null,
    sheetKind: "saju",
    sheetNotice: null,
    sheetOpen: false,
    busy: false
  };

  /* ---------- ceptall 분석: 앱 전환 이벤트(부모 창 트래커로 전달) ---------- */
  const CA_SLUG = "tarot-card-reader";
  function caTrack(kind, label) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: "ceptall-track",
          target_type: kind,
          target: CA_SLUG,
          label: String(label || "").slice(0, 80)
        }, "https://ceptall.co.kr");
      }
    } catch (e) {}
  }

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

  /* ---------- 결제 기록 · 24시간 이용권 (PayPal) ----------
     · PayPal 주문이 COMPLETED 로 끝나면 바로 이 브라우저에 기록한다.
       { provider:"paypal", orderId, captureId, payerId, status:"COMPLETED",
         amount, currency, product, at, expiresAt }
     · 만료일(expiresAt)은 결제 시각 + accessDays(30)일.
  ------------------------------------------------ */
  function readPurchaseKey(key) {
    if (!key) return null;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || !d.orderId) return null;
      return d;
    } catch (e) {
      return null;
    }
  }
  /* 이 앱 전용 기록을 먼저 보고, 없으면 예전 '30일 올패스' 공용 기록(legacyStorageKey)을 인정한다.
     (공용 기록으로 이미 결제했던 이용자가 잠기지 않도록 — 새 결제는 앱 전용 키에만 저장된다) */
  function legacyKeys() {
    const out = [];
    if (Array.isArray(CONFIG.legacyStorageKeys)) { CONFIG.legacyStorageKeys.forEach(function (k) { if (k) out.push(k); }); }
    if (CONFIG.legacyStorageKey) out.push(CONFIG.legacyStorageKey);
    return out.filter(function (k, i, a) { return k !== CONFIG.storageKey && a.indexOf(k) === i; });
  }
  function loadPurchase() {
    const own = readPurchaseKey(CONFIG.storageKey);
    if (own && recordValid(own)) return own;
    const keys = legacyKeys();
    for (let i = 0; i < keys.length; i++) {
      const legacy = readPurchaseKey(keys[i]);
      if (legacy && recordValid(legacy)) return legacy;
    }
    return own;
  }
  function savePurchase(rec) {
    state.purch = rec;
    state.expired = false;
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(rec)); } catch (e) {}
    bridgeMirrorPresent();
  }
  function clearPurchase() {
    state.purch = null;
    try { localStorage.removeItem(CONFIG.storageKey); } catch (e) {}
    bridgeMirrorClear(CONFIG.storageKey);
  }
  // 기간제 이용권 — 저장된 만료 시각이 없으면 결제 시각 + accessDays일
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
    if (!rec || !rec.orderId) return false;
    if (rec.status && rec.status !== "COMPLETED") return false;
    const t = recordExpiry(rec);
    return t === null || t > Date.now();
  }
  function expirePurchase() {
    state.purch = null;
    state.expired = true;
    try { localStorage.removeItem(CONFIG.storageKey); } catch (e) {}
    bridgeMirrorClear(CONFIG.storageKey);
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

  /* ---------- 부모 도메인(ceptall.co.kr) 이용권 미러 ----------
     iOS Safari ITP 로 이 iframe(제3자)의 localStorage 가 비워지는 것에 대비해,
     24시간 이용권(주문) 기록을 부모 페이지(1차 도메인) localStorage 에도 함께 저장하고 부팅 시 되돌려받는다. */
  var PARENT_SYNC_ORIGIN = "https://ceptall.co.kr";
  var bridgeApplying = false;
  function bridgeOn() { return !!(window.parent && window.parent !== window); }
  function bridgePost(msg) { if (!bridgeOn()) return; try { window.parent.postMessage(msg, PARENT_SYNC_ORIGIN); } catch (e) {} }
  function bridgeKeyList() {
    var out = [CONFIG.storageKey];
    if (typeof legacyKeys === "function") { legacyKeys().forEach(function (k) { if (k) out.push(k); }); }
    else if (CONFIG.legacyStorageKey) { out.push(CONFIG.legacyStorageKey); }
    return out.filter(function (k, i, a) { return k && a.indexOf(k) === i; });
  }
  /* 저장소에 실제로 있는 값만 부모에 밀어 둔다 (빈 이프레임이 부모 미러를 지우지 않도록) */
  function bridgeMirrorPresent() {
    if (bridgeApplying) return;
    try {
      var app = String(CONFIG.appId || "");
      bridgeKeyList().forEach(function (k) {
        var v = null;
        try { v = localStorage.getItem(k); } catch (e) { v = null; }
        if (v !== null && v !== "") bridgePost({ type: "lab-sync-storage", app: app, key: k, value: v });
      });
    } catch (e) {}
  }
  /* 해제·만료처럼 이 앱 전용 기록을 지웠을 때는 부모 미러에서도 지운다 */
  function bridgeMirrorClear(key) {
    if (bridgeApplying) return;
    try { bridgePost({ type: "lab-sync-storage", app: String(CONFIG.appId || ""), key: String(key || CONFIG.storageKey), value: null }); } catch (e) {}
  }
  function bridgeRequest() {
    try { bridgePost({ type: "lab-req-storage", app: String(CONFIG.appId || ""), keys: bridgeKeyList() }); } catch (e) {}
  }
  function bridgePickIncoming(cur, incoming) {
    /* 로컬에 이미 기록이 있으면 로컬 우선. 로컬이 없거나 만료·손상이면 부모 기록을 쓴다. */
    if (!incoming || !incoming.orderId) return false;
    if (!cur || !cur.orderId) return true;
    var curValid = recordValid(cur);
    var newValid = recordValid(incoming);
    if (curValid && !newValid) return false;
    if (!curValid && newValid) return true;
    return (recordExpiry(incoming) || 0) > (recordExpiry(cur) || 0);
  }
  function bridgeApply(data) {
    if (!data || typeof data !== "object") return;
    var changed = false;
    var keys = bridgeKeyList();
    bridgeApplying = true;
    try {
      Object.keys(data).forEach(function (k) {
        if (keys.indexOf(k) < 0) return;
        var v = data[k];
        if (typeof v !== "string" || !v) return;
        var incoming = null;
        try { incoming = JSON.parse(v); } catch (e) { incoming = null; }
        if (!incoming || !incoming.orderId) return;
        var curRaw = null;
        try { curRaw = localStorage.getItem(k); } catch (e) { curRaw = null; }
        if (curRaw === v) return;
        var cur = null;
        try { cur = curRaw ? JSON.parse(curRaw) : null; } catch (e) { cur = null; }
        if (!bridgePickIncoming(cur, incoming)) return;
        try { localStorage.setItem(k, v); changed = true; } catch (e) {}
      });
    } finally { bridgeApplying = false; }
    if (!changed) return;
    var had = isUnlocked();
    state.purch = loadPurchase();
    if (state.purch) {
      var exp = recordExpiry(state.purch);
      if (exp !== null && exp <= Date.now()) { state.purch = null; state.expired = true; }
    }
    if (state.type || state.id || state.tarot || state.saju) rerender();
    if (!had && isUnlocked()) { try { toast(pt("opened")); } catch (e) {} }
  }
  window.addEventListener("message", function (e) {
    if (e.origin !== PARENT_SYNC_ORIGIN) return;
    var d = e.data;
    if (!d || typeof d !== "object" || d.type !== "lab-storage") return;
    if (String(d.app) !== String(CONFIG.appId || "")) return;
    bridgeApply(d.data);
  });

  /* 앱 단독 24시간 이용권 배지 (다른 앱의 잠금은 열지 않는다) */
  function passStripHTML() {
    return '<div class="pass-strip">' +
      '<span class="pass-pill">✦ ' + esc(pt("passBadge", { n: CONFIG.accessDays })) + "</span>" +
      '<span class="pass-sub">' + esc(pt("passSub", { n: CONFIG.accessDays })) + "</span>" +
      "</div>";
  }

  /* ---------- 잠금 카드 · PayPal 결제 영역 ---------- */
  function payBoxHTML(scope) {
    const prov = payProvider();
    const titleKey = prov === "dodo" ? "payTitleD" : (prov === "payapp" ? "payTitleP" : "payTitle");
    const subKey = prov === "dodo" ? "paySubD" : (prov === "payapp" ? "paySubP" : "paySub");
    const fineKey = prov === "dodo" ? "dodoSecure" : (prov === "payapp" ? "payappSecure" : "secure");
    return '<div class="pp-box">' +
      '<div class="pp-head"><b>' + esc(pt(titleKey)) + "</b><span>" + esc(priceLabel()) + "</span></div>" +
      '<p class="pp-sub">' + esc(pt(subKey, { n: CONFIG.accessDays })) + "</p>" +
      '<p class="pp-keep">' + esc(pt("keepNote")) + "</p>" +
      '<div class="pp-host" id="pp-host-' + scope + '"><div class="pp-loading">' + esc(pt(prov === "payapp" ? "loadingP" : "loading")) + "</div></div>" +
      '<div class="pp-note" id="pp-note-' + scope + '" role="status" aria-live="polite"></div>' +
      '<p class="pp-fine">' + esc(pt(fineKey)) + "</p>" +
      "</div>";
  }

  function lockHTML(kind, previewHTML) {
    const L = PR().lock || {};
    const isSaju = kind === "saju";
    const scope = isSaju ? "saju" : "tarot";
    const title = isSaju ? L.sajuTitle : L.tarotTitle;
    const desc = isSaju ? L.sajuDesc : L.tarotDesc;
    const y1 = new Date().getFullYear();
    const y2 = y1 + 1;
    const feats = (isSaju ? L.featSaju : L.featTarot) || [];
    const price = esc(priceLabel());
    return '<div class="pro-lock">' +
      passStripHTML() +
      "<h3>" + title + "</h3>" +
      (state.expired ? '<div class="pro-notice is-err" style="margin-bottom:12px"><span>⏳</span><span>' + esc(pt("expired", { n: CONFIG.accessDays })) + "</span></div>" : "") +
      '<p class="pass-line">' + pt("passLine", { n: CONFIG.accessDays }) + "</p>" +
      '<p class="lock-desc">' + desc + "</p>" +
      (previewHTML || "") +
      '<p class="feats-head">' + esc(pt("featsHead")) + "</p>" +
      '<ul class="pro-feats">' + feats.map((f) => '<li><span class="tick">✦</span><span>' + F(f, { y1: y1, y2: y2 }) + "</span></li>").join("") + "</ul>" +
      '<div class="pro-price-row"><span class="pro-price">' + price + "<small>" + esc(pt("priceSmall", { n: CONFIG.accessDays })) + "</small></span>" +
      '<span class="value-note">' + esc(pt("valueNote")) + "</span></div>" +
      payBoxHTML(scope) +
      '<p class="pro-lockfoot">' + esc(pt(payProvider() === "dodo" ? "lockFootD" : (payProvider() === "payapp" ? "lockFootP" : "lockFoot"), { n: CONFIG.accessDays })) + "</p>" +
      "</div>";
  }

  function openBarHTML() {
    const L = PR().openbar || {};
    if (state.preview) {
      return '<div class="pro-openbar is-preview"><span class="dot-live"></span><span>' + esc(L.preview) + "</span>" +
        '<button class="ob-btn" type="button" data-pro-act="preview-off">' + esc(L.off) + "</button></div>";
    }
    const rec = state.purch || {};
    const until = rec.expiresAt ? fmtDay(rec.expiresAt) : "";
    return '<div class="pro-openbar"><span class="dot-live"></span><span>' + esc(pt((state.purch && state.purch.provider === "dodo") ? "openBarD" : ((state.purch && state.purch.provider === "payapp") ? "openBarP" : "openBar"))) +
      (rec.orderId ? ' · <code class="pp-oid">' + esc(rec.orderId) + "</code>" : "") +
      (until ? " · " + esc(pt("untilLabel", { d: until })) : "") + "</span>" +
      (rec.orderId ? '<button class="ob-btn" type="button" data-pro-act="copy">' + esc(pt("copy")) + "</button>" : "") +
      "</div>";
  }
  function proHeader(kind) {
    const L = PR();
    return '<div class="pro-hd"><h2><span class="spark">✦</span>' + esc(kind === "saju" ? L.titleSaju : L.titleTarot) + '</h2><span class="pro-badge">' + esc(L.badge || "PRO") + "</span></div>";
  }

  /* =========================================================
     타로 심화
     ========================================================= */
  function POS5() { return P().tarot.pos5 || P().tarot.pos || []; }
  const W5 = [0.85, 1.0, 1.1, 1.05, 1.15];

  function cardName(c) {
    const tx = I.card(c.card);
    return (tx && tx.name) || "";
  }
  function cardSide(c) {
    const tx = I.card(c.card) || {};
    const base = (c.rev ? tx.rev : tx.up) || {};
    return Object.assign({}, base, {
      advice: tx.advice || base.advice || "",
      obstacle: tx.obstacle || base.obstacle || "",
      hint: tx.hint || base.hint || "",
      timing: tx.timing || base.timing || "",
      luck: tx.luck || base.luck || ""
    });
  }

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
    const deep = {};
    ["love", "money", "work", "health"].forEach((k) => {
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
      const list = ((I.card(c.card) || {}).kw) || [];
      list.forEach((k) => {
        kw[k] = (kw[k] || 0) + (i >= 3 ? 1.4 : 1);
      });
    });
    const topKw = Object.keys(kw).sort((a, b) => kw[b] - kw[a]).slice(0, 6);
    const repKw = Object.keys(kw).filter((k) => kw[k] >= 2);

    const revCount = all.filter((c) => c.rev).length;

    return { all, deep, topKw, repKw, revCount, extra };
  }

  function revText(n) {
    const T4 = (PR().tarotDeep || {}).ratioText || [];
    const i = n <= 1 ? 0 : n === 2 ? 1 : n === 3 ? 2 : 3;
    return F(T4[i] || "", { n: n });
  }

  function combiText(a, b, roleA, roleB, mode) {
    const L = PR().tarotDeep || {};
    const both = !a.rev && !b.rev;
    const bothRev = a.rev && b.rev;
    const head = F(L.combiHead, {
      roleA, roleB,
      a: cardName(a), b: cardName(b),
      orient: both ? L.combiOrientBoth : bothRev ? L.combiOrientBothRev : L.combiOrientMixed
    });
    let body;
    if (mode === "advice") {
      body = both ? L.combiAdviceBoth : bothRev ? L.combiAdviceBothRev : a.rev ? L.combiAdviceARev : L.combiAdviceAUp;
    } else {
      body = both ? L.combiObstBoth : bothRev ? L.combiObstBothRev : a.rev ? L.combiObstARev : L.combiObstAUp;
    }
    return head + " " + body;
  }

  function miniCardHTML(c, pos, hidden) {
    const face = window.CardArt ? window.CardArt.cardFace(Object.assign({}, c.card, { name: cardName(c), rev: c.rev })) : "";
    return '<div class="pro-mini"><div class="mi' + (hidden ? " is-hidden" : "") + '">' + face +
      (hidden ? '<span class="lockmini">🔒</span>' : "") + "</div>" +
      '<div class="ml">' + esc(pos.k) + "</div>" +
      '<div class="mn">' + (hidden ? "??? " : esc(cardName(c))) + (c.rev && !hidden ? ' <span class="mrev">' + esc(P().tarot.revShort || "") + "</span>" : "") + "</div></div>";
  }

  /* ---------- 타로 심화 2단계: 카드별 심층 · 영역별 · 시기별 · 피할 것/행운 ---------- */
  function tarotRevTag(c) {
    return c.rev ? " (" + P().tarot.orient.rev + ")" : "";
  }

  function tarotCardByCardHTML(A, D2) {
    const labels = [D2.posMind, D2.posFlow, D2.posLast, D2.posObst, D2.posAdv];
    const rows = A.all.map(function (c, i) {
      const sd = cardSide(c);
      let body;
      if (i === 0) body = sd.general;
      else if (i === 1) body = sd.general + (sd.timing ? " " + F(D2.timingLine, { timing: sd.timing }) : "");
      else if (i === 2) body = sd.general;
      else if (i === 3) body = sd.obstacle || sd.general;
      else body = sd.advice || sd.general;
      if (c.rev && sd.hint) body += " " + F(D2.revHint, { hint: sd.hint });
      return '<div class="pro-cd">' +
        '<div class="pcd-top"><span class="pcd-pos">' + esc(labels[i] || "") + '</span><b>' + esc(cardName(c)) + esc(tarotRevTag(c)) + '</b></div>' +
        '<p>' + esc(body) + '</p></div>';
    }).join("");
    return '<div class="pro-card">' +
      "<h4><span class=\"ico\">🃏</span>" + esc(D2.cardTitle || "") + "</h4>" +
      '<p class="pro-lead">' + esc(D2.cardSub || "") + "</p>" + rows + "</div>";
  }

  function tarotFieldHTML(A, extra, D2) {
    const keys = ["love", "money", "work", "health"];
    const names = { love: D2.fLove, money: D2.fMoney, work: D2.fWork, health: D2.fHealth };
    const icos = { love: "💗", money: "🪙", work: "💼", health: "🌿" };
    const lowest = keys.slice().sort(function (x, y) { return A.deep[x] - A.deep[y]; })[0];
    const os = cardSide(extra[0]), as = cardSide(extra[1]);
    const blocks = keys.map(function (k) {
      let dom = A.all[0], dv = -1;
      A.all.forEach(function (c) {
        const v = Math.abs(((c.card.e || {})[k]) || 0);
        if (v > dv) { dv = v; dom = c; }
      });
      const ds = cardSide(dom);
      const sc = A.deep[k];
      return '<div class="pro-field">' +
        '<div class="pf-top"><b>' + icos[k] + " " + esc(names[k] || k) + "</b><span>" + sc + "</span></div>" +
        '<div class="pro-meter"><span>' + esc(D2.fieldMeter || "") + '</span><div class="bar"><i data-w="' + sc + '"></i></div><em>' + sc + "</em></div>" +
        "<p>" + esc(F(D2.fieldLead, { name: cardName(dom), rev: tarotRevTag(dom), text: ds[k] || ds.general || "" })) + "</p>" +
        '<p class="pf-sub">' + esc(F(D2.fieldObst, { name: cardName(extra[0]), text: os[k] || os.general || "" })) + "</p>" +
        '<p class="pf-sub">' + esc(F(D2.fieldAdv, { name: cardName(extra[1]), text: as[k] || as.general || "" })) + "</p>" +
        '<div class="pro-tip" style="margin-top:8px"><span class="ti">👉</span><span>' + esc(F(D2.fieldAct, { act: as.advice || "" })) + "</span></div>" +
        (k === lowest
          ? '<div class="pro-tip" style="margin-top:6px;background:rgba(232,118,95,.09);border-color:rgba(232,118,95,.26);color:#f0b6a6"><span class="ti">⚠️</span><span>' + esc(D2.fieldAvoidLow || "") + "</span></div>"
          : '<div class="pro-tip" style="margin-top:6px"><span class="ti">🚫</span><span>' + esc(F(D2.fieldAvoidGen, { avoid: os.obstacle || "" })) + "</span></div>") +
        "</div>";
    }).join("");
    return '<div class="pro-card">' +
      "<h4><span class=\"ico\">🗂</span>" + esc(D2.fieldTitle || "") + "</h4>" +
      '<p class="pro-lead">' + esc(D2.fieldSub || "") + "</p>" + blocks + "</div>";
  }

  function tarotPeriodHTML(cards, D2) {
    const mind = cards[0], flow = cards[1], last = cards[2];
    const p0 = cardSide(mind), p1 = cardSide(flow), p2 = cardSide(last);
    const tail = function (c, sd) { return c.rev && sd.hint ? " " + F(D2.revHint, { hint: sd.hint }) : ""; };
    const rows = [
      { lab: D2.periodNow, text: p0.general + tail(mind, p0) },
      { lab: D2.periodSoon, text: F(D2.periodSoonBody, { general: p1.general, timing: p1.timing || "" }) + tail(flow, p1) },
      { lab: D2.periodMonth, text: F(D2.periodMonthBody, { general: p2.general, timing: p2.timing || "" }) + tail(last, p2) }
    ];
    return '<div class="pro-card">' +
      "<h4><span class=\"ico\">📆</span>" + esc(D2.periodTitle || "") + "</h4>" +
      '<p class="pro-lead">' + esc(D2.periodSub || "") + "</p>" +
      rows.map(function (r) {
        return '<div class="pro-period"><b>' + esc(r.lab || "") + "</b><p>" + esc(r.text) + "</p></div>";
      }).join("") + "</div>";
  }

  function tarotAvoidLuckyHTML(A, extra, D2, when, where) {
    const keys = ["love", "money", "work", "health"];
    const names = { love: D2.fLove, money: D2.fMoney, work: D2.fWork, health: D2.fHealth };
    const wf = keys.slice().sort(function (x, y) { return A.deep[x] - A.deep[y]; })[0];
    const revs = A.all.filter(function (c) { return c.rev; });
    const revLines = revs.length
      ? revs.map(function (c) {
          return esc(F(D2.avoidRev, { name: cardName(c), hint: cardSide(c).hint || "" }));
        }).join("<br>")
      : esc(D2.avoidRevNone || "");
    const os = cardSide(extra[0]), as = cardSide(extra[1]);
    return '<div class="pro-card">' +
      "<h4><span class=\"ico\">🚧</span>" + esc(D2.avoidTitle || "") + "</h4>" +
      '<div class="pro-tip" style="background:rgba(232,118,95,.09);border-color:rgba(232,118,95,.26);color:#f0b6a6"><span class="ti">⚠️</span><span>' + esc(F(D2.avoidWorst, { field: names[wf] || wf, score: A.deep[wf] })) + "</span></div>" +
      '<div class="pro-tip" style="margin-top:7px"><span class="ti">🚧</span><span>' + esc(F(D2.avoidObst, { text: os.obstacle || "" })) + "</span></div>" +
      '<div class="pro-tip" style="margin-top:7px"><span class="ti">↩️</span><span>' + revLines + "</span></div>" +
      '<h4 style="margin-top:15px"><span class="ico\">🍀</span>' + esc(D2.luckyTitle || "") + "</h4>" +
      '<div class="pro-tip" style="background:rgba(217,184,120,.09);border-color:rgba(217,184,120,.28);color:#f4e6c9"><span class="ti">🍀</span><span>' + esc(F(D2.luckyCard, { name: cardName(extra[1]), luck: as.luck || "" })) + "<br>" + esc(F(D2.luckyTime, { timing: as.timing || "", when: when || "", where: where || "" })) + "</span></div>" +
      '<div class="pro-tip" style="margin-top:7px"><span class="ti">✨</span><span>' + esc(F(D2.luckyAct, { act: as.advice || "" })) + "</span></div>" +
      "</div>";
  }

  function deepTarotHTML(cards, extra, A) {
    const L = PR().tarotDeep || {};
    const D2 = PR().tarotDeep2 || {};
    const scores0 = A.deep;
    const a0 = extra[0], a1 = extra[1];
    const t0 = cardSide(a0);
    const t1 = cardSide(a1);
    const mind = cards[0], flow = cards[1], last = cards[2];
    const worst = ["love", "money", "work"].sort((x, y) => scores0[x] - scores0[y])[0];
    const wName = { love: L.fieldLove, money: L.fieldMoney, work: L.fieldWork }[worst];
    const seed = hash(A.all.map((c) => c.card.id + (c.rev ? "r" : "u")).join("-"));
    const lucky = P().saju.lucky || { times: [""], directions: [""] };
    const when = lucky.times[seed % lucky.times.length];
    const where = lucky.directions[Math.floor(seed / 7) % lucky.directions.length];
    const revWord = (c) => (c.rev ? " (" + P().tarot.orient.rev + ")" : "");

    const step1 = F(L.step1Title, { name: cardName(a1) });
    const step2 = F(L.step2Title, {});
    const step3 = F(L.step3Title, { name: cardName(mind) });
    const step4 = F(L.step4Title, { name: cardName(last) });
    const step5 = F(L.step5Title, { field: wName });

    const steps = [
      { t: step1, b: F(L.step1Body, { text: t1.general, kw: (((I.card(a1.card) || {}).kw) || [""])[0] }) },
      { t: step2, b: F(L.step2Body, { text: t0.general, name: cardName(a0) }) },
      { t: step3, b: F(L.step3Body, { text: cardSide(mind).love }) },
      { t: step4, b: F(L.step4Body, { money: t0.money, work: t0.work, when }) },
      { t: step5, b: F(L.step5Body, { field: wName, score: scores0[worst] }) }
    ];

    const gaugeRows = [
      { n: L.gLove, v: scores0.love }, { n: L.gMoney, v: scores0.money },
      { n: L.gWork, v: scores0.work }, { n: L.gGeneral, v: scores0.general }
    ];

    return "" +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🔎</span>" + esc(L.summaryHead) + "</h4>" +
      "<p>" + F(L.obstMain, {
        name: esc(cardName(a0)), rev: revWord(a0), text: t0.general,
        posD: esc((POS5()[3] || {}).d || ""), root: esc(a0.rev ? L.rootRev : L.rootUp)
      }) + "</p>" +
      "<p>" + F(L.advMain, {
        name: esc(cardName(a1)), rev: revWord(a1), text: t1.general,
        last: esc(cardName(last)), advice: esc(a1.rev ? L.advRev : L.advUp)
      }) + "</p>" +
      "<p>" + esc(scores0.general >= 70 ? L.overall.high : scores0.general >= 50 ? L.overall.mid : L.overall.low) + "</p>" +
      "</div>" +

      tarotCardByCardHTML(A, D2) +
      tarotFieldHTML(A, extra, D2) +
      tarotPeriodHTML(cards, D2) +
      tarotAvoidLuckyHTML(A, extra, D2, when, where) +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">⚖️</span>" + esc(L.ratioTitle) + "</h4>" +
      '<div class="tagline" style="margin-top:0;margin-bottom:10px">' +
      "<span>" + esc(F(L.ratioPos, { n: 5 - A.revCount })) + "</span>" +
      "<span>" + esc(F(L.ratioRev, { n: A.revCount })) + "</span>" +
      "<span>" + esc(F(L.ratioTotal, { n: scores0.general })) + "</span></div>" +
      "<p>" + revText(A.revCount) + "</p>" +
      (A.topKw.length
        ? '<div class="kw" style="margin:11px 0 8px">' + A.topKw.map((k) => "<span>" + esc(k) + "</span>").join("") + "</div>" +
          "<p>" + F(A.repKw.length ? L.kwRepeat : L.kwScatter, {
            top: A.topKw.slice(0, 3).map(esc).join(" · "),
            rep: A.repKw.map(esc).join(PR().chongListSep || ", ")
          }) + "</p>"
        : "") +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">📊</span>" + esc(L.balanceTitle) + "</h4>" +
      gaugeRows.map((g) =>
        '<div class="pro-meter"><span>' + esc(g.n) + '</span><div class="bar"><i data-w="' + g.v + '"></i></div><em>' + g.v + "</em></div>"
      ).join("") +
      '<p style="margin-top:12px">' + esc(L.balanceNote) + "</p>" +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🔗</span>" + esc(L.combiTitle) + "</h4>" +
      "<p>" + combiText(mind, a0, L.roleMind, L.roleObst, "obstacle") + "</p>" +
      "<p>" + combiText(last, a1, L.roleResult, L.roleAdvice, "advice") + "</p>" +
      (flow.card
        ? "<p>" + esc(F(L.combiBridge, { name: cardName(flow), text: "" })) + esc(cardSide(flow).general) + "</p>"
        : "") +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🧭</span>" + esc(L.stepsTitle) + "</h4>" +
      '<ul class="pro-steps">' + steps.map((s) => "<li><b>" + esc(s.t) + "</b>" + esc(s.b) + "</li>").join("") + "</ul>" +
      '<div class="pro-tip"><span class="ti">⏱</span><span>' + F(L.timingTip, { when: esc(when), where: esc(where) }) + "</span></div>" +
      "</div>" +

      '<div class="pro-card" style="background:rgba(217,184,120,.08);border-color:rgba(217,184,120,.28)">' +
      "<h4><span class=\"ico\">🕯</span>" + esc(L.onelineTitle) + "</h4>" +
      '<p style="font-family:var(--serif);font-size:14.5px;line-height:1.8;color:#f4e6c9">' +
      esc(F(L.onelineTpl, { name: cardName(a1), text: t1.general })) + "</p>" +
      "</div>" +

      '<p class="pro-fineprint">' + esc(L.fineprint) + "</p>";
  }

  function tarotPreviewHTML(cards, extra) {
    const L = PR().tarotDeep || {};
    return '<div class="pro-blur"><div class="pro-blur-in">' +
      '<div class="pro-spread5">' +
      cards.map((c, i) => miniCardHTML(c, POS5()[i], false)).join("") +
      extra.map((c, i) => miniCardHTML(c, POS5()[i + 3], true)).join("") +
      "</div>" +
      '<h4 style="margin:10px 0 8px;font-size:13px;font-weight:800">🔎 ' + esc(L.summaryHead) + "</h4>" +
      '<p style="font-size:12.5px;line-height:1.75">' + esc(cardSide(extra[0]).general) + " " + esc(cardSide(extra[1]).general) + "</p>" +
      '</div><span class="pro-blur-tag">' + esc((PR().lock || {}).previewTagTarot) + "</span></div>";
  }

  function tarotProHTML(cards, extra, scores) {
    const A = analyzeTarot(cards, extra, scores);
    const locked = !isUnlocked();
    const L = PR().tarotDeep || {};
    return proHeader("tarot") +
      (locked
        ? lockHTML("tarot", tarotPreviewHTML(cards, extra))
        : openBarHTML() +
          '<div class="pro-spread5">' +
          cards.map((c, i) => miniCardHTML(c, POS5()[i], false)).join("") +
          extra.map((c, i) => miniCardHTML(c, POS5()[i + 3], false)).join("") +
          "</div>" +
          '<p class="pro-sub" style="margin:2px 2px 12px">' + L.sub + "</p>" +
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
        if (act === "copy") copyOrderId();
        else if (act === "preview-on") {
          state.preview = true;
          rerender();
          toast(T("pro.toast.previewOn"));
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
        btn.textContent = hide
          ? btn.getAttribute("data-label-open") || ""
          : btn.getAttribute("data-label-close") || "";
        sync();
      });
    });
  }

  function attachTarot(cards, scores, keepExtra) {
    if (!cards || !cards.length) return;
    const reuse = (keepExtra || (state.tarot && state.tarot.cards === cards)) && state.tarot && state.tarot.extra;
    const extra = reuse ? state.tarot.extra : pickExtra(cards);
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
    if (!isUnlocked()) mountPay("tarot");
    animateMeters(box);
    sync();
  }

  function rerender() {
    if (state.tarot) attachTarot(state.tarot.cards, state.tarot.scores, true);
  }

  /* =========================================================
     PayPal Checkout (JavaScript SDK · 클라이언트 온리)
     · Client ID는 공개 값이라 프론트엔드에 둔다. Secret key는 절대 넣지 않는다.
     · createOrder($2.99 USD) → actions.order.capture()
       → status === "COMPLETED" 이면 즉시 24시간 이용권을 열고 Order ID를 남긴다.
     · 취소·오류는 깨지지 않고 5개국어 안내 문구로 알려 준다.
     ========================================================= */

  /* 결제 UI 문구 — 언어별 */
  const PAY_TX = {
    ko: {
      payTitle: "PayPal로 결제하고 심화 리포트 바로 열기",
      paySub: "24시간 이용권 · 결제가 끝나면 이 브라우저에서 이 리포트가 열려요",
      loading: "PayPal 결제 버튼을 불러오는 중…",
      sdkFail: "PayPal 결제 버튼을 불러오지 못했어요. 네트워크를 확인한 뒤 새로고침해 주세요.",
      noRender: "이 브라우저에서는 PayPal 결제 버튼을 표시할 수 없어요. 다른 브라우저에서 열어 주세요.",
      capturing: "결제를 확인하는 중이에요…",
      opened: "결제가 완료됐어요 · 심화 리포트를 열었어요",
      notCompleted: "결제가 아직 완료되지 않았어요(상태 {status}). 주문 ID {id} — PayPal 활동 내역에서 확인해 주세요.",
      captureFail: "결제는 진행됐지만 확인에 실패했어요. PayPal 활동 내역의 주문 ID로 확인한 뒤 새로고침해 주세요.",
      cancel: "결제를 취소했어요. 필요할 때 다시 눌러 주세요.",
      error: "결제 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.",
      secure: "결제는 PayPal에서 안전하게 처리되고, 카드 정보는 이 사이트에 저장되지 않아요.",
      dodoBtn: "Dodo Payments로 결제",
      dodoPreparing: "결제 페이지를 여는 중이에요…",
      dodoFail: "결제 페이지를 열지 못했어요. 잠시 후 다시 시도해 주세요.",
      dodoVerifying: "결제를 확인하는 중이에요…",
      dodoVerifyFail: "결제 확인에 실패했어요. 잠시 후 새로고침해 주세요.",
      dodoNotPaid: "결제가 아직 완료되지 않았어요(상태 {status}).",
      dodoNewTab: "새 창에서 결제를 진행해 주세요. 결제가 끝나면 이 화면이 자동으로 열려요.",
      dodoSecure: "결제는 Dodo Payments에서 안전하게 처리되고, 카드 정보는 이 사이트에 저장되지 않아요.",
      payTitleD: "Dodo Payments로 결제하고 심화 리포트 바로 열기",
      paySubD: "24시간 이용권 · 카드·카카오페이·네이버페이·페이코로 결제하면 이 리포트가 바로 열려요",
      lockFootD: "Dodo Payments에서 카드·카카오페이·네이버페이·페이코로 1회 결제하면 24시간 동안 이 브라우저에서 타로 심화 리포트가 열려요. 주문 ID는 화면과 이 브라우저에 남아 결제 확인에 쓸 수 있어요.",
      openBarD: "심화 리포트 열림 · Dodo Payments 결제",
      lockFoot: "PayPal 계정이나 카드로 1회 결제하면 24시간 동안 이 브라우저에서 타로 심화 리포트가 열려요. 주문 ID는 화면과 이 브라우저에 남아 결제 확인에 쓸 수 있어요.",
      lockFootP: "페이앱에서 카드·계좌이체 등으로 1회 결제하면 24시간 동안 이 브라우저에서 타로 심화 리포트가 열려요. 주문 ID는 화면과 이 브라우저에 남아 결제 확인에 쓸 수 있어요.",
      expired: "이용 기간(24시간)이 끝나 잠금 상태로 돌아갔어요. 다시 결제하면 바로 열려요.",
      openBar: "심화 리포트 열림 · PayPal 결제",
      openBarP: "심화 리포트 열림 · 페이앱 결제",
      orderIdLabel: "주문 ID",
      untilLabel: "{d}까지",
      copy: "주문 ID 복사",
      copied: "주문 ID를 복사했어요",
      passBadge: "ceptall 24시간 심화 리포트",
      passSub: "24시간 · 이 앱 전용 이용권",
      passLine: "결제 1회로 <b>타로 심화 리포트</b>가 24시간 동안 열려요.",
      appMbti: "MBTI 심화",
      appIdeal: "이상형 도감 심화",
      appTarot: "타로 심화",
      featsHead: "결제 즉시 열리는 것",
      priceSmall: "24시간 이용권",
      valueNote: "커피 한 잔보다 저렴한 24시간",
      loadingP: "페이앱 결제창을 준비하는 중…",
      payTitleP: "페이앱으로 결제하고 심화 리포트 바로 열기",
      paySubP: "24시간 이용권 · 결제가 끝나면 이 브라우저에서 이 리포트가 열려요",
      payappSecure: "결제는 페이앱(PayApp)에서 안전하게 처리되고, 카드 정보는 이 사이트에 저장되지 않아요.",
      payappBtn: "페이앱으로 결제 · {amount}",
      payappPreparing: "페이앱 결제창을 여는 중이에요…",
      payappStartFail: "페이앱 결제를 시작하지 못했어요. 잠시 후 다시 시도해 주세요.",
      payappConfirming: "페이앱 결제 결과를 확인하고 있어요… 결제 창에서 결제를 마쳐 주세요.",
      payappPopupBlocked: "페이앱 결제 창을 열지 못했어요. 브라우저의 팝업 차단을 풀고 다시 시도해 주세요.",
      payappCancel: "페이앱 결제 창을 닫았어요. 결제를 마치지 않았다면 다시 시도할 수 있어요.",
      payappSlow: "결제 확인이 늦어지고 있어요. 결제를 마쳤다면 잠시 후 새로고침해 주세요.",
      payappVerifyFail: "결제 확인에 실패했어요. 잠시 후 새로고침해 주세요.",
      payappVerified: "결제가 확인됐어요 · 심화 리포트를 열었어요",
      payappPhoneLabel: "휴대폰 번호",
      payappPhonePh: "010-1234-5678",
      payappPhoneHint: "페이앱 결제창으로 바로 이동하는 데 쓰여요. 문자는 발송하지 않아요.",
      payappPhoneReq: "휴대폰 번호를 입력해 주세요. (예: 010-1234-5678)",
      payappPhoneBad: "휴대폰 번호를 다시 확인해 주세요. (예: 010-1234-5678)",
      payappReturnChecking: "페이앱 결제 결과를 확인하고 있어요… 잠시만 기다려 주세요.",
      payappPendingSlow: "아직 결제가 확인되지 않았어요. 결제를 마쳤다면 잠시 후 '다시 확인'을 눌러 주세요.",
      payappNotPaid: "결제가 완료되지 않았어요. 결제를 마쳤다면 '다시 확인'을 눌러 주세요.",
      payappRecheck: "다시 확인",
      keepNote: "결제한 브라우저에서 24시간 동안 유지됩니다"
    },
    en: {
      payTitle: "Pay with PayPal and unlock this deep report",
      paySub: "24-hour pass · this deep report opens in this browser once payment completes",
      loading: "Loading PayPal checkout…",
      sdkFail: "Couldn't load the PayPal checkout button. Check your connection and refresh the page.",
      noRender: "PayPal checkout can't be shown in this browser. Please open this page in another browser.",
      capturing: "Confirming your payment…",
      opened: "Payment complete · your deep report is open",
      notCompleted: "The payment isn't complete yet (status: {status}). Order ID {id} — you can check it in your PayPal activity.",
      captureFail: "The payment went through but confirmation failed. Check the order ID in your PayPal activity, then refresh the page.",
      cancel: "Payment cancelled. You can try again whenever you like.",
      error: "Something went wrong during checkout. Please try again in a moment.",
      secure: "Payment is processed securely by PayPal. Card details are never stored on this site.",
      dodoBtn: "Pay with Dodo Payments",
      dodoPreparing: "Opening the checkout page…",
      dodoFail: "Couldn't open the checkout page. Please try again shortly.",
      dodoVerifying: "Confirming your payment…",
      dodoVerifyFail: "Couldn't confirm the payment. Please refresh in a moment.",
      dodoNotPaid: "The payment isn't complete yet (status {status}).",
      dodoNewTab: "Please complete the payment in the new window. This screen unlocks automatically when it's done.",
      dodoSecure: "Payment is processed securely by Dodo Payments. Card details are never stored on this site.",
      payTitleD: "Pay with Dodo Payments and unlock this deep report",
      paySubD: "24-hour pass · pay by card, Kakao Pay, Naver Pay or PAYCO and this deep report unlocks right away",
      lockFootD: "A single payment with Dodo Payments (card, Kakao Pay, Naver Pay or PAYCO) opens the Tarot deep report in this browser for 24 hours. Your order ID stays on this screen and in this browser for payment support.",
      openBarD: "Deep report unlocked · Dodo Payments",
      lockFoot: "One payment with PayPal or a card opens the Tarot deep report in this browser for 24 hours. Your order ID stays on screen and in this browser so you can check the payment.",
      lockFootP: "One payment with PayApp (card, bank transfer and other PayApp methods) opens the Tarot deep report in this browser for 24 hours. Your order ID stays on screen and in this browser so you can check the payment.",
      expired: "Your 24-hour pass has ended and the report is locked again. Pay again to reopen it.",
      openBar: "Deep report open · paid with PayPal",
      openBarP: "Deep report open · paid with PayApp",
      orderIdLabel: "Order ID",
      untilLabel: "until {d}",
      copy: "Copy order ID",
      copied: "Order ID copied",
      passBadge: "ceptall 24-hour deep report",
      passSub: "24 hours · this app only",
      passLine: "One payment opens the <b>Tarot deep report</b> for 24 hours.",
      appMbti: "MBTI deep",
      appIdeal: "Ideal Type deep",
      appTarot: "Tarot deep",
      featsHead: "Opens the moment you pay",
      priceSmall: "24-hour pass",
      valueNote: "Less than one coffee for 24 hours",
      loadingP: "Preparing the PayApp checkout…",
      payTitleP: "Pay with PayApp and unlock this deep report",
      paySubP: "24-hour pass · this deep report opens in this browser once payment completes",
      payappSecure: "Payment is processed securely by PayApp; card details are never stored on this site.",
      payappBtn: "Pay with PayApp · {amount}",
      payappPreparing: "Opening the PayApp checkout…",
      payappStartFail: "Couldn't start the PayApp checkout. Please try again shortly.",
      payappConfirming: "Confirming your PayApp payment… finish the payment in the PayApp window.",
      payappPopupBlocked: "Couldn't open the PayApp payment window. Allow pop-ups in your browser and try again.",
      payappCancel: "The PayApp payment window was closed. You can try again if you didn't finish paying.",
      payappSlow: "Payment confirmation is taking longer. If you finished paying, please refresh in a moment.",
      payappVerifyFail: "Couldn't confirm the payment. Please refresh in a moment.",
      payappVerified: "Payment confirmed · your deep report is open",
      payappPhoneLabel: "Mobile number",
      payappPhonePh: "010-1234-5678",
      payappPhoneHint: "Used to open the PayApp checkout directly. No SMS is sent.",
      payappPhoneReq: "Please enter your mobile number (e.g., 010-1234-5678).",
      payappPhoneBad: "Please check your mobile number (e.g., 010-1234-5678).",
      payappReturnChecking: "Checking your PayApp payment… please wait a moment.",
      payappPendingSlow: "Your payment isn't confirmed yet. If you finished paying, tap 'Check again' in a moment.",
      payappNotPaid: "The payment wasn't completed. If you finished paying, tap 'Check again'.",
      payappRecheck: "Check again",
      keepNote: "Stays active for 24 hours in the browser you paid with"
    },
    ja: {
      payTitle: "PayPalで支払って深掘りレポートをすぐ開く",
      paySub: "24時間利用券 · 決済が完了すると、このブラウザでこのレポートが開きます",
      loading: "PayPal決済ボタンを読み込んでいます…",
      sdkFail: "PayPal決済ボタンを読み込めませんでした。通信状況を確認して再読み込みしてください。",
      noRender: "このブラウザではPayPal決済ボタンを表示できません。別のブラウザで開いてください。",
      capturing: "決済を確認しています…",
      opened: "決済が完了しました · 深掘りレポートを開きました",
      notCompleted: "決済がまだ完了していません（状態: {status}）。注文ID {id} — PayPalのアクティビティで確認してください。",
      captureFail: "決済は行われましたが確認に失敗しました。PayPalのアクティビティで注文IDを確認し、再読み込みしてください。",
      cancel: "決済をキャンセルしました。必要なときにまた押してください。",
      error: "決済中に問題が発生しました。しばらくしてからもう一度お試しください。",
      secure: "決済はPayPalで安全に処理され、カード情報がこのサイトに保存されることはありません。",
      dodoBtn: "Dodo Paymentsで決済",
      dodoPreparing: "決済ページを開いています…",
      dodoFail: "決済ページを開けませんでした。しばらくしてからもう一度お試しください。",
      dodoVerifying: "お支払いを確認しています…",
      dodoVerifyFail: "お支払いを確認できませんでした。しばらくしてから再読み込みしてください。",
      dodoNotPaid: "お支払いがまだ完了していません（状態 {status}）。",
      dodoNewTab: "新しいウィンドウでお支払いを完了してください。完了するとこの画面が自動的に開きます。",
      dodoSecure: "決済はDodo Paymentsで安全に処理され、カード情報がこのサイトに保存されることはありません。",
      payTitleD: "Dodo Paymentsで決済して深掘りレポートをすぐに開く",
      paySubD: "24時間利用券 · カード・Kakao Pay・Naver Pay・PAYCOで決済するとこのレポートがすぐに開きます",
      lockFootD: "Dodo Paymentsでカード・Kakao Pay・Naver Pay・PAYCOを使って1回決済すると、24時間このブラウザでタロットの深掘りレポートが開きます。注文IDは画面とこのブラウザに残り、決済確認に使えます。",
      openBarD: "深読みレポート解放 · Dodo Payments決済",
      lockFoot: "PayPalアカウントまたはカードで1回支払うと、24時間このブラウザでタロットの深掘りレポートが開きます。注文IDは画面とこのブラウザに残るので、決済確認に使えます。",
      lockFootP: "PayAppでカード・銀行振込などを使って1回決済すると、24時間このブラウザでタロットの深掘りレポートが開きます。注文IDは画面とこのブラウザに残るので、決済確認に使えます。",
      expired: "利用期間（24時間）が終わり、再びロックされました。もう一度支払うとすぐに開きます。",
      openBar: "深掘りレポート表示中 · PayPal決済",
      openBarP: "深掘りレポート表示中 · PayApp決済",
      orderIdLabel: "注文ID",
      untilLabel: "{d}まで",
      copy: "注文IDをコピー",
      copied: "注文IDをコピーしました",
      passBadge: "ceptall 24時間 深掘りレポート",
      passSub: "24時間 · このアプリ専用",
      passLine: "1回の決済で<b>タロットの深掘りレポート</b>が24時間開きます。",
      appMbti: "MBTI深掘り",
      appIdeal: "理想のタイプ深掘り",
      appTarot: "タロット深掘り",
      featsHead: "決済するとすぐに開く内容",
      priceSmall: "24時間利用券",
      valueNote: "コーヒー1杯より安い24時間",
      loadingP: "PayAppの決済画面を準備しています…",
      payTitleP: "PayAppで支払って深掘りレポートをすぐ開く",
      paySubP: "24時間利用券 · 決済が完了すると、このブラウザでこのレポートが開きます",
      payappSecure: "決済はPayAppで安全に処理され、カード情報はこのサイトに保存されません。",
      payappBtn: "PayAppで決済 · {amount}",
      payappPreparing: "PayAppの決済画面を開いています…",
      payappStartFail: "PayAppの決済を開始できませんでした。しばらくしてからもう一度お試しください。",
      payappConfirming: "PayAppの決済結果を確認しています… 決済ウィンドウでお支払いを完了してください。",
      payappPopupBlocked: "PayAppの決済ウィンドウを開けませんでした。ブラウザのポップアップブロックを解除してからもう一度お試しください。",
      payappCancel: "PayAppの決済ウィンドウを閉じました。お支払いが完了していない場合はもう一度お試しいただけます。",
      payappSlow: "決済の確認に時間がかかっています。お支払いを済ませた場合は、しばらくしてから再読み込みしてください。",
      payappVerifyFail: "決済を確認できませんでした。しばらくしてから再読み込みしてください。",
      payappVerified: "お支払いを確認しました · 深掘りレポートを開きました",
      payappPhoneLabel: "携帯電話番号",
      payappPhonePh: "010-1234-5678",
      payappPhoneHint: "PayAppの決済画面へ直接移動するために使います。SMSは送信しません。",
      payappPhoneReq: "携帯電話番号を入力してください（例：010-1234-5678）。",
      payappPhoneBad: "携帯電話番号をもう一度確認してください（例：010-1234-5678）。",
      payappReturnChecking: "PayAppの決済結果を確認しています… 少しお待ちください。",
      payappPendingSlow: "まだ決済が確認できません。お支払いを済ませた場合は、少ししてから「再確認」を押してください。",
      payappNotPaid: "決済が完了していません。お支払いを済ませた場合は「再確認」を押してください。",
      payappRecheck: "再確認",
      keepNote: "決済したブラウザで24時間有効です"
    },
    es: {
      payTitle: "Paga con PayPal y abre este informe profundo",
      paySub: "Pase de 24 horas · este informe se abre en este navegador en cuanto se completa el pago",
      loading: "Cargando el botón de pago de PayPal…",
      sdkFail: "No se pudo cargar el botón de pago de PayPal. Revisa tu conexión y vuelve a cargar la página.",
      noRender: "PayPal no se puede mostrar en este navegador. Abre esta página en otro navegador.",
      capturing: "Confirmando el pago…",
      opened: "Pago completado · tu informe profundo está abierto",
      notCompleted: "El pago aún no está completo (estado: {status}). ID de pedido {id}: puedes comprobarlo en tu actividad de PayPal.",
      captureFail: "El pago se realizó pero la confirmación falló. Revisa el ID de pedido en tu actividad de PayPal y vuelve a cargar la página.",
      cancel: "Pago cancelado. Puedes intentarlo de nuevo cuando quieras.",
      error: "Hubo un problema durante el pago. Inténtalo de nuevo en un momento.",
      secure: "PayPal procesa el pago de forma segura. Los datos de tu tarjeta no se guardan en este sitio.",
      dodoBtn: "Pagar con Dodo Payments",
      dodoPreparing: "Abriendo la página de pago…",
      dodoFail: "No se pudo abrir la página de pago. Inténtalo de nuevo en un momento.",
      dodoVerifying: "Confirmando tu pago…",
      dodoVerifyFail: "No se pudo confirmar el pago. Recarga en un momento.",
      dodoNotPaid: "El pago aún no se ha completado (estado {status}).",
      dodoNewTab: "Completa el pago en la nueva ventana. Esta pantalla se abrirá automáticamente al terminar.",
      dodoSecure: "Dodo Payments procesa el pago de forma segura. Los datos de tu tarjeta no se guardan en este sitio.",
      payTitleD: "Paga con Dodo Payments y abre este informe profundo al instante",
      paySubD: "Pase de 24 horas · paga con tarjeta, Kakao Pay, Naver Pay o PAYCO y este informe profundo se abre al momento",
      lockFootD: "Un solo pago con Dodo Payments (tarjeta, Kakao Pay, Naver Pay o PAYCO) abre el informe profundo de tarot en este navegador durante 24 horas. El ID de pedido queda en esta pantalla y en este navegador para consultas de pago.",
      openBarD: "Informe profundo abierto · Dodo Payments",
      lockFoot: "Con un solo pago por PayPal o tarjeta se abre en este navegador el informe profundo de tarot durante 24 horas. El ID de pedido queda en pantalla y en este navegador para que puedas comprobar el pago.",
      lockFootP: "Con un solo pago por PayApp (tarjeta, transferencia y otros métodos de PayApp) se abre en este navegador el informe profundo de tarot durante 24 horas. El ID de pedido queda en pantalla y en este navegador para que puedas comprobar el pago.",
      expired: "Tu pase de 24 horas ha terminado y el informe está bloqueado otra vez. Paga de nuevo para reabrirlo.",
      openBar: "Informe profundo abierto · pagado con PayPal",
      openBarP: "Informe profundo abierto · pagado con PayApp",
      orderIdLabel: "ID de pedido",
      untilLabel: "hasta {d}",
      copy: "Copiar ID de pedido",
      copied: "ID de pedido copiado",
      passBadge: "Informe profundo de 24 horas · ceptall",
      passSub: "24 horas · solo esta app",
      passLine: "Un solo pago abre el <b>informe profundo de tarot</b> durante 24 horas.",
      appMbti: "MBTI profundo",
      appIdeal: "Tipo ideal profundo",
      appTarot: "Tarot profundo",
      featsHead: "Se abre en cuanto pagas",
      priceSmall: "Pase de 24 horas",
      valueNote: "Menos que un café por un día",
      loadingP: "Preparando el pago con PayApp…",
      payTitleP: "Paga con PayApp y abre este informe profundo",
      paySubP: "Pase de 24 horas · este informe se abre en este navegador al completarse el pago",
      payappSecure: "PayApp procesa el pago de forma segura. Los datos de tu tarjeta no se guardan en este sitio.",
      payappBtn: "Pagar con PayApp · {amount}",
      payappPreparing: "Abriendo el pago de PayApp…",
      payappStartFail: "No se pudo iniciar el pago con PayApp. Inténtalo de nuevo en un momento.",
      payappConfirming: "Confirmando tu pago de PayApp… completa el pago en la ventana de PayApp.",
      payappPopupBlocked: "No se pudo abrir la ventana de pago de PayApp. Permite las ventanas emergentes en tu navegador e inténtalo de nuevo.",
      payappCancel: "Se cerró la ventana de pago de PayApp. Si no completaste el pago, puedes intentarlo de nuevo.",
      payappSlow: "La confirmación del pago está tardando. Si ya pagaste, recarga en un momento.",
      payappVerifyFail: "No se pudo confirmar el pago. Recarga en un momento.",
      payappVerified: "Pago confirmado · tu informe profundo está abierto",
      payappPhoneLabel: "Número de móvil",
      payappPhonePh: "010-1234-5678",
      payappPhoneHint: "Se usa para abrir directamente el pago de PayApp. No se envía ningún SMS.",
      payappPhoneReq: "Introduce tu número de móvil (ej.: 010-1234-5678).",
      payappPhoneBad: "Revisa tu número de móvil (ej.: 010-1234-5678).",
      payappReturnChecking: "Confirmando tu pago de PayApp… espera un momento.",
      payappPendingSlow: "Tu pago aún no está confirmado. Si ya pagaste, pulsa «Comprobar de nuevo» en un momento.",
      payappNotPaid: "El pago no se completó. Si ya pagaste, pulsa «Comprobar de nuevo».",
      payappRecheck: "Comprobar de nuevo",
      keepNote: "Válido durante 24 horas en el navegador donde realizaste el pago"
    },
    zh: {
      payTitle: "用 PayPal 付款，立即打开这份深度报告",
      paySub: "24 小时访问券 · 付款完成后，这份报告将在此浏览器中打开",
      loading: "正在加载 PayPal 付款按钮…",
      sdkFail: "无法加载 PayPal 付款按钮。请检查网络后刷新页面。",
      noRender: "此浏览器无法显示 PayPal 付款按钮。请换一个浏览器打开。",
      capturing: "正在确认付款…",
      opened: "付款完成 · 深度报告已打开",
      notCompleted: "付款尚未完成（状态：{status}）。订单号 {id} — 可在 PayPal 交易记录中查看。",
      captureFail: "款项已支付，但确认失败。请在 PayPal 交易记录中核对订单号后刷新页面。",
      cancel: "已取消付款。需要时随时可以再试。",
      error: "付款过程中出现问题。请稍后再试。",
      secure: "付款由 PayPal 安全处理，银行卡信息不会保存在本站。",
      dodoBtn: "使用 Dodo Payments 付款",
      dodoPreparing: "正在打开付款页面…",
      dodoFail: "无法打开付款页面，请稍后再试。",
      dodoVerifying: "正在确认付款…",
      dodoVerifyFail: "无法确认付款，请稍后刷新页面。",
      dodoNotPaid: "付款尚未完成（状态 {status}）。",
      dodoNewTab: "请在新窗口中完成付款，完成后此页面会自动解锁。",
      dodoSecure: "付款由 Dodo Payments 安全处理，银行卡信息不会保存在本站。",
      payTitleD: "使用 Dodo Payments 付款，立即解锁这份深度报告",
      paySubD: "24 小时访问券 · 使用银行卡、Kakao Pay、Naver Pay 或 PAYCO 付款后，这份报告立即解锁",
      lockFootD: "在 Dodo Payments 使用银行卡、Kakao Pay、Naver Pay 或 PAYCO 付款一次，即可在此浏览器中解锁 塔罗深度报告 24 小时。订单 ID 会保留在页面和此浏览器中，用于付款确认。",
      openBarD: "深度报告已解锁 · Dodo Payments 付款",
      lockFoot: "用 PayPal 账户或银行卡付款一次，24 小时内 塔罗深度报告 将在此浏览器中打开。订单号会显示在页面上并保存在此浏览器中，便于核对付款。",
      lockFootP: "用 PayApp（银行卡、银行转账等 PayApp 付款方式）付款一次，24 小时内 塔罗深度报告 将在此浏览器中打开。订单号会显示在页面上并保存在此浏览器中，便于核对付款。",
      expired: "24 小时访问期已结束，报告重新上锁。再次付款即可打开。",
      openBar: "深度报告已打开 · PayPal 付款",
      openBarP: "深度报告已打开 · PayApp 付款",
      orderIdLabel: "订单号",
      untilLabel: "至 {d}",
      copy: "复制订单号",
      copied: "订单号已复制",
      passBadge: "ceptall 24 小时深度报告",
      passSub: "24 小时 · 仅限本应用",
      passLine: "一次付款即可在 24 小时内打开<b>塔罗深度报告</b>。",
      appMbti: "MBTI 深读",
      appIdeal: "理想型图鉴深读",
      appTarot: "塔罗深读",
      featsHead: "付款后立即打开",
      priceSmall: "24 小时访问券",
      valueNote: "24 小时不到一杯咖啡的价格",
      loadingP: "正在准备 PayApp 付款…",
      payTitleP: "用 PayApp 付款，立即打开这份深度报告",
      paySubP: "24 小时访问券 · 付款完成后，这份报告将在此浏览器中打开",
      payappSecure: "付款由 PayApp 安全处理，银行卡信息不会保存在本站。",
      payappBtn: "使用 PayApp 付款 · {amount}",
      payappPreparing: "正在打开 PayApp 付款页面…",
      payappStartFail: "无法开始 PayApp 付款，请稍后再试。",
      payappConfirming: "正在确认 PayApp 付款结果… 请在付款窗口中完成付款。",
      payappPopupBlocked: "无法打开 PayApp 付款窗口。请在浏览器中允许弹出窗口后重试。",
      payappCancel: "已关闭 PayApp 付款窗口。如果尚未完成付款，可以再试一次。",
      payappSlow: "付款确认延迟。如已完成付款，请稍后刷新页面。",
      payappVerifyFail: "无法确认付款，请稍后刷新页面。",
      payappVerified: "付款已确认 · 深度报告已打开",
      payappPhoneLabel: "手机号码",
      payappPhonePh: "010-1234-5678",
      payappPhoneHint: "仅用于直接打开 PayApp 付款页面，不会发送短信。",
      payappPhoneReq: "请输入手机号码（例：010-1234-5678）。",
      payappPhoneBad: "请再次确认手机号码（例：010-1234-5678）。",
      payappReturnChecking: "正在确认 PayApp 付款结果… 请稍候。",
      payappPendingSlow: "付款尚未确认。如已完成付款，请稍后点击“再次确认”。",
      payappNotPaid: "付款未完成。如已完成付款，请点击“再次确认”。",
      payappRecheck: "再次确认",
      keepNote: "在付款的浏览器中保留 24 小时"
    }
  };

  function payLang() {
    const I = window.I18N;
    let l = "ko";
    try {
      l = (I && typeof I.lang === "function") ? I.lang() : (I && I.lang) || "ko";
    } catch (e) {}
    l = String(l || "ko").slice(0, 2).toLowerCase();
    return PAY_TX[l] ? l : "en";
  }
  function pt(key, vars) {
    const pack = PAY_TX[payLang()] || PAY_TX.en;
    const s = pack[key] != null ? pack[key] : (PAY_TX.ko[key] != null ? PAY_TX.ko[key] : key);
    return String(s).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? vars[k] : m;
    });
  }


  /* =========================================================
     Dodo Payments (Checkout Session · n8n 경유)
     · ?pay=dodo  → 이 브라우저는 Dodo 결제 (?pay=paypal 로 되돌림)
     · CONFIG.dodo.default = true → 모든 방문자 Dodo (라이브 전환 1줄)
     · API 키·상품 ID 는 n8n 에만 있고 프론트엔드에는 없다.
     ========================================================= */
  const DODO_FLAG_KEY = "ceptall_pay_provider_v1";
  const DODO_PENDING_KEY = "ceptall_dodo_pending_v1";
  let dodoBusy = false;

  function dodoActive() {
    const D = CONFIG.dodo || {};
    let p = "";
    try { p = String(new URLSearchParams(location.search).get(D.payParam || "pay") || "").toLowerCase(); } catch (e) {}
    if (p === "dodo" && D.enabled) { try { localStorage.setItem(DODO_FLAG_KEY, "dodo"); } catch (e) {} return true; }
    if (p === "paypal" || p === "payapp") { try { localStorage.removeItem(DODO_FLAG_KEY); } catch (e) {} return false; }
    if (D.enabled && D.default) return true;
    try { return !!(D.enabled && localStorage.getItem(DODO_FLAG_KEY) === "dodo"); } catch (e) { return false; }
  }

  /* =========================================================
     PayApp (국내 원화 결제 · WordPress lab-payapp REST 경유)
     · 한국어(ko) 방문자 → 페이앱(원화) · 해외(en·ja·es·zh) → PayPal (USD)
     · ?pay=payapp / ?pay=paypal 로 이 브라우저에서만 수동 전환(테스트)
     · ?pay=dodo 는 기존 Dodo Payments 테스트 분기
     · 금액·결제 확인·피드백 웹훅은 ceptall.co.kr 의 lab-payapp REST 가 담당하고
       PayApp 키는 WordPress 옵션에만 있다. 이 파일에는 공개 URL·금액만 둔다.
     ========================================================= */
  const PAYAPP_FLAG_KEY = "ceptall_payapp_" + (CONFIG.appId || "app");
  const PAYAPP_PENDING_KEY = "ceptall_payapp_pending_" + (CONFIG.appId || "app");
  const PAYAPP_PHONE_KEY = "ceptall_payapp_phone_v1";
  let payappBusy = false;
  let payappBtnEl = null;
  let payappScope = "";
  let payappReturnWatch = false;
  const payappCompleted = {};

  function payappConf() { return CONFIG.payapp || {}; }
  function krwText(n) { return Number(n || 0).toLocaleString("ko-KR") + "원"; }

  function payappActive() {
    const P = payappConf();
    if (!P.enabled) return false;
    const payParam = P.payParam || "pay";
    try {
      const v = String(new URLSearchParams(location.search).get(payParam) || "").toLowerCase();
      if (v === "payapp") {
        try { sessionStorage.setItem(PAYAPP_FLAG_KEY, "payapp"); localStorage.removeItem(DODO_FLAG_KEY); } catch (e) {}
        return true;
      }
      if (v === "paypal" || v === "dodo") {
        try { sessionStorage.removeItem(PAYAPP_FLAG_KEY); } catch (e) {}
        return false;
      }
      if (sessionStorage.getItem(PAYAPP_FLAG_KEY) === "payapp") return true;
    } catch (e) {}
    return !!(P.default && payLang() === "ko");
  }
  /* 지금 이 방문자가 쓸 결제 수단: dodo(테스트 플래그) > payapp(한국어 방문자) > paypal(그 외) */
  function payProvider() {
    if (dodoActive()) return "dodo";
    if (payappActive()) return "payapp";
    return "paypal";
  }
  function priceLabel() {
    if (payProvider() === "payapp") {
      const P = payappConf();
      return P.krwText || krwText(P.krw);
    }
    return CONFIG.priceText;
  }

  /* PayApp 결제창 바로 열기(redirectpay=1)는 recvphone이 있어야 동작한다(PayApp 문서).
     문자는 보내지 않으므로(smsuse=n) 구매자 휴대폰 번호를 한 번 받아 기억해 둔다. */
  function payappPhoneDigits(raw) {
    let d = String(raw || "").replace(/[^0-9]/g, "");
    if (d.indexOf("82") === 0 && d.length >= 12 && d.length <= 13) d = "0" + d.slice(2);
    return d;
  }
  function payappPhoneValid(d) { return /^01[016789][0-9]{7,8}$/.test(String(d || "")); }
  function payappPhoneSaved() {
    try { return payappPhoneDigits(localStorage.getItem(PAYAPP_PHONE_KEY) || ""); } catch (e) { return ""; }
  }
  function payappPhoneSave(d) { try { localStorage.setItem(PAYAPP_PHONE_KEY, d); } catch (e) {} }

  function loadPayAppJs() {
    return new Promise(function (resolve, reject) {
      if (window.PayApp) return resolve();
      const s = document.createElement("script");
      s.src = payappConf().jsUrl || "https://lite.payapp.kr/public/api/v2/payapp-lite.js";
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error("payapp js")); };
      document.head.appendChild(s);
    });
  }

  function readPayappPending() {
    try {
      const p = JSON.parse(sessionStorage.getItem(PAYAPP_PENDING_KEY) || "null");
      return p && p.orderId ? p : null;
    } catch (e) { return null; }
  }
  function clearPayappPending() { try { sessionStorage.removeItem(PAYAPP_PENDING_KEY); } catch (e) {} }
  function cleanPayAppQuery() {
    try {
      const u = new URL(location.href);
      ["payapp_order", "payapp_token"].forEach(function (k) { u.searchParams.delete(k); });
      const qs = u.searchParams.toString();
      history.replaceState(null, "", u.pathname + (qs ? "?" + qs : "") + (u.hash || ""));
    } catch (e) {}
  }
  function payappButtonState(busy) {
    if (!payappBtnEl) return;
    payappBtnEl.disabled = !!busy;
    payappBtnEl.classList.toggle("is-busy", !!busy);
  }

  /* PayApp 결제 확인 폴링 — 결제는 PayAppWindow 팝업에서 진행되고,
     WordPress 피드백 웹훅이 주문을 paid 로 바꾸면 이 창에서 바로 잠금을 푼다. */
  function watchPayAppOrder(orderId, token, opts) {
    opts = opts || {};
    let tries = 0;
    const max = opts.max || 100;
    let closedSeen = 0;
    const returnMode = !!opts.returnMode; // 결제창에서 돌아온 직후의 확인 — '확인 중' 안내 + 시간이 지나면 '다시 확인' 버튼
    if (returnMode) {
      payappReturnWatch = true;
      if (payappScope) payNote(payappScope, "", pt("payappReturnChecking"));
    }
    function stop() {
      payappBusy = false;
      payappReturnWatch = false;
      payappButtonState(false);
      if (opts.onStop) { try { opts.onStop(); } catch (e) {} }
    }
    function recheck() {
      watchPayAppOrder(orderId, token, { max: 20, returnMode: true, fromQuery: true });
    }
    function failNote() {
      if (!opts.fromQuery) clearPayappPending();
      if (opts.quiet) return;
      const sc = opts.scope || payappScope;
      if (sc) payNote(sc, "err", pt("payappPendingSlow"), { label: pt("payappRecheck"), fn: recheck });
    }
    function check() {
      tries++;
      fetch(payappConf().verifyUrl + "?orderId=" + encodeURIComponent(orderId) + "&token=" + encodeURIComponent(token))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.paid) {
            completePayAppOrder(d, orderId);
            if (opts.win) {
              try {
                if (!opts.win.closed) {
                  /* 결제창이 이미 이 앱(복귀 페이지)으로 돌아왔으면 창을 닫지 않는다 — 사용자가 결과를 보고 있는 창 */
                  let own = false;
                  try { own = !!(opts.win.location && opts.win.location.origin === location.origin); } catch (e) { own = false; }
                  if (!own) opts.win.close();
                }
              } catch (e) {}
            }
            stop();
            return;
          }
          const st = String((d && d.status) || "").toLowerCase();
          if (/(cancel|fail|expire|refund)/.test(st)) {
            clearPayappPending(); stop();
            const sc = opts.scope || payappScope;
            if (returnMode) {
              if (sc && !opts.quiet) payNote(sc, "err", pt("payappNotPaid"), { label: pt("payappRecheck"), fn: recheck });
            } else if (sc && !opts.quiet) payNote(sc, "", pt("payappCancel"));
            return;
          }
          if (opts.win) {
            let closed = false;
            try { closed = !!opts.win.closed; } catch (e) {}
            if (closed) {
              closedSeen++;
              if (closedSeen >= 2) {
                stop();
                const sc = opts.scope || payappScope;
                if (!returnMode && sc && !opts.quiet) payNote(sc, "", pt("payappCancel"));
                return;
              }
            } else closedSeen = 0;
          }
          if (tries < max) { setTimeout(check, 3000); return; }
          stop();
          if (returnMode) { failNote(); return; }
          if (opts.quiet) { clearPayappPending(); const sc = opts.scope || payappScope; if (sc) payNote(sc, "", ""); }
          else { const sc = opts.scope || payappScope; if (sc) payNote(sc, "err", pt("payappSlow")); }
        })
        .catch(function () {
          if (tries < max) { setTimeout(check, 3000); return; }
          stop();
          if (returnMode) { failNote(); return; }
          if (opts.quiet) { const sc = opts.scope || payappScope; if (sc) payNote(sc, "", ""); }
          else { const sc = opts.scope || payappScope; if (sc) payNote(sc, "err", pt("payappVerifyFail")); }
        });
    }
    check();
  }

  function completePayAppOrder(d, payappOrderId) {
    const key = String(payappOrderId || (d && d.mulNo) || "");
    if (key && payappCompleted[key]) return null;
    if (key) payappCompleted[key] = 1;
    clearPayappPending();
    cleanPayAppQuery();
    const at = new Date();
    const rec = {
      provider: "payapp",
      orderId: String(CONFIG.appId || "LAB").toUpperCase() + "-" + at.getTime().toString(36).toUpperCase(),
      captureId: (d && d.mulNo) || payappOrderId || "",
      status: "COMPLETED",
      amount: Number((d && d.amountKrw) || payappConf().krw || 0),
      amountKrw: Number((d && d.amountKrw) || payappConf().krw || 0),
      amountUsd: String(CONFIG.amount),
      currency: "KRW",
      product: CONFIG.productName,
      at: at.toISOString(),
      expiresAt: new Date(at.getTime() + Number(CONFIG.accessDays) * 86400000).toISOString()
    };
    savePurchase(rec);
    caTrack("app_pay_click", "completed");
    rerender();
    toast(pt("payappVerified"));
    return rec;
  }

  function mountPayApp(scope) {
    payappScope = scope;
    const host = document.getElementById("pp-host-" + scope);
    if (!host) return;
    if (ppInst[scope]) { try { ppInst[scope].close(); } catch (e) {} delete ppInst[scope]; }
    host.innerHTML = "";
    const phoneWrap = document.createElement("label");
    phoneWrap.className = "payapp-phone";
    phoneWrap.setAttribute("for", "payapp-phone");
    phoneWrap.innerHTML =
      '<span class="payapp-phone-label">' + esc(pt("payappPhoneLabel")) + "</span>" +
      '<input class="payapp-phone-input" type="tel" id="payapp-phone" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="' + esc(pt("payappPhonePh")) + '" />' +
      '<span class="payapp-phone-hint">' + esc(pt("payappPhoneHint")) + "</span>";
    host.appendChild(phoneWrap);
    const phoneInput = phoneWrap.querySelector("input");
    const savedPhone = payappPhoneSaved();
    if (savedPhone) phoneInput.value = savedPhone;
    phoneInput.addEventListener("input", function () { payNote(scope, "", ""); });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dodo-pay";
    btn.innerHTML = '<span aria-hidden="true">💳</span><span>' + esc(pt("payappBtn", { amount: priceLabel() })) + "</span>";
    payappBtnEl = btn;
    btn.addEventListener("click", function () {
      if (payappBusy) return;
      const phone = payappPhoneDigits(phoneInput.value);
      if (!payappPhoneValid(phone)) {
        payNote(scope, "err", pt(phone ? "payappPhoneBad" : "payappPhoneReq"));
        try { phoneInput.focus(); } catch (e) {}
        return;
      }
      payappPhoneSave(phone);
      payappBusy = true;
      payappButtonState(true);
      payNote(scope, "", pt("payappPreparing"));
      caTrack("app_pay_click", "click");
      /* 복귀 URL 은 이 앱 화면 주소(location.href) — ?type= 등 결과 파라미터를 그대로 유지한다.
         (부모 셸 주소는 결과 파라미터가 없어 돌아왔을 때 결과 화면을 복원할 수 없다) */
      const retUrl = location.href;
      fetch(payappConf().createUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ app: payappConf().appId || CONFIG.appId, returnUrl: retUrl })
      }).then(function (r) {
        return r.text().then(function (txt) {
          let j = {}; try { j = txt ? JSON.parse(txt) : {}; } catch (e) { j = {}; }
          return { ok: r.ok, d: j };
        });
      }).then(function (res) {
        const d = res.d || {};
        if (!res.ok || !d.orderId) throw new Error(d.message || "payapp create failed");
        try { sessionStorage.setItem(PAYAPP_PENDING_KEY, JSON.stringify({ orderId: d.orderId, token: d.token, at: Date.now() })); } catch (e) {}
        return loadPayAppJs().then(function () {
          PayApp.setParam("userid", d.userid);
          PayApp.setParam("shopname", d.shopname || "ceptall");
          PayApp.setParam("goodname", d.goodname || CONFIG.productName);
          PayApp.setParam("price", String(d.amountKrw));
          PayApp.setParam("feedbackurl", d.feedbackurl);
          PayApp.setParam("returnurl", d.returnurl);
          PayApp.setParam("var1", d.orderId);
          PayApp.setParam("var2", d.token);
          /* redirectpay=1 + recvphone + shopname/goodname/price 가 있으면 lite.payapp.kr/pay 가
             결제요청 메시지 화면 대신 결제창으로 바로 보낸다. openpaytype 은 비워 둔다. */
          PayApp.setParam("recvphone", phone);
          PayApp.setParam("redirectpay", "1");
          PayApp.setParam("smsuse", "n");
          PayApp.setParam("checkretry", "y");
          PayApp.setParam("skip_cstpage", "y");
          let win = null;
          const origOpen = window.open;
          try {
            window.open = function () {
              const w = origOpen.apply(window, arguments);
              if (!win && w) win = w;
              return w;
            };
            PayApp.payrequest();
          } finally {
            try { window.open = origOpen; } catch (e) {}
          }
          if (!win) {
            clearPayappPending();
            payappBusy = false; payappButtonState(false);
            payNote(scope, "err", pt("payappPopupBlocked"));
            return;
          }
          payNote(scope, "", pt("payappConfirming"));
          watchPayAppOrder(d.orderId, d.token, { win: win, max: 100, scope: scope });
        });
      }).catch(function () {
        payappBusy = false; payappButtonState(false);
        clearPayappPending();
        payNote(scope, "err", pt("payappStartFail"));
      });
    });
    host.appendChild(btn);
    if (payappReturnWatch) payNote(scope, "", pt("payappReturnChecking"));
    else payNote(scope, "", "");
    sync();
  }

  /* PayApp 결제창에서 돌아왔을 때 — 쿼리 파라미터가 함께 전달된 경우 (또는 이 탭에 남은 주문으로 재확인) */
  function handlePayAppReturn() {
    if (!payappConf().enabled) return;
    let q;
    try { q = new URLSearchParams(location.search); } catch (e) { return; }
    const order = q.get("payapp_order") || "";
    const token = q.get("payapp_token") || "";
    const pending = readPayappPending();
    if (order && token) {
      watchPayAppOrder(order, token, { max: 20, returnMode: true, fromQuery: true });
      return;
    }
    if (pending && pending.orderId && pending.token && Date.now() - Number(pending.at || 0) < 2 * 3600 * 1000) {
      watchPayAppOrder(pending.orderId, pending.token, { max: 20, returnMode: true });
      return;
    }
    if (pending) clearPayappPending();
  }

  function mountPay(scope) {
    const prov = payProvider();
    if (prov === "dodo") mountDodo(scope);
    else if (prov === "payapp") mountPayApp(scope);
    else mountPayPal(scope);
  }

  function dodoReturnUrl() {
    let u = location.origin + location.pathname + "?pay=dodo";
    /* 타로·사주는 결과가 메모리 상태라 복귀 URL에 유형 파라미터가 없다 */
    const lg = payLang();
    if (lg && lg !== "ko") u += "&lang=" + encodeURIComponent(lg);
    return u;
  }

  function saveDodoPending() {
    try {
      sessionStorage.setItem(DODO_PENDING_KEY, JSON.stringify({ app: CONFIG.dodo.appCode || "",  at: Date.now() }));
    } catch (e) {}
  }

  function cleanDodoQuery() {
    try {
      const u = new URL(location.href);
      ["payment_id", "subscription_id", "status", "license_key", "email"].forEach(function (k) { u.searchParams.delete(k); });
      const qs = u.searchParams.toString();
      history.replaceState(null, "", u.pathname + (qs ? "?" + qs : "") + (u.hash || ""));
    } catch (e) {}
  }

  function dodoVerify(pid) {
    const base = (CONFIG.dodo.verifyUrl || "").trim();
    if (!base) return Promise.resolve({});
    const url = base + (base.indexOf("?") >= 0 ? "&" : "?") +
      "payment_id=" + encodeURIComponent(pid) + "&app=" + encodeURIComponent(CONFIG.dodo.appCode || "");
    return fetch(url, { method: "GET" }).then(function (r) { return r.json(); }).catch(function () { return {}; });
  }

  function restoreAfterDodo() {
    try { sessionStorage.removeItem(DODO_PENDING_KEY); } catch (e) {}
  }

  function handleDodoReturn() {
    let q;
    try { q = new URLSearchParams(location.search); } catch (e) { return; }
    const pid = q.get("payment_id") || "";
    if (!pid) return;
    const st = String(q.get("status") || "").toLowerCase();
    cleanDodoQuery();
    if (st && st !== "succeeded" && st !== "active") {
      toast(pt("dodoNotPaid", { status: st || "-" }));
      return;
    }
    toast(pt("dodoVerifying"));
    dodoVerify(pid).then(function (d) {
      if (!d || d.paid !== true) {
        toast(pt("dodoVerifyFail"));
        return;
      }
      const at = d.created_at ? new Date(d.created_at) : new Date();
      const base = isNaN(at.getTime()) ? new Date() : at;
      const rec = {
        provider: "dodo",
        orderId: pid,
        status: "COMPLETED",
        amount: String(CONFIG.amount),
        currency: CONFIG.currency || "USD",
        product: CONFIG.productName,
        method: d.method || "",
        at: base.toISOString(),
        expiresAt: new Date(base.getTime() + Number(CONFIG.accessDays) * 86400000).toISOString()
      };
      savePurchase(rec);
      caTrack("app_pay_click", "completed");
      restoreAfterDodo();
      rerender();
      toast(pt("opened"));
    });
  }

  function mountDodo(scope) {
    const host = document.getElementById("pp-host-" + scope);
    if (!host) return;
    if (ppInst[scope]) { try { ppInst[scope].close(); } catch (e) {} delete ppInst[scope]; }
    if (!CONFIG.dodo || !CONFIG.dodo.checkoutUrl) { payNote(scope, "err", pt("dodoFail")); return; }
    host.innerHTML = "";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dodo-pay";
    btn.innerHTML = '<span aria-hidden="true">💳</span><span>' + esc(pt("dodoBtn")) + "</span>";
    btn.addEventListener("click", function () {
      if (dodoBusy) return;
      dodoBusy = true;
      btn.disabled = true;
      btn.classList.add("is-busy");
      payNote(scope, "", pt("dodoPreparing"));
      caTrack("app_pay_click", "click");
      saveDodoPending();
      const ko = /^ko/i.test(String(navigator.language || ""));
      const body = { product: "allpass", app: CONFIG.dodo.appCode || "", returnUrl: dodoReturnUrl(), country: ko ? "KR" : "" };
      fetch(CONFIG.dodo.checkoutUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      }).then(function (r) {
        return r.json().then(function (j) { return { ok: r.ok, d: j || {} }; });
      }).then(function (res) {
        dodoBusy = false; btn.disabled = false; btn.classList.remove("is-busy");
        const url = res.d && (res.d.checkout_url || res.d.checkoutUrl || "");
        if (!res.ok || !url) { payNote(scope, "err", pt("dodoFail")); return; }
        let w = null;
        try { w = window.open(url, "_blank"); } catch (e) { w = null; }
        if (w) { payNote(scope, "", pt("dodoNewTab")); return; }
        payNote(scope, "", pt("dodoPreparing"));
        try { (window.top || window).location.href = url; } catch (e) { location.href = url; }
      }).catch(function () {
        dodoBusy = false; btn.disabled = false; btn.classList.remove("is-busy");
        payNote(scope, "err", pt("dodoFail"));
      });
    });
    host.appendChild(btn);
    payNote(scope, "", "");
    sync();
  }

  function bindStorageSync() {
    if (bindStorageSync._bound) return;
    bindStorageSync._bound = true;
    window.addEventListener("storage", function (e) {
      if (!e || (e.key !== CONFIG.storageKey && legacyKeys().indexOf(e.key) < 0)) return;
      const had = isUnlocked();
      state.purch = loadPurchase();
      if (state.purch) {
        const exp = recordExpiry(state.purch);
        if (exp !== null && exp <= Date.now()) { state.purch = null; state.expired = true; }
      }
      if (!had && isUnlocked()) {
        if (state.tarot) rerender();
        toast(pt("opened"));
      } else {
        if (state.tarot) rerender();
      }
    });
  }

  /* ---------- SDK 로드 ---------- */
  let ppSdk = null;
  function paySdkUrl() {
    if (CONFIG.sdkUrl) return CONFIG.sdkUrl;
    return "https://www.paypal.com/sdk/js?client-id=" + encodeURIComponent(CONFIG.clientId) +
      "&currency=" + encodeURIComponent(CONFIG.currency || "USD") +
      "&intent=" + encodeURIComponent(CONFIG.intent || "capture");
  }
  function loadPayPal() {
    if (window.paypal && window.paypal.Buttons) return Promise.resolve(window.paypal);
    if (ppSdk) return ppSdk;
    ppSdk = new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = paySdkUrl();
      s.async = true;
      s.onload = function () {
        if (window.paypal && window.paypal.Buttons) resolve(window.paypal);
        else reject(new Error("paypal-unavailable"));
      };
      s.onerror = function () { reject(new Error("paypal-sdk-error")); };
      (document.head || document.documentElement).appendChild(s);
    });
    ppSdk.catch(function () { ppSdk = null; });
    return ppSdk;
  }

  /* ---------- 안내 문구 ---------- */
  function payNote(scope, tone, msg, action) {
    const box = document.getElementById("pp-note-" + scope);
    if (!box) return;
    if (!msg) {
      box.className = "pp-note";
      box.innerHTML = "";
      return;
    }
    box.className = "pp-note is-on" + (tone === "err" ? " is-err" : tone === "ok" ? " is-ok" : "");
    box.innerHTML = '<span aria-hidden="true">' + (tone === "err" ? "⚠️" : tone === "ok" ? "✅" : "ℹ️") + "</span><span>" + esc(msg) + "</span>" +
      (action && action.label ? '<button type="button" class="pp-act">' + esc(action.label) + "</button>" : "");
    if (action && typeof action.fn === "function") {
      const b = box.querySelector(".pp-act");
      if (b) b.addEventListener("click", function (e) { e.preventDefault(); action.fn(); });
    }
    sync();
  }

  function captureIdOf(details) {
    try {
      const pu = details.purchase_units && details.purchase_units[0];
      const cap = pu && pu.payments && pu.payments.captures && pu.payments.captures[0];
      return (cap && cap.id) || "";
    } catch (e) {
      return "";
    }
  }

  /* ---------- 버튼 렌더 + 결제 처리 ---------- */
  const ppInst = {};
  function mountPayPal(scope) {
    const host = document.getElementById("pp-host-" + scope);
    if (!host) return;
    // 언어 전환 등으로 잠금 카드를 다시 그릴 때 이전 PayPal 인스턴스를 먼저 정리한다
    if (ppInst[scope]) {
      try { ppInst[scope].close(); } catch (e) {}
      delete ppInst[scope];
    }
    host.innerHTML = '<div class="pp-loading">' + esc(pt("loading")) + "</div>";

    loadPayPal().then(function (paypal) {
      const live = document.getElementById("pp-host-" + scope);
      if (!live) return; // 화면이 다시 그려졌으면 그쪽에서 새로 붙인다
      live.innerHTML = "";

      let btn;
      try {
        btn = paypal.Buttons({
          style: { layout: "vertical", shape: "pill", color: "gold", label: "paypal", height: 48, tagline: false },
          createOrder: function (data, actions) {
            payNote(scope, "", "");
            caTrack("app_pay_click", "click");
            return actions.order.create({
              intent: "CAPTURE",
              application_context: {
                brand_name: "ceptall",
                shipping_preference: "NO_SHIPPING",
                user_action: "PAY_NOW"
              },
              purchase_units: [{
                description: CONFIG.itemDesc,
                amount: { currency_code: CONFIG.currency, value: CONFIG.amount }
              }]
            });
          },
          onApprove: function (data, actions) {
            payNote(scope, "", pt("capturing"));
            return actions.order.capture().then(function (details) {
              const st = (details && details.status) || "";
              if (st !== "COMPLETED") {
                payNote(scope, "err", pt("notCompleted", {
                  status: st || "-",
                  id: (details && details.id) || data.orderID || "-"
                }));
                return;
              }
              const at = new Date();
              const rec = {
                provider: "paypal",
                orderId: details.id || data.orderID || "",
                captureId: captureIdOf(details),
                payerId: (details.payer && details.payer.payer_id) || "",
                status: "COMPLETED",
                amount: CONFIG.amount,
                currency: CONFIG.currency,
                product: CONFIG.productName,
                at: at.toISOString(),
                expiresAt: new Date(at.getTime() + Number(CONFIG.accessDays) * 86400000).toISOString()
              };
              savePurchase(rec);
              caTrack("app_pay_click", "completed");
              rerender();
              toast(pt("opened"));
            }).catch(function () {
              payNote(scope, "err", pt("captureFail"));
            });
          },
          onCancel: function () {
            payNote(scope, "", pt("cancel"));
          },
          onError: function () {
            payNote(scope, "err", pt("error"));
          }
        });
      } catch (e) {
        payNote(scope, "err", pt("noRender"));
        return;
      }

      if (btn && typeof btn.isEligible === "function") {
        let ok = true;
        try { ok = btn.isEligible(); } catch (e) { ok = false; }
        if (!ok) {
          payNote(scope, "err", pt("noRender"));
          return;
        }
      }
      ppInst[scope] = btn;
      const p = btn.render(live);
      if (p && typeof p.then === "function") {
        p.then(function () {
          payNote(scope, "", "");
        }, function () {
          // 버튼이 실제로 그려졌으면 안내문을 띄우지 않는다
          if (!live.querySelector("iframe")) payNote(scope, "err", pt("sdkFail"));
        });
      }
    }).catch(function () {
      const live = document.getElementById("pp-host-" + scope);
      if (live) live.innerHTML = '<div class="pp-note is-on is-err"><span aria-hidden="true">⚠️</span><span>' + esc(pt("sdkFail")) + "</span></div>";
    });
  }

  function copyOrderId() {
    const id = (state.purch && state.purch.orderId) || "";
    if (!id) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(id).then(function () { toast(pt("copied")); }, function () { toast(id); });
        return;
      }
    } catch (e) {}
    toast(id);
  }

  /* =========================================================
     부트
     ========================================================= */
  function previewFromUrl() {
    return false;
  }

  function init() {
    handleDodoReturn();
    handlePayAppReturn();
    bindStorageSync();
    state.preview = state.preview || previewFromUrl();
    state.purch = loadPurchase();
    // 운영자 검수용: ?lockdemo=1 이면 저장된 이용권을 무시하고 '잠금 화면'을 그대로 확인한다.
    // (저장된 기록은 지우지 않는다 — 잠그기만 하는 파라미터)
    try {
      if (new URLSearchParams(location.search).get("lockdemo") === "1") state.purch = null;
    } catch (e) {}

    // 기간제 검증 — 저장된 만료 시각이 지났으면 잠금 화면으로 되돌린다
    if (state.purch) {
      const exp = recordExpiry(state.purch);
      if (exp !== null && exp <= Date.now()) expirePurchase();
    }
    /* 지금 저장소에 남아 있는 이용권 기록을 부모 미러에도 밀어 둔다 (이 업데이트 전 결제분 포함) */
    bridgeMirrorPresent();

    // 결과 화면이 이미 그려진 뒤에 저장된 이용권을 읽은 경우 — 잠금→열림(또는 만료 안내)으로 다시 그린다
    if ((isUnlocked() || state.expired) && state.tarot) rerender();

    // ?preview=pro 안내
    if (state.preview) {
      document.documentElement.setAttribute("data-pro-preview", "1");
    }
  }

  /* 공개 API */
  window.Pro = {
    attachTarot: attachTarot,
    isUnlocked: isUnlocked,
    config: CONFIG,
    refresh: function () { rerender(); },
    lock: function () { state.preview = false; rerender(); }
  };

  // 스크립트 실행 시점에 미리보기 상태를 잡아둔다 (app.js 가 먼저 그리는 경우 대비)
  state.preview = previewFromUrl();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  /* 부모 도메인 미러 요청 — 부팅 직후와, 부모 리스너가 늦게 붙었을 때를 위해 몇 번 더 보낸다 */
  bridgeRequest();
  window.addEventListener("load", function () { bridgeRequest(); setTimeout(bridgeRequest, 700); });
  setTimeout(bridgeRequest, 400);
})(window, document);
