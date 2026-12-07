/* =========================================================
   타로 & 만세력 사주 — app
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const POS = [
    { k: "마음", d: "지금 내 안의 마음" },
    { k: "흐름", d: "눈앞의 흐름" },
    { k: "결과", d: "앞으로의 결과" },
  ];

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
      toast("링크를 복사했어요");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast("링크를 복사했어요");
      } catch (err) {
        toast("복사가 안 돼요");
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

  /* ================= TAB ================= */
  function switchTab(name) {
    $$(".tab").forEach((t) => t.classList.toggle("on", t.dataset.tab === name));
    $("#tab-tarot").classList.toggle("hidden", name !== "tarot");
    $("#tab-saju").classList.toggle("hidden", name !== "saju");
    window.scrollTo(0, 0);
    if (window.ceptallSyncHeight) setTimeout(function () { try { window.ceptallSyncHeight(); } catch (e) {} }, 40);
  }

  /* ================= TAROT ================= */
  const tarot = { cards: [], busy: false };

  function renderSlots() {
    $("#spread-row").innerHTML = POS.map(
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

    // front faces
    picked.forEach((p, i) => {
      const el = $(`[data-front="${i}"]`);
      el.innerHTML = CardArt.cardFace(Object.assign({}, p.card, { rev: p.rev }));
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
      $("#draw-btn").textContent = "다시 뽑기";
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
    if (v >= 80) return "아주 좋음";
    if (v >= 66) return "좋음";
    if (v >= 50) return "무난";
    if (v >= 36) return "주의";
    return "조심";
  }

  function renderTarotResult() {
    const list = tarot.cards;
    const last = list[2];
    const lc = last.rev ? last.card.rev : last.card.up;
    const domains = [
      { k: "love", n: "연애운", ico: "💗" },
      { k: "money", n: "금전운", ico: "🪙" },
      { k: "work", n: "직장·학업운", ico: "📚" },
      { k: "general", n: "종합운", ico: "✨" },
    ];
    const scores = {
      love: domainScore("love"),
      money: domainScore("money"),
      work: domainScore("work"),
    };
    scores.general = Math.round((scores.love + scores.money + scores.work) / 3);

    $("#tarot-result").innerHTML = `
      <div class="section-title">오늘의 리딩</div>
      <div class="card">
        <h3><span class="ico">✨</span>${last.card.name} · ${last.rev ? "역방향" : "정방향"}</h3>
        <p>${lc.general}</p>
      </div>

      <div class="card">
        <h3><span class="ico">📊</span>운세 밸런스</h3>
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
        <h3><span class="ico">💗</span>연애운</h3>
        <p>${lc.love}</p>
      </div>
      <div class="card">
        <h3><span class="ico">🪙</span>금전운</h3>
        <p>${lc.money}</p>
      </div>
      <div class="card">
        <h3><span class="ico">📚</span>직장·학업운</h3>
        <p>${lc.work}</p>
      </div>

      <div class="section-title">세 장의 카드</div>
      ${list
        .map((c, i) => {
          const txt = c.rev ? c.card.rev : c.card.up;
          return `<div class="card">
            <h3><span class="ico">${i === 0 ? "🌙" : i === 1 ? "🌊" : "⭐"}</span>${POS[i].k} · ${c.card.name} ${c.rev ? "(역방향)" : ""}</h3>
            <div class="kw">${c.card.kw.map((k) => `<span>${k}</span>`).join("")}</div>
            <p>${txt.general}</p>
          </div>`;
        })
        .join("")}

      <div class="card">
        <h3><span class="ico">🔮</span>오늘의 한 줄</h3>
        <p>${summaryLine(scores)}</p>
      </div>

      <div style="margin-top:14px">
        <div class="btn-row">
          <button class="btn btn-primary" id="share-tarot" type="button">결과 공유하기</button>
          <button class="btn btn-soft" id="copy-tarot" type="button">링크 복사</button>
        </div>
      </div>
    `;

    requestAnimationFrame(() => {
      $$("#tarot-result .gauge .bar > i").forEach((i) => (i.style.width = i.dataset.w + "%"));
    });

    const shareText = `오늘의 타로 (${new Date().toLocaleDateString("ko-KR")})\n${list
      .map((c, i) => `${POS[i].k}: ${c.card.name}${c.rev ? " 역방향" : ""}`)
      .join(" · ")}\n연애 ${scores.love} · 금전 ${scores.money} · 직장 ${scores.work}\n${lc.general}`;

    $("#share-tarot").addEventListener("click", () =>
      share({ title: "오늘의 타로", text: shareText, url: location.origin + location.pathname })
    );
    $("#copy-tarot").addEventListener("click", () => copy(shareText + "\n" + location.origin + location.pathname));

    // 유료 심화 리딩 (추가 2장 + 종합 행동 조언)
    if (window.Pro) window.Pro.attachTarot(list, scores);
  }

  function summaryLine(s) {
    const best = Object.entries(s)
      .filter(([k]) => k !== "general")
      .sort((a, b) => b[1] - a[1])[0];
    const worst = Object.entries(s)
      .filter(([k]) => k !== "general")
      .sort((a, b) => a[1] - b[1])[0];
    const map = { love: "연애", money: "금전", work: "직장·학업" };
    if (s.general >= 70)
      return `${map[best[0]]} 쪽 기운이 특히 좋아요. 오늘은 미뤄둔 일을 하나 꺼내보면 좋겠습니다. ${map[worst[0]]} 쪽은 조금 천천히 가도 괜찮아요.`;
    if (s.general >= 50)
      return `전체적으로 무난한 흐름이에요. ${map[best[0]]}에서 작은 성과가 있고, ${map[worst[0]]} 쪽은 확인을 한 번 더 하면 안전합니다.`;
    return `오늘은 속도를 줄이는 게 좋아요. ${map[worst[0]]} 쪽에서 특히 서두르지 마세요. ${map[best[0]]}의 작은 기회만 놓치지 않으면 충분합니다.`;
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
  const el = (k) => ELEMENT_INFO[k];
  const ZODIAC = { 鼠: "쥐", 牛: "소", 虎: "호랑이", 兔: "토끼", 龍: "용", 龙: "용", 蛇: "뱀", 馬: "말", 马: "말", 羊: "양", 猴: "원숭이", 雞: "닭", 鸡: "닭", 狗: "개", 豬: "돼지", 猪: "돼지" };
  const XZ = { 白羊: "양자리", 金牛: "황소자리", 双子: "쌍둥이자리", 巨蟹: "게자리", 狮子: "사자자리", 处女: "처녀자리", 天秤: "천칭자리", 天蝎: "전갈자리", 射手: "사수자리", 摩羯: "염소자리", 水瓶: "물병자리", 双鱼: "물고기자리" };
  const CONTROLS = { wood: "earth", earth: "water", water: "fire", fire: "metal", metal: "wood" };

  function relWord(a, b) {
    // a: 내 오행, b: 오늘 오행
    if (!a || !b) return { t: "same", label: "무난" };
    if (a === b) return { t: "same", label: "같은 기운" };
    if (FLOW[(FLOW.indexOf(b) + 1) % 5] === a) return { t: "saeng", label: "나를 살리는 기운" }; // b가 a를 생
    if (FLOW[(FLOW.indexOf(a) + 1) % 5] === b) return { t: "seol", label: "기운을 나눠주는 날" }; // a가 b를 생
    if (CONTROLS[a] === b) return { t: "geuk", label: "내가 이끄는 날" };
    if (CONTROLS[b] === a) return { t: "pae", label: "눌리는 기운" };
    return { t: "same", label: "무난" };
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

  function buildSelects() {
    const y = $("#sel-year"), m = $("#sel-month"), d = $("#sel-day"), h = $("#sel-hour");
    const now = new Date().getFullYear();
    let html = "";
    for (let i = now; i >= 1925; i--) html += `<option value="${i}">${i}년</option>`;
    y.innerHTML = html;
    y.value = 1996;
    m.innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}월</option>`).join("");
    m.value = 5;
    fillDays();
    d.value = 15;
    d.addEventListener("change", fillDays);
    m.addEventListener("change", fillDays);
    y.addEventListener("change", fillDays);
    h.innerHTML =
      `<option value="unknown">모름</option>` +
      Array.from({ length: 24 }, (_, i) => `<option value="${i}">${String(i).padStart(2, "0")}:00 ~ ${String(i).padStart(2, "0")}:59</option>`).join("");
    h.value = "unknown";
  }

  function fillDays() {
    const y = +$("#sel-year").value, m = +$("#sel-month").value;
    const dim = new Date(y, m, 0).getDate();
    const d = $("#sel-day");
    const cur = +d.value || 1;
    d.innerHTML = Array.from({ length: dim }, (_, i) => `<option value="${i + 1}">${i + 1}일</option>`).join("");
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
      lunar = Lunar.fromYmdHms(y, leap ? -m : m, d, hour, 0, 0);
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
    const info = DAY_GAN[dayGan] || { n: dayGan, t: "", d: "" };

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
    const pick = (arr) => arr[Math.floor(r() * arr.length)];
    const luckyColor = pick(LUCKY.colors);
    const luckyNum = pick(LUCKY.numbers);
    const luckyDir = pick(LUCKY.directions);
    const luckyTime = pick(LUCKY.times);

    const baseScore = { saeng: 86, same: 72, seol: 58, geuk: 66, pae: 42 }[rel.t] || 65;
    const score = clamp(baseScore + Math.floor(r() * 10) - 4, 20, 96);

    const todayText = {
      saeng: "오늘은 나를 도와주는 기운이 들어와요. 미뤄둔 일을 시작하기 좋고, 도움을 청하면 흔쾌히 응해줄 사람이 있어요.",
      same: "오늘은 내 기운이 그대로 이어지는 날. 무리하지 않으면 안정적으로 흘러가요. 같은 자리에서 한 걸음만 더.",
      seol: "기운을 밖으로 나눠주는 날이라 바쁘고 소모가 있어요. 중요한 결정은 오전에, 저녁엔 일찍 쉬세요.",
      geuk: "내가 흐름을 이끄는 날이에요. 추진하면 풀리지만, 말이 세지지 않도록 조심하세요.",
      pae: "눌리는 기운이 있어요. 큰 결정보다 정리와 점검이 좋아요. 말 한마디를 아끼면 손해가 줄어요.",
    }[rel.t];

    // 오늘의 세부 운
    const r2 = rng(hash(`${seed}-detail`));
    const domain = (base, lo, hi) => clamp(base + Math.floor(r2() * (hi - lo)) - Math.floor((hi - lo) / 2), 15, 98);
    const love = domain(score, -12, 14);
    const money = domain(score, -16, 10);
    const work = domain(score, -8, 16);

    return {
      lunar, solar, ec, pillars, pct, cnt, total, info, dayGan,
      todayGanZhi, rel, score, todayText, luckyColor, luckyNum, luckyDir, luckyTime,
      love, money, work, knowTime, cal, leap, y, m, d, gender,
    };
  }

  function renderSaju(silent) {
    let s;
    try {
      s = calcSaju();
    } catch (e) {
      console.error(e);
      toast("날짜를 확인해 주세요 (음력 윤달 여부 포함)");
      return;
    }
    const name = ($("#inp-name").value || "").trim();
    s.name = name;
    const p = s.pillars;
    const pillarHtml = p
      .map(
        (x) => `<div class="pillar ${x.pos === "일" ? "me" : ""}">
          <div class="pos">${x.pos}주</div>
          ${
            x.known
              ? `<span class="ch top">${x.gan}</span><span class="ch bot">${x.zhi}</span>
                 <div class="el">${el(GAN_EL[x.gan]).n}·${el(ZHI_EL[x.zhi]).n}</div>`
              : `<span class="ch top" style="color:#5d5670">?</span><span class="ch bot" style="color:#4b4560">?</span><div class="el">시간 모름</div>`
          }
        </div>`
      )
      .join("");

    const elems = ["wood", "fire", "earth", "metal", "water"];
    const strongest = elems.slice().sort((a, b) => s.pct[b] - s.pct[a])[0];
    const weakest = elems.slice().sort((a, b) => s.pct[a] - s.pct[b])[0];

    $("#saju-result").innerHTML = `
      <div class="section-title">사주팔자</div>
      <div class="card">
        <h3><span class="ico">🀄</span>${name ? name + " 님의" : ""} 사주 ${s.knowTime ? "여덟 글자" : "여섯 글자"}</h3>
        <div class="pillars">${pillarHtml}</div>
        <div class="tagline">
          <span>${s.solar.getYear()}년 ${s.solar.getMonth()}월 ${s.solar.getDay()}일 (양력)</span>
          <span>음력 ${Math.abs(s.lunar.getMonth())}월 ${s.lunar.getDay()}일${s.lunar.getMonth() < 0 ? " (윤달)" : ""}</span>
          <span>띠 ${ZODIAC[s.lunar.getYearShengXiao()] || s.lunar.getYearShengXiao()}</span>
          <span>별자리 ${XZ[s.solar.getXingZuo()] || s.solar.getXingZuo()}</span>
        </div>
        <p style="margin-top:12px;font-size:12px;color:var(--muted)">
          ${p.filter((x) => x.known).map((x) => `${x.pos}주 ${x.gan}${x.zhi}(${x.na})`).join(" · ")}
        </p>
      </div>

      <div class="card">
        <h3><span class="ico">🌿</span>오행 비율</h3>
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
        <p style="margin-top:12px">${el(strongest).n}(${el(strongest).desc}) 기운이 강하고, ${el(
      weakest
    ).n}(${el(weakest).desc}) 기운이 약해요. ${s.pct[weakest] === 0 ? `${el(weakest).n} 기운을 의식적으로 채워주면 균형이 잡혀요.` : `부족한 기운은 생활 습관으로 보완할 수 있어요.`}</p>
      </div>

      <div class="card">
        <h3><span class="ico">🧭</span>일간 · 나의 본질</h3>
        <div class="kw"><span>${s.info.n}</span><span>${s.info.t}</span></div>
        <p>${s.info.d}</p>
      </div>

      <div class="card">
        <h3><span class="ico">☀️</span>오늘의 운세 · ${new Date().getMonth() + 1}월 ${new Date().getDate()}일</h3>
        <div class="tagline" style="margin-bottom:12px">
          <span>오늘 일진 ${s.todayGanZhi} (${el(GAN_EL[s.todayGanZhi.charAt(0)]).n})</span>
          <span>${s.rel.label}</span>
          <span>오늘의 기운 ${s.score}점</span>
        </div>
        <p>${s.todayText}</p>
        <div class="gauges" style="margin-top:16px">
          <div class="gauge"><span>💗 연애</span><div class="bar"><i data-w="${s.love}"></i></div><em>${s.love}</em></div>
          <div class="gauge"><span>🪙 금전</span><div class="bar"><i data-w="${s.money}"></i></div><em>${s.money}</em></div>
          <div class="gauge"><span>📚 일·학업</span><div class="bar"><i data-w="${s.work}"></i></div><em>${s.work}</em></div>
        </div>
      </div>

      <div class="card">
        <h3><span class="ico">🍀</span>오늘의 행운 포인트</h3>
        <div class="lucky">
          <div><b>행운의 컬러</b><span>${s.luckyColor.n}</span></div>
          <div><b>행운의 숫자</b><span>${s.luckyNum}</span></div>
          <div><b>행운의 방향</b><span>${s.luckyDir}</span></div>
          <div><b>좋은 시간</b><span>${s.luckyTime}</span></div>
        </div>
      </div>

      <div style="margin-top:14px">
        <div class="btn-row">
          <button class="btn btn-primary" id="share-saju" type="button">오늘 운세 공유</button>
          <button class="btn btn-soft" id="copy-saju" type="button">링크 복사</button>
        </div>
      </div>
    `;

    requestAnimationFrame(() => {
      $$("#saju-result .elbar .t > i").forEach((i) => (i.style.width = i.dataset.w + "%"));
      $$("#saju-result .gauge .bar > i").forEach((i) => (i.style.width = i.dataset.w + "%"));
    });

    const txt = `${name ? name + " 님의 " : ""}오늘의 운세 (${new Date().toLocaleDateString("ko-KR")})\n일간 ${s.info.n} · 오늘 일진 ${s.todayGanZhi}\n오늘의 기운 ${s.score}점 — ${s.todayText}\n행운: ${s.luckyColor.n} / ${s.luckyNum} / ${s.luckyDir}`;
    $("#share-saju").addEventListener("click", () =>
      share({ title: "오늘의 운세", text: txt, url: location.origin + location.pathname })
    );
    $("#copy-saju").addEventListener("click", () => copy(txt));

    // 유료 심화 리포트 (대운·세운·분야별 상세·개운법)
    if (window.Pro) window.Pro.attachSaju(s);

    if (!silent) $("#saju-result").scrollIntoView({ behavior: "smooth", block: "start" });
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
      })
    );

    $$("#gender-seg button").forEach((b) =>
      b.addEventListener("click", () => {
        $$("#gender-seg button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        if (window.ceptallSyncHeight) window.ceptallSyncHeight();
      })
    );

    buildSelects();
    $("#saju-btn").addEventListener("click", renderSaju);

    const qs = new URLSearchParams(location.search);
    const tab = qs.get("tab");

    // 운영자 검수용: ?preview=pro 이면 데모 결과까지 바로 그려 잠금 해제 화면을 확인할 수 있게 한다
    // (?preview=pro&demo=0 으로 끌 수 있다. 데모 값은 예시(김럭키 / 1996-05-15)만 사용)
    if (qs.get("preview") === "pro" && qs.get("demo") !== "0") {
      renderSaju(true);
      drawCards(true);
    }

    if (tab === "saju") switchTab("saju");
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
