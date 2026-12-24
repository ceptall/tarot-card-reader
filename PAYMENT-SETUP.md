# 결제 연동 메모 — 타로 카드 리딩 (유료 심화 리포트)

`ceptall/tarot-card-reader` — 2026-12-25 타로 & 만세력 사주 통합 앱을 **타로 전용**으로 분리했다.
사주 전용 앱은 `ceptall/saju-app` 이다.

- GitHub Pages: `https://ceptall.github.io/tarot-card-reader/`
- 사이트 페이지: `https://ceptall.co.kr/tarot/` (iframe 임베드, `Ceptall App Fullscreen` 플러그인)

## 1. 가격 · 저장 키

| 항목 | 값 |
| --- | --- |
| 한국어(ko) | 페이앱 **1,900원** (`payapp.appId: "tarot"`, `krw: 1900`) |
| 해외(en·ja·es·zh) | PayPal **$1.99** (`amount: "1.99"`) |
| 이용 기간 | 24시간 (`accessDays: 1`, `accessHours: 24`) |
| 이 앱 전용 저장 키 | `localStorage["ceptall_pro_purchase_tarot_v2"]` (`storageKey`) |
| 예전 기록 호환(읽기만) | `ceptall_pro_purchase_tarot_v1` (타로&사주 통합 24시간 이용권) · `ceptall_pro_purchase_v1` (구 30일 올패스) — `legacyStorageKeys` |

- 새 결제는 항상 `ceptall_pro_purchase_tarot_v2` 에만 저장한다. 다른 앱(사주·MBTI·이상형)의 잠금은 열지 않는다.
- 예전 통합 이용권 기록은 남은 24시간 동안만 이 앱과 사주 앱에서 함께 인정된다.
- Dodo 테스트 분기는 `dodo.enabled: false` 로 두었다(구 `$2.99` allpass 상품이라 이 앱의 `$1.99` 와 금액이 맞지 않음). Dodo 라이브 전환 때 앱별 상품으로 다시 붙인다.

## 2. 설정 파일

`assets/pro-config.js` 한 파일만 고치면 된다. 서버는 WordPress `lab-payapp` 만 쓴다.

| 항목 | 값 |
| --- | --- |
| PayPal 비즈니스 계정 | `cept2all@gmail.com` (한국 비즈니스) · 앱 `ceptall-tools` |
| PayPal Client ID | `BAAeTO2wh0AOvZnensGcDulQF-lwOSKzJBvh9-LALhnGeVCalm7EO4eif_Hh4KZat4m03_AT6GLWE3zRik` |
| PayApp create/verify | `https://ceptall.co.kr/wp-json/lab-payapp/v1/create` · `…/verify` · `…/health` |
| 상품명(결제창) | `타로 심화 리포트` · `ceptall Tarot Deep Report` |

## 3. 운영자 검수

| 방법 | 동작 |
| --- | --- |
| `?preview=pro` | 데모 카드 3장을 바로 뽑아 잠금 카드까지 그린다 (`&demo=0` 으로 끔) |
| `?lockdemo=1` | 저장된 이용권을 무시하고 잠금 카드 확인(기록은 지우지 않음) |
| 콘솔에서 `Pro.config` | 지금 페이지에 적용된 결제 설정 확인 |
| 잠금 해제 초기화 | 콘솔에서 `localStorage.removeItem('ceptall_pro_purchase_tarot_v2')` |

## 4. 이번 분리에서 바뀐 것 (2026-12-25)

- 탭(타로/사주) UI 제거 — 타로 한 화면만. 사주 결과·`lunar-javascript` 의존 제거.
- 가격 2,900원/$2.99(통합) → **1,900원/$1.99**.
- `appId` / PayApp `app` = `tarot`(서버 고정 1,900원), `pro.js` 의 사주 심화 코드 제거.
- 결제 문구 5개국어: "타로 & 사주 심화 리포트" → "타로 심화 리포트".
- OG 이미지·파비콘·브랜드 문구를 타로 전용으로 교체, 하단 크로스링크에 `사주` 칩 추가.


## 공통 결제 규칙 (타로·사주 분리 후)

- 이용 기간: 결제 완료 시점부터 **24시간** (`accessDays: 1` · `accessHours: 24`, `expiresAt` = 결제 시각 + 24시간) — "결제한 브라우저에서 24시간 동안 유지됩니다" 안내가 결제 상자에 표시된다.
- 결제 수단 분기: `?pay=payapp` 또는 `lang === "ko"` → 페이앱(PayApp) · `?pay=paypal` → PayPal · 화면을 그대로 두면 한국어=페이앱, 해외(en·ja·es·zh)=PayPal.
- 페이앱 백엔드: WordPress `/wp-json/lab-payapp/v1/create` · `verify` (앱별 서버 고정 금액 — WordPress WPCode 스니펫 `13215`, PayApp 판매자 설정은 `dm_payapp_settings` 옵션).
- 페이앱 결제창: 휴대폰 번호 입력칸(`#payapp-phone`) → `recvphone` + `redirectpay=1` + `smsuse=n` → `PayApp.payrequest()` 팝업 → 3초 폴링 `verify` → `paid: true` 면 잠금 해제.
- 결제 복귀: PayApp `returnUrl` 은 현재 앱 화면 주소(`location.href`) — `?pay=payapp&payapp_order=…&payapp_token=…` 로 돌아오면 `verify` 로 확인하고 주소에서 결제 파라미터를 지운다. WordPress `WPCode 12208` 이 부모 페이지의 `lang`·`utm_*`·`pay`·`payapp_order`·`payapp_token` 을 iframe 주소로 넘긴다.
- 결제는 브라우저에서만 확인한다(서버의 PayPal 검증 없음). 저장소를 지우면 잠금으로 돌아가며 결제 자체는 PayPal 에 남는다. PayPal Client ID 는 공개 값, Secret key 는 저장소·프론트엔드에 넣지 않는다.

## 5. 캐시 버스터

현재: `style.css?v=38`, `assets/pro.css?v=45`, `assets/lang/*.js?v=44`, `assets/i18n.js?v=39`, `assets/app.js?v=39`, `assets/pro-config.js?v=43`, `assets/pro.js?v=50`.
