/* =========================================================
   다국어 코어 (KO / EN / JA / ES / ZH)
   · 감지 순서: ?lang= → localStorage → navigator.language → en
   · 카드·사주 계산 결과는 '키'로 두고, 화면에 그릴 때 이 팩에서 문구를 꺼내 쓴다.
   ========================================================= */
(function (window, document) {
  "use strict";

  var LANGS = ["ko", "en", "ja", "es", "zh"];
  var STORE_KEY = "ceptall_lang";
  var LEGACY_KEY = "ceptall_lang_v1";
  var packs = window.CEP_PACKS || {};

  function normalize(code) {
    var c = String(code || "").toLowerCase().replace(/_/g, "-");
    if (!c) return "";
    if (c.indexOf("zh") === 0) return "zh";
    if (c.indexOf("ko") === 0) return "ko";
    if (c.indexOf("ja") === 0) return "ja";
    if (c.indexOf("es") === 0) return "es";
    if (c.indexOf("en") === 0) return "en";
    return "";
  }
  function fromQuery() {
    try { return normalize(new URLSearchParams(window.location.search).get("lang")); } catch (e) { return ""; }
  }
  function fromStore() {
    try {
      var v = normalize(window.localStorage.getItem(STORE_KEY));
      if (v) return v;
      // 이전 버전 키에서 한 번 옮겨온다 (다른 ceptall 앱과 같은 키를 쓴다)
      var old = normalize(window.localStorage.getItem(LEGACY_KEY));
      if (old) {
        window.localStorage.setItem(STORE_KEY, old);
        window.localStorage.removeItem(LEGACY_KEY);
        return old;
      }
      return "";
    } catch (e) { return ""; }
  }
  function fromBrowser() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || navigator.userLanguage || ""];
    for (var i = 0; i < list.length; i++) {
      var n = normalize(list[i]);
      if (n) return n;
    }
    return "";
  }

  var lang = fromQuery() || fromStore() || fromBrowser() || "en";
  if (LANGS.indexOf(lang) < 0) lang = "en";

  function packOf(code) {
    return packs[code] || null;
  }
  function pack() {
    return packOf(lang) || packOf("ko") || {};
  }

  /* ---------- 한국어 조사 처리 ---------- */
  function hasBatchim(word) {
    var w = String(word == null ? "" : word).replace(/[\s)\]}>'"]+$/, "");
    if (!w) return false;
    var c = w.charCodeAt(w.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return /[0-9lmnpqrstxz]$/i.test(w) ? true : false;
    return (c - 0xac00) % 28 !== 0;
  }
  var PARTICLES = {
    ro: function (w) { return w + (hasBatchim(w) && !/[lr]$/.test(w) ? "으로" : "로"); },
    eun: function (w) { return w + (hasBatchim(w) ? "은" : "는"); },
    iga: function (w) { return w + (hasBatchim(w) ? "이" : "가"); },
    ul: function (w) { return w + (hasBatchim(w) ? "을" : "를"); },
    wa: function (w) { return w + (hasBatchim(w) ? "과" : "와"); },
    gwa: function (w) { return w + (hasBatchim(w) ? "과" : "와"); }
  };

  var PATH_RE = /\{([a-zA-Z0-9_]+)(?::([a-z]+))?\}/g;

  function fmt(tpl, vars) {
    if (tpl == null) return "";
    if (typeof tpl !== "string") return tpl;
    if (!vars) return tpl;
    return tpl.replace(PATH_RE, function (m, key, fn) {
      var v = vars[key];
      if (v == null) v = "";
      v = String(v);
      if (fn && PARTICLES[fn]) return PARTICLES[fn](v);
      return v;
    });
  }

  function walk(obj, path) {
    var parts = String(path || "").split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== "object") return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function t(path, vars) {
    var v = walk(pack(), path);
    if (v === undefined) v = walk(packOf("en") || {}, path);
    if (v === undefined) v = walk(packOf("ko") || {}, path);
    if (v === undefined) return "";
    return fmt(v, vars);
  }

  /* ---------- 타로 카드 문구 ---------- */
  function baseCard(id) {
    var list = window.CARDS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function card(c) {
    if (!c) return null;
    var id = c.id || (c.card && c.card.id);
    var base = baseCard(id) || c;
    var tr = (pack().cards && pack().cards[id]) || null;
    if (!tr) {
      return {
        name: base.name, kw: base.kw, up: base.up, rev: base.rev,
        advice: base.advice, obstacle: base.obstacle, hint: base.hint,
        timing: base.timing, luck: base.luck
      };
    }
    return {
      name: tr.name || base.name,
      kw: tr.kw || base.kw,
      up: Object.assign({}, base.up, tr.up || {}),
      rev: Object.assign({}, base.rev, tr.rev || {}),
      advice: tr.advice || base.advice,
      obstacle: tr.obstacle || base.obstacle,
      hint: tr.hint || base.hint,
      timing: tr.timing || base.timing,
      luck: tr.luck || base.luck
    };
  }

  function locale() {
    var m = pack().meta || {};
    return m.locale || "en-US";
  }
  function dateLabel(d) {
    try {
      return (d || new Date()).toLocaleDateString(locale(), { year: "numeric", month: "short", day: "numeric" });
    } catch (e) {
      return String(d || "");
    }
  }

  /* ---------- 화면 적용 ---------- */
  function apply(root) {
    var scope = root || document;
    var m = pack().meta || {};
    document.documentElement.setAttribute("lang", m.htmlLang || lang);
    document.documentElement.setAttribute("data-lang", lang);

    try {
      var ti = t("ui.title");
      if (ti) document.title = ti;
      var setMeta = function (sel, attr, val) {
        var el = document.querySelector(sel);
        if (el && val) el.setAttribute(attr, val);
      };
      setMeta('meta[name="description"]', "content", t("ui.desc"));
      setMeta('meta[property="og:title"]', "content", t("ui.ogTitle"));
      setMeta('meta[property="og:description"]', "content", t("ui.ogDesc"));
      setMeta('meta[property="og:site_name"]', "content", t("ui.ogSite"));
      setMeta('meta[name="twitter:title"]', "content", t("ui.twTitle"));
      setMeta('meta[name="twitter:description"]', "content", t("ui.twDesc"));
    } catch (e) {}

    var each = function (sel, fn) { Array.prototype.forEach.call(scope.querySelectorAll(sel), fn); };
    each("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    each("[data-i18n-html]", function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    each("[data-i18n-ph]", function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    each("[data-i18n-aria]", function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    each("[data-i18n-title]", function (el) { el.setAttribute("title", t(el.getAttribute("data-i18n-title"))); });

    syncSelect();
    syncHeight();
  }

  function syncSelect() {
    var sel = document.getElementById("lang-select");
    if (!sel) return;
    if (sel.value !== lang) sel.value = lang;
    var label = t("ui.ariaLang") || "Language";
    if (sel.getAttribute("aria-label") !== label) sel.setAttribute("aria-label", label);
  }

  function escapeAttr(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function syncHeight() {
    if (typeof window.ceptallSyncHeight === "function") {
      try { window.ceptallSyncHeight(); } catch (e) {}
      setTimeout(function () { try { window.ceptallSyncHeight(); } catch (e) {} }, 120);
      setTimeout(function () { try { window.ceptallSyncHeight(); } catch (e) {} }, 600);
    }
  }

  function buildSwitch() {
    var host = document.getElementById("lang-switch");
    if (!host || host.getAttribute("data-ready") === "1") return;
    var opts = LANGS.map(function (code) {
      var p = packOf(code);
      var name = (p && p.meta && p.meta.name) || code.toUpperCase();
      return '<option value="' + code + '"' + (code === lang ? " selected" : "") + ">" + name + "</option>";
    }).join("");
    host.className = "lang-pick";
    host.innerHTML =
      '<span class="lang-globe" aria-hidden="true">🌐</span>' +
      '<select id="lang-select" aria-label="' + escapeAttr(t("ui.ariaLang") || "Language") + '">' + opts + "</select>" +
      '<span class="lang-caret" aria-hidden="true">▾</span>';
    host.setAttribute("data-ready", "1");
    var sel = host.querySelector("select");
    sel.addEventListener("change", function () {
      setLanguage(sel.value, "user");
    });
  }

  var listeners = [];
  function onChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }
  function fire() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](lang); } catch (e) { if (window.console) console.error(e); }
    }
    try {
      document.dispatchEvent(new CustomEvent("ceptall:lang", { detail: { lang: lang } }));
    } catch (e) {}
  }

  function setLanguage(next, reason) {
    var n = normalize(next);
    if (LANGS.indexOf(n) < 0) return;
    if (n === lang && reason !== "boot") return;
    lang = n;
    try { window.localStorage.setItem(STORE_KEY, n); } catch (e) {}
    // 주소의 lang 파라미터도 맞춰 준다 (공유·새로고침에 같은 언어가 유지되도록)
    try {
      var u = new URL(window.location.href);
      if (u.searchParams.get("lang") !== n) {
        u.searchParams.set("lang", n);
        window.history.replaceState({}, "", u.pathname + u.search + u.hash);
      }
    } catch (e) {}
    apply();
    fire();
  }

  window.I18N = {
    langs: LANGS,
    get lang() { return lang; },
    pack: pack,
    t: t,
    fmt: fmt,
    card: card,
    locale: locale,
    dateLabel: dateLabel,
    apply: apply,
    onChange: onChange,
    set: setLanguage,
    syncHeight: syncHeight,
    buildSwitch: buildSwitch,
    hasBatchim: hasBatchim
  };

  // 감지된 언어를 바로 저장한다 (첫 접속 언어는 방문 내내 유지)
  try {
    if (!fromStore()) window.localStorage.setItem(STORE_KEY, lang);
  } catch (e) {}

  function boot() {
    buildSwitch();
    apply();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
