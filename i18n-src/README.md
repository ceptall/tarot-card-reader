# 다국어(KO/EN/JA/ES/ZH) 작업 안내

앱 문구는 전부 `assets/lang/*.js` 언어 팩에서 옵니다. 계산 로직(`app.js`, `pro.js`)에는 문구가 없고,
오행·십성 같은 값은 '키'(wood / 재성 …)로만 다룹니다.

## 구조

```
i18n-src/
  build.py            # {lang}/*.json → assets/lang/{lang}.js 병합 + 키·플레이스홀더 검사
  ko/1.json 2.json 3.json   # meta·ui·tarot·saju / 심화 리포트 A / 심화 리포트 B
  en/ ja/ es/ zh/ …   # 같은 구성
assets/
  i18n.js             # 언어 감지(?lang= → ceptall_lang → navigator.language → en) · 전환 UI · t()/fmt()
  lang/{lang}.js      # 빌드 산출물 (직접 고치지 말고 i18n-src의 JSON을 고친 뒤 빌드)
```

## 문구 수정 방법

1. `i18n-src/{lang}/*.json` 을 고친다.
2. `python3 i18n-src/build.py` 실행 → `assets/lang/*.js` 재생성 + 키 누락/플레이스홀더 검사.
3. `index.html` 의 `?v=` 캐시 버스터를 올려 커밋한다.

## 규칙

- **JSON은 순수 JSON** (주석·트레일링 콤마 금지). `build.py`가 `json.load`로 읽는다.
- **모든 언어가 같은 키**를 가져야 한다. 한국어 팩(ko)이 기준이며, ko에 없는 키가 추가되면 검사에서 걸린다.
- **플레이스홀더 이름 유지**: `{name}`, `{score}` 등은 언어가 달라도 같은 이름을 쓴다.
  한국어 조사는 `{tg:ro}`, `{avoid:eun}`, `{name:iga}` 처럼 `:조사`를 붙이면 자동 처리된다(ro/eun/iga/ul/wa).
  다른 언어는 `{tg}` 처럼 이름만 쓰면 된다.
- 카드 22장 문구는 ko 팩에 없고 `assets/data.js` 원문을 그대로 쓴다(폴백). 다른 언어는 `cards` 객체로 번역한다.
- 예시 이름은 `김럭키` / `Lucky Kim`, 생년월일 예시는 `1996-05-15` 만 사용한다.

## 검수용 URL 파라미터

- `?lang=ko|en|ja|es|zh` — 언어 고정
- `?preview=pro` — 데모 결과까지 그려 심화 리포트를 연 상태로 확인
- `?preview=pro&demo=0` — 결과는 그리지 않고 미리보기만
- `?lockdemo=1` — 저장된 이용권을 무시하고 잠금 카드/코드 시트 확인(저장 기록은 지우지 않음)
