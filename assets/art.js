/* =========================================================
   타로 카드 아트 (자체 제작 SVG) — 22 메이저 아르카나
   ========================================================= */
(function (global) {
  "use strict";
  let uid = 0;

  const GOLD = "#d9b878";
  const GOLD_SOFT = "#f0d9a8";
  const VIOLET = "#b79ce0";
  const INK = "#0f0d1c";

  /* 100x100 좌표계의 상징 */
  const SYMBOLS = {
    fool: `
      <path d="M10 86h34l10-16" stroke="${GOLD}" stroke-width="2.4" fill="none"/>
      <circle cx="70" cy="26" r="11" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <g stroke="${GOLD_SOFT}" stroke-width="2"><path d="M70 8v6M70 38v6M52 26h6M82 26h6M57 13l4 4M83 39l-4-4M83 13l-4 4M57 39l4-4"/></g>
      <circle cx="52" cy="52" r="6" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M52 58v18l-6 8M52 76l6 8" stroke="${GOLD}" stroke-width="2.4" fill="none"/>
      <path d="M58 62l10-4" stroke="${GOLD}" stroke-width="2.2"/>
      <circle cx="34" cy="46" r="5" fill="none" stroke="${VIOLET}" stroke-width="2"/>`,
    magician: `
      <circle cx="34" cy="40" r="9" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <circle cx="58" cy="40" r="9" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <path d="M10 74h80" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M50 70V22" stroke="${GOLD}" stroke-width="2.6"/>
      <path d="M50 22l6-10-12 4z" fill="${GOLD_SOFT}"/>
      <path d="M14 66l8-10M86 66l-8-10" stroke="${VIOLET}" stroke-width="2"/>
      <circle cx="20" cy="24" r="3" fill="${GOLD_SOFT}"/><circle cx="80" cy="30" r="2.4" fill="${GOLD_SOFT}"/>`,
    priestess: `
      <rect x="10" y="22" width="12" height="58" rx="4" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <rect x="78" y="22" width="12" height="58" rx="4" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M30 30c-8 10-8 26 0 36 8-10 8-26 0-36z" fill="${GOLD_SOFT}" opacity=".18"/>
      <path d="M64 28a16 16 0 1 0 0 30 13 13 0 1 1 0-30z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <path d="M22 80h56" stroke="${VIOLET}" stroke-width="2"/>
      <circle cx="50" cy="46" r="2.6" fill="${GOLD_SOFT}"/>`,
    empress: `
      <path d="M32 34l8-14 10 10 10-10 8 14z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <circle cx="40" cy="18" r="2.6" fill="${GOLD_SOFT}"/><circle cx="60" cy="18" r="2.6" fill="${GOLD_SOFT}"/>
      <path d="M50 34v44" stroke="${GOLD}" stroke-width="2.4"/>
      <g stroke="${GOLD}" stroke-width="2" fill="none">
        <path d="M38 46c6-6 12-2 12 6s-6 10-12 6"/><path d="M62 46c-6-6-12-2-12 6s6 10 12 6"/>
        <path d="M36 66c6-5 11-2 14 4M64 66c-6-5-11-2-14 4"/>
      </g>
      <path d="M26 82h48" stroke="${VIOLET}" stroke-width="2"/>`,
    emperor: `
      <rect x="26" y="34" width="48" height="44" rx="5" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <path d="M26 34l-6-12h12l4 12M74 34l6-12H68l-4 12" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M18 60c-6-8-2-16 6-16s12 8 6 16" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M82 60c6-8 2-16-6-16s-12 8-6 16" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M50 44v24M40 78h20" stroke="${VIOLET}" stroke-width="2"/>
      <circle cx="50" cy="56" r="3" fill="${GOLD_SOFT}"/>`,
    hierophant: `
      <path d="M50 20v60M34 34h32M38 50h24M30 82h40" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M50 14l4 8h-8z" fill="${GOLD_SOFT}"/>
      <circle cx="34" cy="70" r="6" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2"/>
      <circle cx="66" cy="70" r="6" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2"/>
      <path d="M34 76v6M66 76v6" stroke="${VIOLET}" stroke-width="2"/>`,
    lovers: `
      <circle cx="34" cy="40" r="8" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <circle cx="66" cy="40" r="8" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <path d="M34 48v28M66 48v28M26 58c-6 6-6 14 0 18M74 58c6 6 6 14 0 18" stroke="${GOLD}" stroke-width="2.2" fill="none"/>
      <path d="M50 16c4-6 12-4 12 3 0 6-12 12-12 12s-12-6-12-12c0-7 8-9 12-3z" fill="${GOLD_SOFT}" opacity=".85"/>
      <path d="M18 82h64" stroke="${VIOLET}" stroke-width="2"/>`,
    chariot: `
      <rect x="30" y="26" width="40" height="26" rx="6" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <g stroke="${GOLD_SOFT}" stroke-width="1.6"><path d="M38 34l4 4 4-4 4 4 4-4 4 4"/></g>
      <circle cx="50" cy="66" r="14" fill="none" stroke="${GOLD}" stroke-width="2.6"/>
      <g stroke="${GOLD}" stroke-width="2"><path d="M50 52v28M36 66h28M40 56l20 20M60 56L40 76"/></g>
      <path d="M18 78l8-8M82 78l-8-8" stroke="${VIOLET}" stroke-width="2"/>`,
    strength: `
      <path d="M38 24c0-5 5-8 8-4 3-4 9-1 8 4 0 4-8 8-8 8s-8-4-8-8z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2"/>
      <circle cx="50" cy="58" r="20" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
      <g stroke="${GOLD}" stroke-width="2"><path d="M50 38v-6M50 78v6M30 58h-6M70 58h6M36 44l-4-4M64 72l4 4M64 44l4-4M36 72l-4 4"/></g>
      <circle cx="43" cy="54" r="2.4" fill="${GOLD_SOFT}"/><circle cx="57" cy="54" r="2.4" fill="${GOLD_SOFT}"/>
      <path d="M44 64c4 4 8 4 12 0" stroke="${GOLD_SOFT}" stroke-width="2" fill="none"/>`,
    hermit: `
      <path d="M22 84l14-56" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M44 30l10-4 10 4v18l-10 4-10-4z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <path d="M54 40l3 4 4-8" stroke="${GOLD_SOFT}" stroke-width="1.8" fill="none"/>
      <path d="M50 52v22" stroke="${VIOLET}" stroke-width="2"/>
      <circle cx="76" cy="26" r="2.4" fill="${GOLD_SOFT}"/><circle cx="32" cy="22" r="1.8" fill="${GOLD_SOFT}"/>`,
    wheel: `
      <circle cx="50" cy="52" r="26" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.6"/>
      <circle cx="50" cy="52" r="8" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <g stroke="${GOLD}" stroke-width="2"><path d="M50 26v52M24 52h52M32 34l36 36M68 34L32 70"/></g>
      <circle cx="50" cy="16" r="3" fill="${VIOLET}"/><circle cx="50" cy="88" r="3" fill="${VIOLET}"/>`,
    justice: `
      <path d="M50 22v58M22 34h56" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M50 34l16-8v-4l-16 6-16-6v4z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2"/>
      <path d="M22 34l-8 14h16zM78 34l-8 14h16z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2"/>
      <path d="M14 48c2 6 14 6 16 0M70 48c2 6 14 6 16 0" fill="none" stroke="${GOLD}" stroke-width="2"/>
      <path d="M50 80h-8M50 80h8" stroke="${VIOLET}" stroke-width="2"/>`,
    hanged: `
      <path d="M18 18h64M50 18v22" stroke="${GOLD}" stroke-width="2.6"/>
      <circle cx="50" cy="54" r="7" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <path d="M50 61v16M50 66l-10 6M50 66l10 6M50 77l-8 10M50 77l8 10" stroke="${GOLD}" stroke-width="2.2"/>
      <circle cx="50" cy="54" r="14" fill="none" stroke="${VIOLET}" stroke-width="1.4" opacity=".7"/>`,
    death: `
      <circle cx="46" cy="42" r="18" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <circle cx="39" cy="40" r="4" fill="${GOLD}" opacity=".8"/><circle cx="53" cy="40" r="4" fill="${GOLD}" opacity=".8"/>
      <path d="M46 50v6M41 56h10" stroke="${GOLD_SOFT}" stroke-width="2"/>
      <path d="M72 26c14 18 10 40-4 52" stroke="${GOLD}" stroke-width="2.6" fill="none"/>
      <path d="M60 78l16-12" stroke="${GOLD}" stroke-width="3"/>
      <path d="M28 74c8-6 16-2 16 6" stroke="${VIOLET}" stroke-width="2" fill="none"/>`,
    temperance: `
      <path d="M26 30h20l-10 16z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2"/>
      <path d="M54 54h20l-10 16z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2"/>
      <path d="M36 30c0 14 14 14 14 24 0 8 8 8 14 8" stroke="${GOLD}" stroke-width="2.2" fill="none"/>
      <path d="M20 60c6-8 14-8 20 0M60 36c6-8 14-8 20 0" stroke="${VIOLET}" stroke-width="2" fill="none"/>
      <circle cx="50" cy="24" r="2.6" fill="${GOLD_SOFT}"/>`,
    devil: `
      <path d="M28 26c2-8 10-10 14-4M72 26c-2-8-10-10-14-4" stroke="${GOLD}" stroke-width="2.4" fill="none"/>
      <path d="M50 34l9 16-18 0 9 14-9 16 9-14-18 0z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2" transform="rotate(180 50 52)"/>
      <circle cx="50" cy="52" r="26" fill="none" stroke="${GOLD}" stroke-width="2" opacity=".5"/>
      <circle cx="30" cy="68" r="4" fill="none" stroke="${VIOLET}" stroke-width="2"/>
      <circle cx="70" cy="68" r="4" fill="none" stroke="${VIOLET}" stroke-width="2"/>`,
    tower: `
      <path d="M34 84V38h32v46z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <path d="M34 38l-6-8h10v-8h8v8h8v-8h8v8h8l-6 8" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M66 20l-10 14 8 2-12 16" stroke="${GOLD_SOFT}" stroke-width="2.6" fill="none"/>
      <path d="M42 58h6v8h-6zM56 66h6v8h-6z" fill="${VIOLET}" opacity=".55"/>
      <circle cx="26" cy="26" r="2.4" fill="${GOLD_SOFT}"/><circle cx="76" cy="44" r="2" fill="${GOLD_SOFT}"/>`,
    star: `
      <path d="M50 16l6 20 20 6-20 6-6 20-6-20-20-6 20-6z" fill="${GOLD_SOFT}" opacity=".9"/>
      <path d="M50 30l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="${INK}" opacity=".55"/>
      <path d="M18 74c8-6 16 6 24 0s16 6 24 0 16 6 24 0" stroke="${GOLD}" stroke-width="2.2" fill="none"/>
      <path d="M18 84c8-6 16 6 24 0s16 6 24 0 16 6 24 0" stroke="${VIOLET}" stroke-width="2" fill="none" opacity=".7"/>`,
    moon: `
      <path d="M62 20a22 22 0 1 0 0 44 17 17 0 1 1 0-44z" fill="${GOLD_SOFT}" opacity=".85"/>
      <path d="M18 78V56l6-6 6 6v22M70 78V58l5-5 5 5v20" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M38 84c4-10 20-10 24 0" stroke="${VIOLET}" stroke-width="2" fill="none"/>
      <circle cx="50" cy="52" r="2.4" fill="${GOLD_SOFT}"/><circle cx="38" cy="40" r="1.6" fill="${GOLD_SOFT}"/><circle cx="70" cy="34" r="1.6" fill="${GOLD_SOFT}"/>`,
    sun: `
      <circle cx="50" cy="42" r="16" fill="${GOLD_SOFT}" opacity=".85"/>
      <g stroke="${GOLD}" stroke-width="2.2"><path d="M50 14v8M50 62v8M22 42h8M70 42h8M30 22l6 6M70 22l-6 6M30 62l6-6M70 62l-6-6"/></g>
      <path d="M14 82c8-4 16 4 24 0s16 4 24 0 14 2 20-2" stroke="${GOLD}" stroke-width="2" fill="none"/>
      <circle cx="26" cy="72" r="4" fill="none" stroke="${VIOLET}" stroke-width="2"/><circle cx="74" cy="72" r="4" fill="none" stroke="${VIOLET}" stroke-width="2"/>`,
    judgement: `
      <path d="M20 40l40-14v16l-40 12z" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.2"/>
      <path d="M60 26l14-6v24l-14-4z" fill="${GOLD_SOFT}" opacity=".7"/>
      <g stroke="${GOLD}" stroke-width="1.8"><path d="M74 20l8-6M78 28l10 0M74 36l8 6"/></g>
      <circle cx="32" cy="70" r="6" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <circle cx="50" cy="74" r="6" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <circle cx="68" cy="70" r="6" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M32 63v-8M50 67v-8M68 63v-8" stroke="${VIOLET}" stroke-width="2"/>`,
    world: `
      <ellipse cx="50" cy="52" rx="24" ry="30" fill="none" stroke="${GOLD_SOFT}" stroke-width="2.4"/>
      <g stroke="${GOLD}" stroke-width="2"><ellipse cx="50" cy="52" rx="14" ry="30"/><path d="M26 52h48M32 36h36M32 68h36"/></g>
      <g stroke="${VIOLET}" stroke-width="1.8" fill="none">
        <path d="M26 26c-6 6-6 12 0 16M74 26c6 6 6 12 0 16M26 62c-6 6-6 12 0 16M74 62c6 6 6 12 0 16"/>
      </g>
      <circle cx="50" cy="14" r="2.6" fill="${GOLD_SOFT}"/><circle cx="50" cy="90" r="2.6" fill="${GOLD_SOFT}"/>`,
  };

  function cardBack() {
    const id = "cb" + ++uid;
    return `<svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
  <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2a2148"/><stop offset=".5" stop-color="#171129"/><stop offset="1" stop-color="#2d2350"/>
  </linearGradient>
</defs>
<rect width="200" height="320" rx="14" fill="url(#${id})"/>
<rect x="7" y="7" width="186" height="306" rx="12" fill="none" stroke="${GOLD}" stroke-width="1.2" opacity=".55"/>
<rect x="13" y="13" width="174" height="294" rx="9" fill="none" stroke="${GOLD}" stroke-width="0.7" opacity=".3"/>
<circle cx="100" cy="150" r="52" fill="none" stroke="${GOLD}" stroke-width="1" opacity=".45"/>
<circle cx="100" cy="150" r="40" fill="none" stroke="${GOLD}" stroke-width="0.7" opacity=".3"/>
<path d="M100 108l6 36 36 6-36 6-6 36-6-36-36-6 36-6z" fill="none" stroke="${GOLD_SOFT}" stroke-width="1.6" opacity=".9"/>
<circle cx="100" cy="150" r="5" fill="none" stroke="${GOLD_SOFT}" stroke-width="1.2" opacity=".8"/>
<g stroke="${GOLD}" stroke-width="0.6" opacity=".22">
  <path d="M22 48h156M22 252h156"/>
  <path d="M22 40c0 4 4 8 8 8M178 40c0 4-4 8-8 8M22 260c0-4 4-8 8-8M178 260c0-4-4-8-8-8"/>
  <path d="M0 0l40 40M200 320l-40-40M200 0l-40 40M0 320l40-40" />
</g>
<g stroke="${GOLD}" stroke-width="0.5" opacity=".14">
  <path d="M40 20l-20 20M200 300l-20 20M160 0l-20 20M20 320l20-20"/>
</g>
<g fill="${GOLD_SOFT}" opacity=".7">
  <circle cx="42" cy="84" r="1.4"/><circle cx="158" cy="96" r="1.2"/><circle cx="60" cy="230" r="1.2"/>
  <circle cx="146" cy="222" r="1.4"/><circle cx="100" cy="60" r="1"/><circle cx="100" cy="262" r="1"/>
</g>
</svg>`;
  }

  function cardFace(c) {
    const id = "cf" + ++uid;
    const sym = SYMBOLS[c.sym] || "";
    return `<svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
  <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#1d1838"/><stop offset=".55" stop-color="#141026"/><stop offset="1" stop-color="#221a3f"/>
  </linearGradient>
</defs>
<rect width="200" height="320" rx="14" fill="url(#${id})"/>
<rect x="6" y="6" width="188" height="308" rx="12" fill="none" stroke="${GOLD}" stroke-width="1.4" opacity=".8"/>
<rect x="12" y="12" width="176" height="296" rx="9" fill="none" stroke="${GOLD}" stroke-width="0.6" opacity=".35"/>
<g transform="${c.rev ? "rotate(180 100 141)" : ""}">
  <g transform="translate(31 72) scale(1.38)">${sym}</g>
</g>
<text x="100" y="42" text-anchor="middle" font-family="Gowun Batang, serif" font-size="16" fill="${GOLD}" letter-spacing="2">${c.num}</text>
<text x="100" y="266" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="15" font-weight="700" fill="${GOLD_SOFT}" letter-spacing="1">${c.name}</text>
<text x="100" y="284" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="7.5" fill="${GOLD}" opacity=".65" letter-spacing="1.6">${c.en.toUpperCase()}</text>
${c.rev ? `<text x="100" y="300" text-anchor="middle" font-family="Pretendard, sans-serif" font-size="8.5" fill="${VIOLET}" letter-spacing="2">REVERSED</text>` : ""}
<g stroke="${GOLD}" stroke-width="0.8" opacity=".5">
  <path d="M16 60h8M16 60v8M184 60h-8M184 60v8M16 260h8M16 260v-8M184 260h-8M184 260v-8"/>
</g>
</svg>`;
  }

  global.CardArt = { cardBack, cardFace };
})(window);
