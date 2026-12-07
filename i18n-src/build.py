#!/usr/bin/env python3
"""i18n-src/{lang}/*.json -> assets/lang/{lang}.js (with key & placeholder parity check).

Usage: python3 i18n-src/build.py
"""
import json, os, re, sys

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(SRC), "assets", "lang")
LANGS = ["ko", "en", "ja", "es", "zh"]
COMMENT = "/* %s 팩 — 자동 병합 파일 (원본: work/lang/%s/*.json) */\n"


def load(lang):
    base = os.path.join(SRC, lang)
    with open(os.path.join(base, "1.json"), encoding="utf-8") as f:
        p1 = json.load(f)
    with open(os.path.join(base, "2.json"), encoding="utf-8") as f:
        p2 = json.load(f)
    with open(os.path.join(base, "3.json"), encoding="utf-8") as f:
        p3 = json.load(f)
    pro = dict(p2)
    pro.update(p3)
    pack = {
        "meta": p1["meta"],
        "ui": p1["ui"],
        "tarot": p1["tarot"],
        "saju": p1["saju"],
        "pro": pro,
    }
    if "cards" in p1:
        pack["cards"] = p1["cards"]
    return pack


PH = re.compile(r"\{([a-zA-Z0-9_]+)(?::[a-z]+)?\}")


def phs(s):
    return set(PH.findall(s))


def walk_ph(obj, prefix=""):
    out = {}
    if isinstance(obj, dict):
        for k, v in obj.items():
            out.update(walk_ph(v, prefix + "." + k if prefix else k))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            out.update(walk_ph(v, prefix + "." + str(i)))
    elif isinstance(obj, str):
        out[prefix] = phs(obj)
    return out


def paths(obj, prefix=""):
    out = set()
    if isinstance(obj, dict):
        for k, v in obj.items():
            out.add(prefix + "." + str(k) if prefix else str(k))
            out |= paths(v, prefix + "." + str(k) if prefix else str(k))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            out.add(prefix + "." + str(i))
            out |= paths(v, prefix + "." + str(i))
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    packs = {lang: load(lang) for lang in LANGS}
    base = paths(packs["ko"])
    baseph = walk_ph(packs["ko"])
    bad = False
    for lang in LANGS:
        p = packs[lang]
        cur = paths(p)
        if lang != "ko":
            base_l = set(x for x in base if not x.startswith("cards"))
            cur_l = set(x for x in cur if not x.startswith("cards"))
            missing = sorted(x for x in base_l - cur_l)
            extra = sorted(x for x in cur_l - base_l)
        else:
            missing = sorted(x for x in base - cur)
            extra = sorted(x for x in cur - base)
        if missing:
            bad = True
            print("[%s] MISSING %d: %s" % (lang, len(missing), ", ".join(missing[:40])))
        if extra:
            print("[%s] extra %d: %s" % (lang, len(extra), ", ".join(extra[:20])))
        curph = walk_ph(p)
        for k, v in baseph.items():
            if k in curph and curph[k] != v:
                only_here = curph[k] - v
                if only_here:
                    bad = True
                    print("[%s] PLACEHOLDER+ %s: extra %s" % (lang, k, sorted(only_here)))
                else:
                    print("[%s] note: %s omits %s" % (lang, k, sorted(v - curph[k])))
        with open(os.path.join(OUT, lang + ".js"), "w", encoding="utf-8") as f:
            f.write(COMMENT % (p["meta"]["name"], lang))
            f.write("window.CEP_PACKS = window.CEP_PACKS || {};\n")
            f.write("window.CEP_PACKS.%s = " % lang)
            f.write(json.dumps(p, ensure_ascii=False, indent=1, separators=(",", ": ")))
            f.write(";\n")
        print("[%s] wrote %s.js (%.1f KB)" % (lang, lang, os.path.getsize(os.path.join(OUT, lang + ".js")) / 1024.0))
    if bad:
        print("KEY PARITY: FAILED")
        return 1
    print("KEY PARITY: OK (%d keys)" % len(base))
    return 0


if __name__ == "__main__":
    sys.exit(main())
