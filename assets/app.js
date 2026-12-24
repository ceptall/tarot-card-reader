/* =========================================================
   타로 카드 리딩 — app (다국어 KO/EN/JA/ES/ZH)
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
  function labRestoreAllowed() {
    try {
      const q = new URLSearchParams(location.search);
      if (q.get("payapp_order") && q.get("payapp_token")) return true;
      const cfg = window.PAYPAL_CONFIG || {};
      if (sessionStorage.getItem("ceptall_payapp_pending_" + (cfg.appId || "tarot"))) return true;
      const keys = [cfg.storageKey].concat(cfg.legacyStorageKeys || [], cfg.legacyStorageKey ? [cfg.legacyStorageKey] : []);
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
  function restoreSaved() {
    if (!labRestoreAllowed()) return false;
    let st;
    try { st = JSON.parse(localStorage.getItem(LAB_STATE_KEY) || "null"); } catch (e) { return false; }
    if (!st || st.tab !== "tarot") return false;
    if (st.at && Date.now() - st.at > LAB_STATE_TTL) return false;
    if (!Array.isArray(st.cards) || !st.cards.length) return false;
    const picked = [];
    st.cards.forEach(function (c) {
      const card = (window.CARDS || []).find(function (x) { return x.id === c.id; });
      if (card) picked.push({ card: card, rev: !!c.rev });
    });
    if (!picked.length) return false;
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

  /* ---------- 카드 문구 헬퍼 ---------- */
  function cardText(c) { return I.card(c.card) || {}; }
  function sideText(c) {
    const tx = cardText(c);
    return (c.rev ? tx.rev : tx.up) || {};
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

  /* ---------- 언어 변경 시 화면 다시 그리기 ---------- */
  function onLangChange() {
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
    if (window.Pro && window.Pro.refresh) window.Pro.refresh();
    I.syncHeight();
  }

  /* ================= BOOT ================= */
  function boot() {
    renderSlots();
    $("#draw-btn").addEventListener("click", drawCards);

    const qs = new URLSearchParams(location.search);

    // 운영자 검수용: ?preview=pro 이면 데모 카드 결과를 바로 그려 확인할 수 있게 한다
    // (?preview=pro&demo=0 으로 끌 수 있다. 데모 값은 예시만 사용)
    if (qs.get("preview") === "pro" && qs.get("demo") !== "0") {
      drawCards(true);
    } else {
      /* 결제 복귀·새로고침 뒤 마지막 결과(뽑은 카드) 복원 */
      restoreSaved();
    }

    I.onChange(onLangChange);
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
