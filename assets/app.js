/* =========================================================
   타로 & 만세력 사주 — app (다국어 KO/EN/JA/ES/ZH)
   · 문구는 모두 assets/lang/*.js 팩에서 가져오고, 계산은 키(오행·십성)로만 다룬다.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const I = window.I18N;
  function P() { return I.pack(); }
  function T(k, v) { return I.t(k, v); }
  function F(s, v) { return I.fmt(s, v); }
  function POS() { return P().tarot.pos; }

  /* ---------- utils ---------- */
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("on"), 2200);
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast(T("ui.toastCopyOk"));
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast(T("ui.toastCopyOk"));
      } catch (err) {
        toast(T("ui.toastCopyFail"));
      }
      ta.remove();
    }
  }
  async function share(data) {
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    copy(data.url || location.href);
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- 마지막 결과 저장 (결제 복귀·새로고침 뒤 결과 복원) ----------
     · WP 셸에서 돌아오거나 새로고침하면 iframe 주소에 결과 파라미터가 빠져 결과 화면이 사라진다.
     · 결과를 그릴 때마다 마지막 결과를 저장해 두고, 결제 복귀 직후이거나 이 앱의
       24시간 이용권이 열려 있을 때만 되살린다. */
  const LAB_STATE_KEY = "ceptall_lab_state_tarot_v1";
  const LAB_STATE_TTL = 24 * 3600 * 1000;
  function labClearState() { try { localStorage.removeItem(LAB_STATE_KEY); } catch (e) {} }
  function labRestoreAllowed() {
    try {
      const q = new URLSearchParams(location.search);
      if (q.get("payapp_order") && q.get("payapp_token")) return true;
      const cfg = window.PAYPAL_CONFIG || {};
      if (sessionStorage.getItem("ceptall_payapp_pending_" + (cfg.appId || "tarot"))) return true;
      const keys = [cfg.storageKey, cfg.legacyStorageKey];
      for (let i = 0; i < keys.length; i++) {
        if (!keys[i]) continue;
        try {
          const r = JSON.parse(localStorage.getItem(keys[i]) || "null");
          if (!r || !r.orderId) continue;
          const exp = r.expiresAt ? Date.parse(r.expiresAt) : NaN;
          if (isNaN(exp) || exp > Date.now()) return true;
        } catch (e) {}
      }
    } catch (e) {}
    return false;
  }
  function labSaveState(st) {
    try { localStorage.setItem(LAB_STATE_KEY, JSON.stringify(Object.assign({ at: Date.now() }, st))); } catch (e) {}
  }
  function setSeg(sel, attr, val) {
    $$(sel + " button").forEach(function (b) { b.classList.toggle("on", b.dataset[attr] === val); });
  }
  function restoreSaved() {
    if (!labRestoreAllowed()) return false;
    let st;
    try { st = JSON.parse(localStorage.getItem(LAB_STATE_KEY) || "null"); } catch (e) { return false; }
    if (!st || !st.tab) return false;
    if (st.at && Date.now() - st.at > LAB_STATE_TTL) return false;
    if (st.tab === "saju") {
      if (!st.y || !st.m || !st.d) return false;
      switchTab("saju");
      setSeg("#cal-seg", "cal", st.cal === "lunar" ? "lunar" : "solar");
      const leapWrap = $("#leap-wrap");
      if (leapWrap) leapWrap.style.display = st.cal === "lunar" ? "block" : "none";
      const chk = $("#chk-leap"); if (chk) chk.checked = !!st.leap;
      const y = $("#sel-year"), m = $("#sel-month"), d = $("#sel-day"), h = $("#sel-hour");
      if (y) y.value = String(st.y);
      if (m) m.value = String(st.m);
      fillDays();
      if (d) d.value = String(Math.min(st.d, d.options.length || st.d));
      if (h && st.hour != null) h.value = String(st.hour);
      setSeg("#gender-seg", "gender", st.gender === 0 ? "f" : "m");
      if ($("#inp-name")) $("#inp-name").value = st.name || "";
      renderSaju(true);
      return true;
    }
    if (st.tab === "tarot" && Array.isArray(st.cards) && st.cards.length) {
      const picked = [];
      st.cards.forEach(function (c) {
        const card = (window.CARDS || []).find(function (x) { return x.id === c.id; });
        if (card) picked.push({ card: card, rev: !!c.rev });
      });
      if (!picked.length) return false;
      switchTab("tarot");
      renderSlots();
      tarot.cards = picked;
      tarot.done = true;
      picked.forEach(function (p, i) {
        const el = $(`[data-front="${i}"]`);
        if (el) el.innerHTML = CardArt.cardFace(Object.assign({}, p.card, { name: cardText(p).name, rev: p.rev }));
        const slot = $$("#spread-row .card-slot")[i];
        if (slot) { slot.classList.remove("unknown"); slot.classList.add("flipped"); }
      });
      const db = $("#draw-btn");
      if (db) db.textContent = T("ui.tBtnAgain");
      renderTarotResult();
      return true;
    }
    return false;
  }

  /* ---------- 카드 문구 헬퍼 ---------- */
  function cardText(c) { return I.card(c.card) || {}; }
  function sideText(c) {
    const tx = cardText(c);
    return (c.rev ? tx.rev : tx.up) || {};
  }

  /* ================= TAB ================= */
  function switchTab(name) {
    $$(".tab").forEach((t) => t.classList.toggle("on", t.dataset.tab === name));
    $("#tab-tarot").classList.toggle("hidden", name !== "tarot");
    $("#tab-saju").classList.toggle("hidden", name !== "saju");
    window.scrollTo(0, 0);
    if (window.ceptallSyncHeight) setTimeout(function () { try { window.ceptallSyncHeight(); } catch (e) {} }, 40);
  }

  /* ================= TAROT ================= */
  const tarot = { cards: [], busy: false, done: false };

  function renderSlots() {
    $("#spread-row").innerHTML = POS().map(
      (p, i) => `<div class="slot-col">
        <div class="card-slot unknown" data-i="${i}">
          <div class="card3d" style="--d:${i * 0.12}s">
            <div class="face back">${CardArt.cardBack()}</div>
            <div class="face front" data-front="${i}"></div>
          </div>
        </div>
        <div class="slot-label">${p.k}<b>${p.d}</b></div>
      </div>`
    ).join("");
  }

  function drawCards(silent) {
    if (tarot.busy) return;
    tarot.busy = true;
    $("#draw-btn").disabled = true;
    $("#tarot-result").innerHTML = "";

    // reset
    $$("#spread-row .card-slot").forEach((s) => s.classList.remove("flipped"));
    renderSlots();

    const pool = CARDS.slice();
    const picked = [];
    for (let i = 0; i < 3; i++) {
      const idx = Math.floor(Math.random() * pool.length);
      const c = pool.splice(idx, 1)[0];
      picked.push({ card: c, rev: Math.random() < 0.3 });
    }
    tarot.cards = picked;
    tarot.done = true;

    // front faces
    picked.forEach((p, i) => {
      const el = $(`[data-front="${i}"]`);
      el.innerHTML = CardArt.cardFace(
        Object.assign({}, p.card, { name: cardText(p).name, rev: p.rev })
      );
    });

    const slots = $$("#spread-row .card-slot");
    slots.forEach((s, i) => {
      setTimeout(() => {
        s.classList.remove("unknown");
        s.classList.add("flipped");
      }, 260 + i * 420);
    });

    setTimeout(() => {
      renderTarotResult();
      tarot.busy = false;
      $("#draw-btn").disabled = false;
      $("#draw-btn").textContent = T("ui.tBtnAgain");
      const r = $("#tarot-result");
      if (r && !silent) r.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 260 + 3 * 420 + 500);
  }

  function domainScore(key) {
    const W = [0.9, 1.05, 1.2];
    let s = 50;
    tarot.cards.forEach((c, i) => {
      const e = (c.card.e[key] || 0) * (c.rev ? -1 : 1);
      s += e * W[i] * 5.4;
    });
    return clamp(Math.round(s), 26, 95);
  }

  function scoreLabel(v) {
    const lv = P().tarot.levels;
    if (v >= 80) return lv[0];
    if (v >= 66) return lv[1];
    if (v >= 50) return lv[2];
    if (v >= 36) return lv[3];
    return lv[4];
  }

  function renderTarotResult() {
    if (!tarot.cards.length) return;
    labSaveState({ tab: "tarot", cards: tarot.cards.map(function (c) { return { id: c.card.id, rev: !!c.rev }; }) });
    const L = P();
    const TA = L.tarot;
    const list = tarot.cards;
    const last = list[2];
    const lc = sideText(last);
    const tpos = POS();
    const domains = TA.domains;
    const scores = {
      love: domainScore("love"),
      money: domainScore("money"),
      work: domainScore("work"),
    };
    scores.general = Math.round((scores.love + scores.money + scores.work) / 3);

    $("#tarot-result").innerHTML = `
      <div class="section-title">${TA.heading.reading}</div>
      <div class="card">
        <h3><span class="ico">✨</span>${cardText(last).name} · ${last.rev ? TA.orient.rev : TA.orient.up}</h3>
        <p>${lc.general}</p>
      </div>

      <div class="card">
        <h3><span class="ico">📊</span>${TA.heading.balance}</h3>
        <div class="gauges">
          ${domains
            .map(
              (d) => `<div class="gauge"><span>${d.ico} ${d.n}</span>
                <div class="bar"><i data-w="${scores[d.k]}"></i></div>
                <em>${scores[d.k]}</em></div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card">
        <h3><span class="ico">💗</span>${domains[0].n}</h3>
        <p>${lc.love}</p>
      </div>
      <div class="card">
        <h3><span class="ico">🪙</span>${domains[1].n}</h3>
        <p>${lc.money}</p>
      </div>
      <div class="card">
        <h3><span class="ico">📚</span>${domains[2].n}</h3>
        <p>${lc.work}</p>
      </div>

      <div class="section-title">${TA.heading.cards}</div>
      ${list
        .map((c, i) => {
          const tx = cardText(c);
          const txt = c.rev ? tx.rev : tx.up;
          return `<div class="card">
            <h3><span class="ico">${i === 0 ? "🌙" : i === 1 ? "🌊" : "⭐"}</span>${tpos[i].k} · ${tx.name}${c.rev ? " (" + TA.orient.rev + ")" : ""}</h3>
            <div class="kw">${(tx.kw || []).map((k) => `<span>${k}</span>`).join("")}</div>
            <p>${txt.general}</p>
          </div>`;
        })
        .join("")}

      <div class="card">
        <h3><span class="ico">🔮</span>${TA.heading.oneline}</h3>
        <p>${summaryLine(scores)}</p>
      </div>

      <div style="margin-top:14px">
        <div class="btn-row">
          <button class="btn btn-primary" id="share-tarot" type="button">${TA.share}</button>
          <button class="btn btn-soft" id="copy-tarot" type="button">${TA.copy}</button>
        </div>
      </div>
    `;

    requestAnimationFrame(() => {
      $$("#tarot-result .gauge .bar > i").forEach((i) => (i.style.width = i.dataset.w + "%"));
    });

    const cardLines = list
      .map((c) => F(TA.shareLine, {
        pos: tpos[list.indexOf(c)].k,
        name: cardText(c).name,
        rev: c.rev ? " " + TA.orient.rev : "",
      }))
      .join(" · ");
    const shareText = F(TA.shareTpl, {
      date: I.dateLabel(new Date()),
      cards: cardLines,
      love: scores.love,
      money: scores.money,
      work: scores.work,
      general: lc.general,
    });

    $("#share-tarot").addEventListener("click", () =>
      share({ title: TA.shareTitle, text: shareText, url: location.origin + location.pathname })
    );
    $("#copy-tarot").addEventListener("click", () => copy(shareText + "\n" + location.origin + location.pathname));

    // 유료 심화 리딩 (추가 2장 + 종합 행동 조언)
    if (window.Pro) window.Pro.attachTarot(list, scores);
  }

  function summaryLine(s) {
    const L = P();
    const names = L.tarot.shortNames || { love: "", money: "", work: "" };
    const best = Object.entries(s)
      .filter(([k]) => k !== "general")
      .sort((a, b) => b[1] - a[1])[0];
    const worst = Object.entries(s)
      .filter(([k]) => k !== "general")
      .sort((a, b) => a[1] - b[1])[0];
    const vars = { best: names[best[0]] || best[0], worst: names[worst[0]] || worst[0] };
    if (s.general >= 70) return F(L.tarot.summary.high, vars);
    if (s.general >= 50) return F(L.tarot.summary.mid, vars);
    return F(L.tarot.summary.low, vars);
  }

  /* ================= SAJU ================= */
  const GAN_EL = {
    甲: "wood", 乙: "wood", 丙: "fire", 丁: "fire", 戊: "earth",
    己: "earth", 庚: "metal", 辛: "metal", 壬: "water", 癸: "water",
  };
  const ZHI_EL = {
    子: "water", 丑: "earth", 寅: "wood", 卯: "wood", 辰: "earth", 巳: "fire",
    午: "fire", 未: "earth", 申: "metal", 酉: "metal", 戌: "earth", 亥: "water",
  };
  const FLOW = ["wood", "fire", "earth", "metal", "water"]; // 상생
  const el = (k) => (P().saju.el[k] || {});
  const CONTROLS = { wood: "earth", earth: "water", water: "fire", fire: "metal", metal: "wood" };

  function relWord(a, b) {
    // a: 내 오행, b: 오늘 오행 → 키만 돌려주고 문구는 팩에서
    if (!a || !b) return "same";
    if (a === b) return "same";
    if (FLOW[(FLOW.indexOf(b) + 1) % 5] === a) return "saeng"; // b가 a를 생
    if (FLOW[(FLOW.indexOf(a) + 1) % 5] === b) return "seol"; // a가 b를 생
    if (CONTROLS[a] === b) return "geuk";
    if (CONTROLS[b] === a) return "pae";
    return "same";
  }

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function buildSelects(keep) {
    const y = $("#sel-year"), m = $("#sel-month"), d = $("#sel-day"), h = $("#sel-hour");
    const L = P();
    const prev = keep ? { y: y.value, m: m.value, d: d.value, h: h.value } : null;
    const now = new Date().getFullYear();
    let html = "";
    for (let i = now; i >= 1925; i--) html += `<option value="${i}">${F(L.ui.yearOpt, { y: i })}</option>`;
    y.innerHTML = html;
    y.value = prev && prev.y ? prev.y : 1996;
    m.innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${F(L.ui.monthOpt, { m: i + 1 })}</option>`).join("");
    m.value = prev && prev.m ? prev.m : 5;
    fillDays();
    d.value = prev && prev.d ? Math.min(+prev.d, d.options.length) : 15;
    y.onchange = fillDays;
    m.onchange = fillDays;
    h.innerHTML =
      `<option value="unknown">${L.ui.timeUnknown}</option>` +
      Array.from({ length: 24 }, (_, i) => {
        const hh = String(i).padStart(2, "0");
        return `<option value="${i}">${F(L.ui.hourOpt, { h: hh })}</option>`;
      }).join("");
    h.value = prev && prev.h ? prev.h : "unknown";
  }

  function fillDays() {
    const y = +$("#sel-year").value, m = +$("#sel-month").value;
    const dim = new Date(y, m, 0).getDate();
    const d = $("#sel-day");
    const cur = +d.value || 1;
    const L = P();
    d.innerHTML = Array.from({ length: dim }, (_, i) => `<option value="${i + 1}">${F(L.ui.dayOpt, { d: i + 1 })}</option>`).join("");
    d.value = Math.min(cur, dim);
  }

  function calcSaju() {
    const cal = $("#cal-seg .on").dataset.cal;
    const y = +$("#sel-year").value;
    const m = +$("#sel-month").value;
    const d = +$("#sel-day").value;
    const hourRaw = $("#sel-hour").value;
    const knowTime = hourRaw !== "unknown";
    const hour = knowTime ? +hourRaw : 0;
    const leap = cal === "lunar" && $("#chk-leap").checked;
    const gEl = $("#gender-seg .on");
    const gender = gEl && gEl.dataset.gender === "f" ? 0 : 1;

    let lunar;
    if (cal === "solar") {
      lunar = Solar.fromYmdHms(y, m, d, hour, 0, 0).getLunar();
    } else {
      lunar = Lunar.fromYmdHms(y, m, leap ? -m : m, d, hour, 0, 0);
    }
    const solar = lunar.getSolar();
    const ec = lunar.getEightChar();

    const pillars = [
      { pos: "시", gan: ec.getTimeGan(), zhi: ec.getTimeZhi(), na: ec.getTimeNaYin(), known: knowTime },
      { pos: "일", gan: ec.getDayGan(), zhi: ec.getDayZhi(), na: ec.getDayNaYin(), known: true },
      { pos: "월", gan: ec.getMonthGan(), zhi: ec.getMonthZhi(), na: ec.getMonthNaYin(), known: true },
      { pos: "년", gan: ec.getYearGan(), zhi: ec.getYearZhi(), na: ec.getYearNaYin(), known: true },
    ];

    // 오행 집계
    const cnt = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    pillars.forEach((p) => {
      if (!p.known) return;
      if (GAN_EL[p.gan]) cnt[GAN_EL[p.gan]]++;
      if (ZHI_EL[p.zhi]) cnt[ZHI_EL[p.zhi]]++;
    });
    const total = Object.values(cnt).reduce((a, b) => a + b, 0);
    const pct = {};
    Object.keys(cnt).forEach((k) => (pct[k] = Math.round((cnt[k] / total) * 100)));

    const dayGan = ec.getDayGan();

    // 오늘
    const today = Solar.fromDate(new Date());
    const tl = today.getLunar();
    const todayGanZhi = tl.getDayInGanZhi();
    const todayGan = todayGanZhi.charAt(0);
    const rel = relWord(GAN_EL[dayGan], GAN_EL[todayGan]);

    const seed = hash(
      `${y}-${m}-${d}-${hourRaw}-${dayGan}-${todayGanZhi}-${new Date().toDateString()}`
    );
    const r = rng(seed);
    const pickIdx = (n) => Math.floor(r() * n);
    const lucky = P().saju.lucky;
    const luckyColor = pickIdx(lucky.colors.length);
    const luckyNum = lucky.numbers ? lucky.numbers[pickIdx(lucky.numbers.length)] : 7;
    const luckyDir = pickIdx(lucky.directions.length);
    const luckyTime = pickIdx(lucky.times.length);

    const baseScore = { saeng: 86, same: 72, seol: 58, geuk: 66, pae: 42 }[rel] || 65;
    const score = clamp(baseScore + Math.floor(r() * 10) - 4, 20, 96);

    // 오늘의 세부 운
    const r2 = rng(hash(`${seed}-detail`));
    const domain = (base, lo, hi) => clamp(base + Math.floor(r2() * (hi - lo)) - Math.floor((hi - lo) / 2), 15, 98);
    const love = domain(score, -12, 14);
    const money = domain(score, -16, 10);
    const work = domain(score, -8, 16);

    return {
      lunar, solar, ec, pillars, pct, cnt, total, dayGan,
      todayGanZhi, rel, score, luckyColor, luckyNum, luckyDir, luckyTime,
      love, money, work, knowTime, cal, leap, y, m, d, gender,
    };
  }

  function renderSaju(silent) {
    let s;
    try {
      s = calcSaju();
    } catch (e) {
      console.error(e);
      toast(T("ui.toastDateErr"));
      return;
    }
    const L = P();
    const R = L.saju.res;
    const name = ($("#inp-name").value || "").trim();
    s.name = name;
    saju.last = s;
    labSaveState({ tab: "saju", name: name, y: s.y, m: s.m, d: s.d, hour: String($("#sel-hour").value), cal: s.cal, leap: !!s.leap, gender: s.gender });
    const p = s.pillars;
    const pillarHtml = p
      .map(
        (x) => `<div class="pillar ${x.pos === "일" ? "me" : ""}">
          <div class="pos">${L.saju.pos[x.pos]}${L.saju.posUnit}</div>
          ${
            x.known
              ? `<span class="ch top">${x.gan}</span><span class="ch bot">${x.zhi}</span>
                 <div class="el">${el(GAN_EL[x.gan]).n}·${el(ZHI_EL[x.zhi]).n}</div>`
              : `<span class="ch top" style="color:#5d5670">?</span><span class="ch bot" style="color:#4b4560">?</span><div class="el">${R.timeUnknown}</div>`
          }
        </div>`
      )
      .join("");

    const elems = ["wood", "fire", "earth", "metal", "water"];
    const strongest = elems.slice().sort((a, b) => s.pct[b] - s.pct[a])[0];
    const weakest = elems.slice().sort((a, b) => s.pct[a] - s.pct[b])[0];

    const zodiac = L.saju.zodiac[s.lunar.getYearShengXiao()] || s.lunar.getYearShengXiao();
    const sign = L.saju.signs[s.solar.getXingZuo()] || s.solar.getXingZuo();
    const info = L.saju.dayGan[s.dayGan] || { n: s.dayGan, t: "", d: "" };
    const now = new Date();

    $("#saju-result").innerHTML = `
      <div class="section-title">${R.chartTitle}</div>
      <div class="card">
        <h3><span class="ico">🀄</span>${F(name ? R.chartHeadName : R.chartHeadPlain, {
          name,
          count: s.knowTime ? R.count8 : R.count6,
        })}</h3>
        <div class="pillars">${pillarHtml}</div>
        <div class="tagline">
          <span>${F(R.solarLine, { y: s.solar.getYear(), m: s.solar.getMonth(), d: s.solar.getDay() })}</span>
          <span>${F(R.lunarLine, {
            m: Math.abs(s.lunar.getMonth()),
            d: s.lunar.getDay(),
            leap: s.lunar.getMonth() < 0 ? R.leapMark : "",
          })}</span>
          <span>${F(R.zodiacLine, { z: zodiac })}</span>
          <span>${F(R.signLine, { s: sign })}</span>
        </div>
        <p style="margin-top:12px;font-size:12px;color:var(--muted)">
          ${p.filter((x) => x.known).map((x) => F(R.pillarLine, { pos: L.saju.pos[x.pos], gan: x.gan, zhi: x.zhi, na: x.na })).join(" · ")}
        </p>
      </div>

      <div class="card">
        <h3><span class="ico">🌿</span>${R.elementsTitle}</h3>
        <div class="el-bars">
          ${elems
            .map(
              (k) => `<div class="elbar">
                <span>${el(k).n}</span>
                <div class="t"><i class="el-${k}" data-w="${s.pct[k]}"></i></div>
                <em>${s.pct[k]}%</em>
              </div>`
            )
            .join("")}
        </div>
        <p style="margin-top:12px">${F(R.elementsP, {
          strong: el(strongest).n,
          strongDesc: el(strongest).desc,
          weak: el(weakest).n,
          weakDesc: el(weakest).desc,
          tail: s.pct[weakest] === 0 ? F(R.elementsTailZero, { weak: el(weakest).n }) : R.elementsTailSome,
        })}</p>
      </div>

      <div class="card">
        <h3><span class="ico">🧭</span>${R.selfTitle}</h3>
        <div class="kw"><span>${info.n}</span><span>${info.t}</span></div>
        <p>${info.d}</p>
      </div>

      <div class="card">
        <h3><span class="ico">☀️</span>${F(R.todayTitle, { m: now.getMonth() + 1, d: now.getDate() })}</h3>
        <div class="tagline" style="margin-bottom:12px">
          <span>${F(R.todayIljin, { gz: s.todayGanZhi, el: el(GAN_EL[s.todayGanZhi.charAt(0)]).n })}</span>
          <span>${L.saju.rel[s.rel] || ""}</span>
          <span>${F(R.todayScore, { score: s.score })}</span>
        </div>
        <p>${L.saju.today[s.rel] || ""}</p>
        <div class="gauges" style="margin-top:16px">
          <div class="gauge"><span>💗 ${R.love}</span><div class="bar"><i data-w="${s.love}"></i></div><em>${s.love}</em></div>
          <div class="gauge"><span>🪙 ${R.money}</span><div class="bar"><i data-w="${s.money}"></i></div><em>${s.money}</em></div>
          <div class="gauge"><span>📚 ${R.work}</span><div class="bar"><i data-w="${s.work}"></i></div><em>${s.work}</em></div>
        </div>
      </div>

      <div class="card">
        <h3><span class="ico">🍀</span>${R.luckyTitle}</h3>
        <div class="lucky">
          <div><b>${R.luckyColor}</b><span>${L.saju.lucky.colors[s.luckyColor].n}</span></div>
          <div><b>${R.luckyNum}</b><span>${s.luckyNum}</span></div>
          <div><b>${R.luckyDir}</b><span>${L.saju.lucky.directions[s.luckyDir]}</span></div>
          <div><b>${R.luckyTime}</b><span>${L.saju.lucky.times[s.luckyTime]}</span></div>
        </div>
      </div>

      <div style="margin-top:14px">
        <div class="btn-row">
          <button class="btn btn-primary" id="share-saju" type="button">${L.tarot.shareSajuBtn}</button>
          <button class="btn btn-soft" id="copy-saju" type="button">${L.tarot.copy}</button>
        </div>
      </div>
    `;

    requestAnimationFrame(() => {
      $$("#saju-result .elbar .t > i").forEach((i) => (i.style.width = i.dataset.w + "%"));
      $$("#saju-result .gauge .bar > i").forEach((i) => (i.style.width = i.dataset.w + "%"));
    });

    const txt = F(R.shareTpl, {
      name: name ? F(R.shareNameTpl, { name }) : "",
      date: I.dateLabel(new Date()),
      gan: info.n,
      gz: s.todayGanZhi,
      score: s.score,
      text: L.saju.today[s.rel] || "",
      color: L.saju.lucky.colors[s.luckyColor].n,
      num: s.luckyNum,
      dir: L.saju.lucky.directions[s.luckyDir],
    });
    $("#share-saju").addEventListener("click", () =>
      share({ title: L.tarot.shareSajuTitle, text: txt, url: location.origin + location.pathname })
    );
    $("#copy-saju").addEventListener("click", () => copy(txt));

    // 유료 심화 리포트 (대운·세운·분야별 상세·개운법)
    if (window.Pro) window.Pro.attachSaju(s);

    if (!silent) $("#saju-result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const saju = { last: null };

  /* ---------- 언어 변경 시 화면 다시 그리기 ---------- */
  function onLangChange() {
    buildSelects(true);
    const btn = $("#draw-btn");
    if (btn) btn.textContent = tarot.done ? T("ui.tBtnAgain") : T("ui.tBtn");
    if (tarot.done && tarot.cards.length) {
      // 카드 앞면의 이름도 새 언어로 다시 그린다
      tarot.cards.forEach((p, i) => {
        const face = $(`[data-front="${i}"]`);
        if (face) face.innerHTML = CardArt.cardFace(Object.assign({}, p.card, { name: cardText(p).name, rev: p.rev }));
      });
      const slots = $$("#spread-row .slot-label");
      POS().forEach((p, i) => {
        if (slots[i]) slots[i].innerHTML = `${p.k}<b>${p.d}</b>`;
      });
      renderTarotResult();
    }
    if (saju.last) renderSaju(true);
    if (window.Pro && window.Pro.refresh) window.Pro.refresh();
    I.syncHeight();
  }

  /* ================= BOOT ================= */
  function boot() {
    renderSlots();
    $("#draw-btn").addEventListener("click", drawCards);
    $$(".tab").forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));

    $$("#cal-seg button").forEach((b) =>
      b.addEventListener("click", () => {
        $$("#cal-seg button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        $("#leap-wrap").style.display = b.dataset.cal === "lunar" ? "block" : "none";
        if (window.ceptallSyncHeight) window.ceptallSyncHeight();
      })
    );

    $$("#gender-seg button").forEach((b) =>
      b.addEventListener("click", () => {
        $$("#gender-seg button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        if (window.ceptallSyncHeight) window.ceptallSyncHeight();
      })
    );

    buildSelects(false);
    $("#saju-btn").addEventListener("click", renderSaju);

    const qs = new URLSearchParams(location.search);
    const tab = qs.get("tab");

    // 운영자 검수용: ?preview=pro 이면 데모 결과까지 바로 그려 잠금 해제 화면을 확인할 수 있게 한다
    // (?preview=pro&demo=0 으로 끌 수 있다. 데모 값은 예시(김럭키 / 1996-05-15)만 사용)
    if (qs.get("preview") === "pro" && qs.get("demo") !== "0") {
      renderSaju(true);
      drawCards(true);
    } else if (tab === "saju") {
      switchTab("saju");
    } else if (!tab) {
      /* 결제 복귀·새로고침 뒤 마지막 결과(사주 입력값·뽑은 카드) 복원 */
      restoreSaved();
    }

    I.onChange(onLangChange);
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
