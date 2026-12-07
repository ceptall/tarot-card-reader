/* =========================================================
   타로 & 사주 — 유료 심화 리포트 (PRO · 다국어)
   · 사주 심화: 10년 대운 · 세운(2년) · 분야별 상세 · 용신 개운법
   · 타로 심화: 추가 2장(장애물·조언) · 5장 종합 · 행동 조언
   · Polar Checkout Link 결제 + License Key API 검증 (1건 결제로 둘 다 열림)
   · 모든 문구는 assets/lang/*.js 팩에서 온다 (계산은 키로만)
   ========================================================= */
(function (window, document) {
  "use strict";

  const I = window.I18N;
  function P() { return I.pack(); }
  function T(k, v) { return I.t(k, v); }
  function F(s, v) { return I.fmt(s, v); }
  function PR() { return P().pro || {}; }
  function SA() { return P().saju || {}; }

  function eln(k) { const e = (SA().el || {})[k]; return e ? e.n : k; }
  function elfull(k) { const e = (SA().el || {})[k]; return e ? e.full : k; }
  function posName(p) { return (SA().pos || {})[p] || p; }
  function tgName(t) { return (PR().tgNames || {})[t] || t; }
  function grpName(g) { return (PR().groups || {})[g] || g; }
  function remedyOf(k) { return (PR().remedy || {})[k] || {}; }
  function organOf(k) { return (PR().organ || {})[k] || ""; }
  function excessOf(k) { return (PR().excess || {})[k] || ""; }
  function sibgOf(g) { return (PR().sibg || {})[g] || (PR().sibg || {}).비겁 || { theme: "", open: "", care: "" }; }

  const CONFIG = Object.assign(
    {
      checkoutUrl: "",
      organizationId: "",
      benefitId: "",
      portalUrl: "",
      priceText: "$2.99",
      // 기간제 이용권 — 결제일(또는 Polar expires_at)부터 accessDays일
      accessDays: 30,
      priceNote: "",
      productName: "",
      storageKey: "ceptall_pro_purchase_v1",
      previewParam: "preview",
      previewValue: "pro",
      apiBase: "https://api.polar.sh"
    },
    window.POLAR_CONFIG || {}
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
    saju: null,
    tarot: null,
    sheetKind: "saju",
    sheetNotice: null,
    sheetOpen: false,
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
      product: PR().productName || CONFIG.productName || "PRO",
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
    const V = PR().verify || {};
    const typed = String(rawKey || "").trim();
    if (!typed) return { ok: false, msg: V.empty };
    if (!polarReady()) return { ok: false, msg: V.notReady };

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
        if (!recordValid(rec)) return { ok: false, msg: V.expired };
        return { ok: true, rec: rec, data: r.data, msg: V.ok };
      }
      if (r.status === 404) { notFound = true; continue; }
      if (r.status === 400) return { ok: false, msg: V.limit };
      if (r.status === 422) {
        // 대개 organization_id(UUID) 설정 오류다.
        const bad = JSON.stringify((r.data && r.data.detail) || "");
        if (bad.indexOf("organization_id") >= 0) return { ok: false, msg: V.orgBad };
        return { ok: false, msg: V.format };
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
          if (!recordValid(rec)) return { ok: false, msg: V.expired };
          return { ok: true, rec: rec, data: a.data, msg: V.ok };
        }
        if (a.status >= 500) { serverError = true; break; }
        // 403(활성화 미지원·한도 초과) · 404(없는 코드) → 다음 후보로 넘어간다
      }
    }

    if (netError) return { ok: false, msg: V.net };
    if (serverError) return { ok: false, msg: V.server };
    return { ok: false, msg: V.notFound };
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
        if (CHONG[zhis[i].zhi] === zhis[j].zhi) A.chong.push({ a: zhis[i].pos, b: zhis[j].pos });
        if (HAP[zhis[i].zhi] === zhis[j].zhi) A.hap.push({ a: zhis[i].pos, b: zhis[j].pos });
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
          if (CHONG[c.zhi] === gz.charAt(1)) item.chong.push({ pos: c.pos, zhi: c.zhi });
        });
        item.score = clamp(luckScore(ganEl, zhiEl, A) - item.chong.length * 5, 28, 96);
        item.lv = lvOf(item.score);
        A.yun.list.push(item);
      }
    } catch (e) {
      A.yun.note = (PR().dayun || {}).noTimeNote || "";
    }
    if (!A.yun.usable) A.yun.note = (PR().dayun || {}).unusableNote || "";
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
        if (CHONG[c.zhi] === gz.charAt(1)) yr.chong.push({ pos: c.pos, zhi: c.zhi });
        if (HAP[c.zhi] === gz.charAt(1)) yr.hap.push({ pos: c.pos, zhi: c.zhi });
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
    const lv = PR().lv || {};
    if (score >= 78) return { k: "good", label: lv.good || "" };
    if (score >= 62) return { k: "mid", label: lv.mid || "" };
    if (score >= 48) return { k: "care", label: lv.warn || "" };
    return { k: "care", label: lv.low || "" };
  }
  function stageOf(age) {
    const arr = PR().stage || [];
    const i = age < 10 ? 0 : age < 20 ? 1 : age < 30 ? 2 : age < 40 ? 3 : age < 50 ? 4 : age < 60 ? 5 : age < 70 ? 6 : 7;
    return arr[i] || "";
  }

  function yongsinLine(A, els) {
    const L = PR().yong || {};
    const hit = els.filter(Boolean);
    if (hit.indexOf(A.yongEl) >= 0) return F(L.hit, { el: elfull(A.yongEl) });
    if (hit.indexOf(A.huiEl) >= 0) return F(L.hui, { el: elfull(A.huiEl) });
    if (hit.indexOf(A.giEl) >= 0) return F(L.gi, { el: elfull(A.giEl) });
    const rem = remedyOf(A.yongEl);
    return F(L.none, { el: elfull(A.yongEl), color: rem.color || "", dir: rem.dir || "" });
  }

  function chongTag(c) {
    return F((PR().tags || {}).chong, { a: posName(c.a), b: posName(c.b) });
  }
  function hapTag(c) {
    return F((PR().tags || {}).hap, { a: posName(c.a), b: posName(c.b) });
  }
  function zhiHit(c) {
    return F(PR().posZhi, { pos: posName(c.pos), zhi: c.zhi });
  }

  function dayunParagraph(A, d) {
    const L = PR().dayun || {};
    const grp = TG_GROUP[d.tg] || "비겁";
    const zgrp = TG_GROUP[d.ztg] || grp;
    const sb = sibgOf(grp);
    const zsb = sibgOf(zgrp);
    const oc = PR().outcome || {};
    const p1 = F(L.p1, {
      y1: d.startYear, y2: d.endYear, a1: d.startAge, a2: d.endAge,
      theme: sb.theme, stage: stageOf(d.startAge), open: sb.open
    });
    const p2 = F(L.p2, {
      tg: tgName(d.tg), grp: grpName(grp),
      ztg: tgName(d.ztg), zgrp: grpName(zgrp),
      zcare: zgrp !== grp ? " " + zsb.care : "",
      care: sb.care,
      chong: d.chong && d.chong.length ? F(L.chong, { list: d.chong.map(zhiHit).join(PR().chongListSep || ", ") }) : ""
    });
    const p3 = yongsinLine(A, [d.ganEl, d.zhiEl]) +
      (d.score >= 78 ? oc.dayunGood : d.score >= 62 ? oc.dayunMid : oc.dayunLow);
    return { p1, p2, p3 };
  }

  function yearReading(A, yr) {
    const L = PR().year || {};
    const grp = TG_GROUP[yr.tg] || "비겁";
    const zgrp = TG_GROUP[yr.ztg] || grp;
    const sb = sibgOf(grp);
    const zsb = sibgOf(zgrp);
    const oc = PR().outcome || {};
    const p1 = F(L.p1, {
      y: yr.y, gz: yr.gz, gan: A.dayGan,
      tg: tgName(yr.tg), ztg: tgName(yr.ztg),
      theme: sb.theme
    });
    const p2 = F(L.p2, { open: sb.open, zcare: zgrp !== grp ? " " + zsb.care : "", care: sb.care });
    let rel = "";
    if (yr.chong.length) rel += F(L.chong, { list: yr.chong.map(zhiHit).join(PR().chongListSep || ", ") });
    if (yr.hap.length) rel += F(L.hap, { list: yr.hap.map(zhiHit).join(PR().chongListSep || ", ") });
    if (!rel) rel = L.noRel || "";
    const p3 = yongsinLine(A, [yr.ganEl, yr.zhiEl]) +
      (yr.score >= 78 ? oc.yearGood : yr.score >= 62 ? oc.yearMid : oc.yearLow);
    const doList = ((PR().tgDo || {})[grp] || (PR().tgDo || {}).비겁 || []).slice();
    if (zgrp !== grp) ((PR().tgDo || {})[zgrp] || []).forEach((x) => { if (doList.indexOf(x) < 0 && doList.length < 3) doList.push(x); });
    const avoidList = (PR().tgAvoid || {})[grp] || "";
    return { p1, p2, p3, rel, do: doList, avoid: avoidList };
  }

  /* ---------- 분야별 상세 ---------- */
  function buildFields(A) {
    const p = A.pct;
    const st = A.strength;
    const yong = A.yongEl, hui = A.huiEl, gi = A.giEl;
    const FL = PR().fields || {};
    const rem = (k) => remedyOf(k);
    const band = (score) => (score >= 70 ? "high" : score >= 50 ? "mid" : "low");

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

    const Fm = FL.money || {}, Fw = FL.work || {}, Fl = FL.love || {}, Fh = FL.health || {};
    const F_ = {};

    /* --- 재물운 --- */
    const moneyLevel = mp >= 30 ? (Fm.level || {}).high : mp >= 15 ? (Fm.level || {}).mid : (Fm.level || {}).low;
    const moneyOutcome = moneyScore >= 70 ? (Fm.outcome || {}).high : moneyScore >= 50 ? (Fm.outcome || {}).mid : (Fm.outcome || {}).low;
    F_.money = {
      ico: "🪙", title: Fm.title, score: moneyScore,
      head: (Fm.head || {})[band(moneyScore)],
      p1: F(Fm.p1, { el: elfull(jae), pct: mp, level: moneyLevel, body: (Fm.body || {})[st] }),
      p2: F(Fm.p2, { outcome: moneyOutcome, el: elfull(jae), remedy: rem(jae).money || "" }),
      act: moneyScore >= 70 ? (Fm.act || {}).high : (Fm.act || {}).low
    };

    /* --- 직업·사업운 --- */
    const workBody = gp < 10 ? (Fw.body || {}).none : (Fw.body || {})[st];
    const workEl = gp >= 10 ? gwan : A.yongEl;
    const workOutcome = workScore >= 70 ? (Fw.outcome || {}).high : workScore >= 50 ? (Fw.outcome || {}).mid : (Fw.outcome || {}).low;
    F_.work = {
      ico: "💼", title: Fw.title, score: workScore,
      head: (Fw.head || {})[band(workScore)],
      p1: F(Fw.p1, { el: elfull(gwan), pct: gp, body: workBody }),
      p2: F(Fw.p2, { outcome: workOutcome, el: elfull(workEl), remedy: rem(workEl).work || "" }),
      act: workScore >= 70 ? (Fw.act || {}).high : (Fw.act || {}).low
    };

    /* --- 연애·대인운 --- */
    const spouseName = A.gender === 1 ? grpName("재성") : grpName("관성");
    const loveLevel = spp >= 25 ? (Fl.level || {}).high : spp >= 12 ? (Fl.level || {}).mid : (Fl.level || {}).low;
    const loveOutcome = loveScore >= 70 ? (Fl.outcome || {}).high : loveScore >= 50 ? (Fl.outcome || {}).mid : (Fl.outcome || {}).low;
    const loveChong = A.chong.length ? F(Fl.chong, { list: A.chong.map(chongTag).join(PR().chongListSep || ", ") }) : "";
    const loveHap = A.hap.length ? F(Fl.hap, { list: A.hap.map(hapTag).join(PR().chongListSep || ", ") }) : (Fl.hapNone || "");
    F_.love = {
      ico: "💗", title: Fl.title, score: loveScore,
      head: (Fl.head || {})[band(loveScore)],
      p1: F(Fl.p1, { spouse: spouseName, el: elfull(sp), pct: spp, level: loveLevel }),
      p2: loveChong + loveHap + loveOutcome,
      act: spp >= 20 ? (Fl.act || {}).high : (Fl.act || {}).low
    };

    /* --- 건강운 --- */
    const healthOutcome = healthScore >= 70 ? "high" : healthScore >= 50 ? "mid" : "low";
    F_.health = {
      ico: "🌿", title: Fh.title, score: healthScore,
      head: (Fh.head || {})[healthOutcome],
      p1: F(Fh.p1, {
        strong: eln(A.strongest), sp: p[A.strongest] || 0,
        weak: eln(A.weakest), wp: p[A.weakest] || 0,
        strongOrgan: organOf(A.strongest), weakOrgan: organOf(A.weakest)
      }),
      p2: F(Fh.p2, {
        minZero: minP < 8 ? F(Fh.minZero, { weakFull: elfull(A.weakest) }) : "",
        maxOver: maxP >= 40 ? F(Fh.maxOver, { strongFull: elfull(A.strongest), excess: excessOf(A.strongest) }) : "",
        remedy: rem(A.weakest).health || "",
        strongOrgan: organOf(A.strongest)
      }),
      act: minP < 12 || maxP >= 40
        ? F((Fh.act || {}).low, { habit: String(((rem(A.weakest).act || [""])[0] || "")).replace(/\s*\([^)]*\)/, "") })
        : (Fh.act || {}).high
    };

    return F_;
  }

  /* =========================================================
     사주 심화 HTML
     ========================================================= */
  function chartHTML(A) {
    const L = PR().chart || {};
    return '<div class="pro-chart">' + A.chart.map((c) => {
      const me = c.pos === "일";
      if (!c.known) {
        return '<div class="pc"><div class="pos">' + posName(c.pos) + (SA().posUnit || "") + "</div>" +
          '<span class="g" style="color:#5d5670">?</span><span class="z" style="color:#4b4560">?</span>' +
          '<div class="tg">' + esc(L.unknown || "") + "</div><div class=\"elz\">" + esc(L.noHour || "") + "</div></div>";
      }
      return '<div class="pc' + (me ? " me" : "") + '">' +
        '<div class="pos">' + posName(c.pos) + (SA().posUnit || "") + "</div>" +
        '<span class="g">' + c.gan + "</span>" +
        '<span class="z">' + c.zhi + "</span>" +
        '<div class="tg">' + esc(tgName(c.tg)) + "</div>" +
        '<div class="elz">' + eln(c.ganEl) + "·" + eln(c.zhiEl) + " · " + esc(tgName(c.ztg)) + "</div>" +
        "</div>";
    }).join("") + "</div>";
  }

  function chartTagsHTML(A) {
    const L = PR().tags || {};
    const tags = [];
    tags.push('<span class="pro-tag is-gold">' + esc(F(L.dayGan, { gan: A.dayGan, el: eln(A.dayEl) })) + "</span>");
    tags.push('<span class="pro-tag">' + esc(F(L.strength, { label: (L.strengthLabel || {})[A.strength], pct: A.support })) + "</span>");
    tags.push('<span class="pro-tag is-violet">' + esc(F(L.yong, { el: elfull(A.yongEl) })) + "</span>");
    tags.push('<span class="pro-tag">' + esc(F(L.hui, { el: elfull(A.huiEl) })) + "</span>");
    A.chong.forEach((t) => tags.push('<span class="pro-tag">' + esc(chongTag(t)) + "</span>"));
    A.hap.forEach((t) => tags.push('<span class="pro-tag">' + esc(hapTag(t)) + "</span>"));
    if (A.yun.forward !== null)
      tags.push('<span class="pro-tag">' + esc(F(L.dayun, {
        dir: A.yun.forward ? L.fwd : L.back,
        start: A.yun.startAge ? F(L.dayunStart, { age: A.yun.startAge }) : ""
      })) + "</span>");
    return '<div class="pro-chart-note">' + tags.join("") + "</div>";
  }

  function elBarsHTML(A) {
    return '<div class="el-bars">' + ELS.map((k) =>
      '<div class="elbar"><span>' + eln(k) + '</span><div class="t"><i class="el-' + k +
      '" data-w="' + (A.pct[k] || 0) + '"></i></div><em>' + (A.pct[k] || 0) + "%</em></div>"
    ).join("") + "</div>";
  }

  function dayunRailHTML(A) {
    if (!A.yun.list.length) return '<p class="pro-sub">' + esc(A.yun.note) + "</p>";
    const nowLabel = esc(PR().nowLabel || "");
    return '<div class="pro-rail">' + A.yun.list.map((d, i) =>
      '<div class="pro-railcard' + (i === A.yun.nowIndex ? " is-now" : "") + '" data-now-label="' + nowLabel + '">' +
      '<div class="ry">' + d.startYear + "–" + d.endYear + "</div>" +
      '<div class="rgz">' + d.gz + "</div>" +
      '<div class="rage">' + esc(F(PR().ageRange, { a: d.startAge, b: d.endAge })) + "</div>" +
      '<span class="rlv lv-' + d.lv.k + '">' + esc(d.lv.label) + " " + d.score + "</span>" +
      "</div>"
    ).join("") + "</div>";
  }

  function yearCardHTML(yr) {
    const L = PR();
    return '<div class="pro-year">' +
      '<div class="yl"><b>' + esc(F(L.yearCard, { y: yr.y, gz: yr.gz })) + "</b><span>" + esc(tgName(yr.tg)) + " · " + esc(tgName(yr.ztg)) + " · " + esc(yr.lv.label) + "</span></div>" +
      '<div class="ys"><b>' + yr.score + "</b><span>" + esc((L.fieldSec || {}).point || "") + "</span></div>" +
      "</div>";
  }

  function deepSajuHTML(s, A) {
    const L = PR();
    const name = (s && s.name) || "";
    const nowD = A.nowYear;
    const nextD = A.nextYear;
    const nowIdx = A.yun.nowIndex;
    const cur = nowIdx >= 0 ? A.yun.list[nowIdx] : null;
    const next = nowIdx >= 0 ? A.yun.list[nowIdx + 1] : A.yun.list[0];
    const R = remedyOf(A.yongEl);
    const CH = L.chart || {};

    const dayunDetail = A.yun.list.map((d) => {
      const t = dayunParagraph(A, d);
      return '<div class="pro-card" style="padding:15px">' +
        "<h4><span class=\"ico\">🕰</span>" + esc(F(L.dayunCard, { y1: d.startYear, y2: d.endYear, gz: d.gz, lv: d.lv.label, score: d.score })) + "</h4>" +
        "<p>" + t.p1 + "</p><p>" + t.p2 + "</p><p>" + t.p3 + "</p>" +
        "</div>";
    }).join("");

    const yearBlocks = A.years.map((yr) => {
      const t = yearReading(A, yr);
      return '<div class="pro-card" style="padding:16px">' +
        "<h4><span class=\"ico\">📅</span>" + esc(F(L.yearHead, { y: yr.y, gz: yr.gz, tg: tgName(yr.tg), lv: yr.lv.label, score: yr.score })) + "</h4>" +
        "<p>" + t.p1 + "</p>" +
        "<p>" + t.p2 + t.rel + "</p>" +
        "<p>" + t.p3 + "</p>" +
        '<div class="pro-tip" style="margin-top:11px"><span class="ti">✅</span><span><b>' + esc((L.year || {}).doLabel || "") + "</b><br>" +
        t.do.map((x) => "· " + esc(x)).join("<br>") + "</span></div>" +
        '<div class="pro-tip" style="margin-top:7px;background:rgba(232,118,95,.09);border-color:rgba(232,118,95,.26);color:#f0b6a6"><span class="ti">⚠️</span><span><b>' + esc((L.year || {}).avoidLabel || "") + "</b><br>" +
        esc(F((L.year || {}).avoidFoot, { avoid: t.avoid })) + "</span></div>" +
        "</div>";
    }).join("");

    const fieldBlocks = ["money", "work", "love", "health"].map((k) => {
      const f = A.fields[k];
      return '<div class="pro-card">' +
        "<h4><span class=\"ico\">" + f.ico + "</span>" + esc(f.title) + " · " + esc(f.head) + "</h4>" +
        '<div class="pro-meter"><span>' + esc((L.fieldSec || {}).meter || "") + '</span><div class="bar"><i data-w="' + f.score + '"></i></div><em>' + f.score + "</em></div>" +
        '<p style="margin-top:11px">' + f.p1 + "</p>" +
        "<p>" + f.p2 + "</p>" +
        '<div class="pro-tip"><span class="ti">👉</span><span>' + esc(f.act) + "</span></div>" +
        "</div>";
    }).join("");

    const RL = (L.remedySec || {}).labels || {};
    const remedyHTML =
      '<div class="pro-remedy">' +
      "<div><b>" + esc(RL.color) + '</b><span><i class="swatch" style="background:' + R.hex + '"></i>' + esc(R.color) + "</span></div>" +
      "<div><b>" + esc(RL.dir) + "</b><span>" + esc(R.dir) + "</span></div>" +
      "<div><b>" + esc(RL.nums) + "</b><span>" + esc(R.nums) + "</span></div>" +
      "<div><b>" + esc(RL.time) + "</b><span>" + esc(R.time) + "</span></div>" +
      "<div><b>" + esc(RL.season) + "</b><span>" + esc(R.season) + "</span></div>" +
      "<div><b>" + esc(RL.food) + '</b><span style="font-size:11.5px">' + esc(R.food) + "</span></div>" +
      '<div style="grid-column:1/-1"><b>' + esc(RL.place) + '</b><span style="font-size:12px">' + esc(R.place) + " · " + esc(R.item) + "</span></div>" +
      "</div>";

    return "" +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🀄</span>" + esc(name ? F(CH.titleName, { name }) : CH.titlePlain) + "</h4>" +
      chartHTML(A) +
      chartTagsHTML(A) +
      '<p style="margin-top:11px">' + F(CH.lead, {
        gan: A.dayGan, el: eln(A.dayEl), support: A.support,
        phrase: (CH.phrase || {})[A.strength], body: (CH.body || {})[A.strength],
        yong: elfull(A.yongEl), hui: elfull(A.huiEl)
      }) + "</p>" +
      "</div>" +

      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🌿</span>" + esc((L.balance || {}).title || "") + "</h4>" +
      elBarsHTML(A) +
      '<p style="margin-top:12px">' + F((L.balance || {}).p, {
        strong: eln(A.strongest), sp: A.pct[A.strongest] || 0,
        weak: eln(A.weakest), wp: A.pct[A.weakest] || 0,
        gi: A.giEl === A.dayEl ? F((L.balance || {}).giDayGan, { gi: elfull(A.giEl) })
          : (A.pct[A.giEl] || 0) >= 35 ? F((L.balance || {}).giStrong, { gi: elfull(A.giEl) })
            : (L.balance || {}).giOk,
        weakFull: elfull(A.weakest), yongFull: elfull(A.yongEl)
      }) + "</p>" +
      "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">' + esc((L.dayunSec || {}).title || "") + "</div>" +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🕰</span>" + esc((L.dayunSec || {}).head || "") + "</h4>" +
      dayunRailHTML(A) +
      '<p style="margin-top:8px">' +
      (A.yun.startAge ? F((L.dayun || {}).start, { age: A.yun.startAge }) : "") +
      (cur ? F((L.dayun || {}).now, { gz: cur.gz, y1: cur.startYear, y2: cur.endYear }) : "") +
      esc((L.dayun || {}).scoreNote || "") + "</p>" +
      "</div>" +
      (cur
        ? '<div class="pro-card"><h4><span class="ico">📍</span>' + esc(F((L.dayun || {}).nowHead, { y1: cur.startYear, y2: cur.endYear, gz: cur.gz })) + "</h4>" +
        "<p>" + dayunParagraph(A, cur).p1 + "</p>" +
        "<p>" + dayunParagraph(A, cur).p2 + "</p>" +
        "<p>" + dayunParagraph(A, cur).p3 + "</p></div>"
        : "") +
      (next && next !== cur
        ? '<div class="pro-card"><h4><span class="ico">➡️</span>' + esc(F((L.dayun || {}).nextHead, { y1: next.startYear, y2: next.endYear, gz: next.gz })) + "</h4>" +
        "<p>" + dayunParagraph(A, next).p1 + "</p>" +
        "<p>" + dayunParagraph(A, next).p3 + "</p></div>"
        : "") +
      '<div id="dayun-all" class="hidden">' + dayunDetail + "</div>" +
      '<button class="pro-linkbtn" type="button" data-pro-toggle="dayun-all" data-label-open="' + esc((L.dayun || {}).toggleOpen) + '" data-label-close="' + esc((L.dayun || {}).toggleClose) + '" style="margin:2px 2px 0">' + esc((L.dayun || {}).toggleOpen) + "</button>" +
      "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">' + esc(F((L.yearSec || {}).title, { y1: nowD ? nowD.y : "", y2: nextD ? nextD.y : "" })) + "</div>" +
      (nowD ? yearCardHTML(nowD) : "") +
      (nextD ? yearCardHTML(nextD) : "") +
      yearBlocks +
      "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">' + esc((L.fieldSec || {}).title || "") + "</div>" + fieldBlocks + "</div>" +

      '<div class="pro-sec"><div class="pro-sec-title">' + esc(F((L.remedySec || {}).title, { el: elfull(A.yongEl) })) + "</div>" +
      '<div class="pro-card">' +
      "<h4><span class=\"ico\">🍀</span>" + esc(F((L.remedySec || {}).head, { el: elfull(A.yongEl) })) + "</h4>" +
      "<p>" + esc(F((L.remedySec || {}).intro, { el: elfull(A.yongEl) })) + "</p>" +
      remedyHTML +
      '<ul class="pro-steps" style="margin-top:4px">' +
      (R.act || []).map((a) => "<li>" + esc(a) + "</li>").join("") +
      "</ul>" +
      '<div class="pro-tip"><span class="ti">🚫</span><span>' + esc(F((L.remedySec || {}).avoidTip, { avoid: R.avoid, gi: elfull(A.giEl) })) + "</span></div>" +
      "</div></div>" +

      '<p class="pro-fineprint">' + esc(L.fineprintSaju || "") + "</p>";
  }

  function sajuPreviewHTML(s, A) {
    // 잠금 상태에서 보여줄 블러 미리보기 (원국 + 대운 일부)
    const L = PR();
    const CH = L.chart || {};
    const cur = A.yun.nowIndex >= 0 ? A.yun.list[A.yun.nowIndex] : null;
    return '<div class="pro-blur"><div class="pro-blur-in">' +
      '<h4 style="margin:0 0 10px;font-size:13px;font-weight:800">🀄 ' + esc(s.name ? F(CH.titleName, { name: s.name }) : CH.titlePlain) + "</h4>" +
      chartHTML(A) + chartTagsHTML(A) +
      '<h4 style="margin:14px 0 8px;font-size:13px;font-weight:800">🕰 ' + esc((L.dayunSec || {}).head || "") + "</h4>" +
      dayunRailHTML(A) +
      (cur ? '<p style="margin-top:10px;font-size:12.5px">' + dayunParagraph(A, cur).p1 + "</p>" : "") +
      '</div><span class="pro-blur-tag">' + esc((L.lock || {}).previewTagSaju) + "</span></div>";
  }

  function lockHTML(kind) {
    const L = PR().lock || {};
    const isSaju = kind === "saju";
    const forSale = !!CONFIG.checkoutUrl;
    const days = esc(String(CONFIG.accessDays));
    const title = isSaju ? L.sajuTitle : L.tarotTitle;
    const desc = isSaju ? L.sajuDesc : L.tarotDesc;
    const y1 = new Date().getFullYear();
    const y2 = y1 + 1;
    const feats = (isSaju ? L.featSaju : L.featTarot) || [];
    const price = esc(CONFIG.priceText);
    return '<div class="pro-lock">' +
      '<div class="lock-ico">🔒</div>' +
      "<h3>" + title + (forSale ? " — " + price : "") + "</h3>" +
      (state.expired ? '<div class="pro-notice is-err" style="margin-bottom:12px"><span>⏳</span><span>' + esc(F(L.expired, { days: CONFIG.accessDays })) + "</span></div>" : "") +
      '<p class="lock-desc">' + desc + "</p>" +
      '<ul class="pro-feats">' + feats.map((f) => '<li><span class="tick">✦</span><span>' + F(f, { y1: y1, y2: y2 }) + "</span></li>").join("") + "</ul>" +
      (forSale
        ? '<div class="pro-price-row"><span class="pro-price">' + price + "<small>" + esc(PR().priceNote || CONFIG.priceNote || "") + "</small></span></div>" +
          '<button class="pro-cta" type="button" data-pro-act="open">' + esc(F(L.cta, { price: CONFIG.priceText })) + "</button>" +
          '<div class="pro-cta-line"><button class="pro-cta is-ghost" type="button" data-pro-act="key">' + esc(L.keyBtn) + "</button></div>"
        : '<div class="pro-cta-line"><button class="pro-cta" type="button" data-pro-act="key">' + esc(L.keyBtnOnly) + "</button></div>") +
      '<p class="pro-lockfoot">' +
      (forSale ? esc(F(L.lockfootSale, { days: CONFIG.accessDays })) : esc(F(L.lockfootOnly, { days: CONFIG.accessDays }))) +
      "</p>" +
      "</div>";
  }

  function openBarHTML() {
    const L = PR().openbar || {};
    if (state.preview) {
      return '<div class="pro-openbar is-preview"><span class="dot-live"></span><span>' + esc(L.preview) + "</span>" +
        '<button class="ob-btn" type="button" data-pro-act="preview-off">' + esc(L.off) + "</button></div>";
    }
    const until = state.purch ? fmtDay(state.purch.expiresAt) : "";
    return '<div class="pro-openbar"><span class="dot-live"></span><span>' +
      esc(F(L.on, {
        code: maskCode((state.purch && (state.purch.licenseKey || state.purch.code)) || ""),
        until: until ? F(L.until, { date: until }) : ""
      })) +
      '</span><button class="ob-btn" type="button" data-pro-act="key">' + esc(L.change) + "</button></div>";
  }

  function proHeader(kind) {
    const L = PR();
    return '<div class="pro-hd"><h2><span class="spark">✦</span>' + esc(kind === "saju" ? L.titleSaju : L.titleTarot) + '</h2><span class="pro-badge">' + esc(L.badge || "PRO") + "</span></div>";
  }

  function sajuProHTML(s) {
    const A = analyzeSaju(s);
    return proHeader("saju") +
      (isUnlocked()
        ? openBarHTML() + '<div class="pro-wrap">' + deepSajuHTML(s, A) + "</div>"
        : lockHTML("saju") + sajuPreviewHTML(s, A));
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
    return (c.rev ? tx.rev : tx.up) || {};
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

  function deepTarotHTML(cards, extra, A) {
    const L = PR().tarotDeep || {};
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
        ? lockHTML("tarot") + tarotPreviewHTML(cards, extra)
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
        if (act === "open") openSheet(kind === "tarot" ? "tarot" : "saju");
        else if (act === "key") openSheet("key");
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
    animateMeters(box);
    sync();
  }

  function rerender() {
    if (state.saju) attachSaju(state.saju);
    if (state.tarot) attachTarot(state.tarot.cards, state.tarot.scores, true);
    if (state.sheetOpen) openSheet(state.sheetKind, state.sheetNotice);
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
    const S = PR().sheet || {};
    const isPay = kind === "pay";
    const kindName = state.sheetKind === "saju" ? (PR().lock || {}).kindSaju : (PR().lock || {}).kindTarot;
    const noLink = !CONFIG.checkoutUrl;
    const days = esc(String(CONFIG.accessDays));
    return '<div class="pm-bg" data-pro-close="1"></div>' +
      '<div class="pm-sheet" role="dialog" aria-modal="true" aria-label="' + esc(S.dialogAria) + '">' +
      '<div class="pm-grab"></div>' +
      '<div class="pm-head"><h3>' + esc(isPay ? S.titlePay : S.titleKey) + "</h3>" +
      '<button class="pm-x" type="button" data-pro-close="1" aria-label="' + esc(S.closeAria) + '">✕</button></div>' +
      '<p class="pm-desc">' +
      (isPay
        ? esc(F(S.descPay, { kind: kindName, days: CONFIG.accessDays }))
        : esc(F(S.descKey, { days: CONFIG.accessDays }))) +
      "</p>" +

      (isPay
        ? '<div class="pro-box"><div class="bx-t"><b>' + esc(PR().productName || CONFIG.productName) + "</b><span>" + esc(CONFIG.priceText) + "</span></div>" +
          "<p>" + esc(F(S.boxNote, { priceNote: PR().priceNote || CONFIG.priceNote || "" })) + "</p></div>"
        : "") +

      (notice ? '<div class="pro-notice ' + (notice.tone === "err" ? "is-err" : notice.tone === "ok" ? "is-ok" : "") + '" data-live="1">' +
        "<span>" + (notice.tone === "err" ? "⚠️" : notice.tone === "ok" ? "✅" : "ℹ️") + "</span><span>" + esc(notice.msg) + "</span></div>" : "") +

      (isPay
        ? '<button class="pro-cta" type="button" data-pro-pay="1">' +
          (noLink ? esc(S.payNoLink) : esc(F(S.payBtn, { price: CONFIG.priceText }))) + "</button>" +
          (noLink ? '<div class="pro-notice" style="margin-top:10px"><span>🛠</span><span>' + esc(S.noLinkNotice) + "</span></div>" : "") +
          '<hr class="pro-hr" />'
        : "") +

      '<div class="pro-form">' +
      '<label for="pro-key">' + esc(S.label) + "</label>" +
      '<input id="pro-key" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(S.placeholder) + '" />' +
      '<button class="pro-cta" type="button" data-pro-activate="1">' + esc(S.activate) + "</button>" +
      "</div>" +
      (CONFIG.portalUrl
        ? '<p class="pro-fineprint" style="margin-top:2px"><a href="' + esc(CONFIG.portalUrl) + '" target="_blank" rel="noopener" style="color:#f0d9a8">' + esc(S.portal) + "</a></p>"
        : "") +
      '<p class="pro-fineprint">' + S.fine + "</p>" +
      "</div>";
  }

  function openSheet(kind, notice) {
    if (kind !== "key") state.sheetKind = kind === "tarot" ? "tarot" : kind === "saju" ? "saju" : state.sheetKind;
    state.sheetOpen = true;
    state.sheetNotice = notice || null;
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
    state.sheetOpen = false;
    state.sheetNotice = null;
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
    const S = PR().sheet || {};
    Array.prototype.forEach.call(modalEl.querySelectorAll("[data-pro-close]"), function (el) {
      el.addEventListener("click", closeSheet);
    });

    const pay = modalEl.querySelector("[data-pro-pay]");
    if (pay)
      pay.addEventListener("click", function () {
        if (!CONFIG.checkoutUrl) {
          const inp = modalEl.querySelector("#pro-key");
          if (inp) inp.focus();
          liveNotice("", T("pro.toast.noLinkSheet"));
          toast(T("pro.toast.noLink"));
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
        act.textContent = S.activating;
        let res;
        try {
          res = await verifyLicense(code);
        } catch (e) {
          res = { ok: false, msg: (PR().verify || {}).generic };
        }
        state.busy = false;
        act.disabled = false;
        act.textContent = label;
        if (res.ok) {
          if (res.rec) savePurchase(res.rec);
          closeSheet();
          rerender();
          toast(T("pro.toast.opened"));
        } else {
          liveNotice("err", res.msg || (PR().verify || {}).generic);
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
      openSheet("key", { tone: "", msg: T("pro.toast.checking") });
      const res = await verifyLicense(licKey);
      if (res.ok) {
        if (res.rec) savePurchase(res.rec);
        closeSheet();
        rerender();
        toast(T("pro.toast.opened"));
      } else {
        liveNotice("err", res.msg);
        const inp = modalEl && modalEl.querySelector("#pro-key");
        if (inp) inp.value = licKey;
      }
      return;
    }

    openSheet("key", { tone: "", msg: T("pro.toast.returned") });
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
    // 운영자 검수용: ?lockdemo=1 이면 저장된 이용권을 무시하고 '잠금 화면'을 그대로 확인한다.
    // (저장된 기록은 지우지 않는다 — 잠그기만 하는 파라미터)
    try {
      if (new URLSearchParams(location.search).get("lockdemo") === "1") state.purch = null;
    } catch (e) {}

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
    refresh: function () { rerender(); },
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
