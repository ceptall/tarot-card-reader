# 심화 리포트 결제 연동 메모 (Polar Checkout Link + License Key)

이 문서는 운영자가 결제를 실제로 켤 때 보는 메모입니다. 사이트는 `assets/pro-config.js` 한 파일만 고치면 됩니다.
Stripe Payment Link + n8n 검증 웹훅은 쓰지 않고, **Polar(`polar.sh`) Checkout Link + Polar License Key API**로 동작합니다.

## 1. Polar Organization ID 확인

1. Polar 대시보드 → **Settings → Identifiers** 에서 **Organization ID**(UUID)를 복사
2. 이 값이 `organizationId` 입니다. (CLI로는 `polar organizations list`)

이용권 코드 검증 요청의 `organization_id` 로 쓰여서, **다른 Polar 조직에서 발급된 코드로는 이 상품이 열리지 않게** 막아 줍니다.
값이 비어 있으면 사이트는 "Polar 스토어 연동 준비 중" 안내만 띄우고 코드 확인을 하지 않습니다.

## 2. 상품 + License Key Benefit 만들기

1. **Catalog → Products → Create Product**
   - 이름: `타로 & 사주 심화 리포트`
   - 가격: `$2.99`, **One-time**(1회 결제)
2. **Catalog → Benefits → Create Benefit → Type: License Keys**
   - Description: 예) `타로 & 사주 심화 이용권`
   - Key prefix: 예) `TAROT`  → 실제 코드는 `TAROT-1C285B2D-6CE6-4BC7-B8BE-ADB6A7E304DA` 형태로 발급됩니다.
   - (선택) Expires: 기간 제한이 필요할 때만 켜기 — 켜지 않으면 만료 없음
   - (선택) Limit Activations: 기기를 제한할 때만 켜기 — **끄면 코드만으로 검증**되고, 켜면 사이트가 검증 전에 자동으로 `activate`를 한 번 호출합니다
3. 만든 Benefit을 1에서 만든 Product에 붙입니다 (**Catalog → Products → 해당 상품 → Benefits**).

> 결제가 끝나면 Polar가 **결제 메일과 고객 포털(Overview의 Benefits)에 이용권 코드를 발급**합니다. 고객은 그 코드를 사이트의 "이용권 코드 입력"에 붙여넣으면 잠금이 풀립니다.

## 3. Checkout Link 만들기

1. **Catalog → Checkout Links → +**
   - Label: 예) `타로·사주 심화 ($2.99)`
   - Product: 2에서 만든 상품
2. **Success URL** 을 아래처럼 지정
   ```
   https://ceptall.github.io/tarot-card-reader/?checkout_id={CHECKOUT_ID}
   ```
   - `{CHECKOUT_ID}` 는 Polar가 결제 세션 ID로 바꿔 줍니다. 사이트는 이 값이 있으면 "결제 후 돌아왔어요 → 이용권 코드를 붙여넣어 주세요" 안내 시트를 엽니다.
   - Success URL에 `?license_key=…` 형태로 코드를 넘기는 경로도 지원합니다. 코드가 URL에 실려 오면 사이트가 **자동으로 검증해서 바로 열어 줍니다** (예: 직접 만든 리다이렉트 페이지에서 코드를 붙여 넘길 때).
   - ceptall.co.kr/tarot-saju/ 임베드에서 결제해도 새 탭에서 Polar 결제가 열리고, 결제 후에는 위 success URL(전체 페이지)로 돌아옵니다.
3. **Return URL**(선택): `https://ceptall.co.kr/tarot-saju/` — 결제창의 뒤로가기 버튼이 이 주소로 갑니다.
4. 만들어진 링크(`https://buy.polar.sh/polar_cl_…`)를 복사

## 4. `assets/pro-config.js` 에 값 넣기

```js
window.POLAR_CONFIG = {
  checkoutUrl: "https://buy.polar.sh/polar_cl_xxxxxxxx",   // 3에서 만든 Checkout Link
  organizationId: "7c1f0f0e-1a2b-4c3d-8e9f-0123456789ab",  // 1의 Organization ID
  benefitId: "",        // (선택) License Key Benefit ID — 라이선스 상품이 여러 개일 때
  portalUrl: "",        // (선택) 예: https://polar.sh/ceptall/portal
  priceText: "$2.99",
  priceNote: "1회 결제 · 타로 심화 + 사주 심화 모두 열림",
  productName: "타로 & 사주 심화 리포트",
  storageKey: "ceptall_pro_purchase_v1",
  previewParam: "preview",
  previewValue: "pro",
  apiBase: "https://api.polar.sh"   // 샌드박스로 시험할 때만 https://sandbox-api.polar.sh
};
```

**필수는 두 개**입니다: `checkoutUrl`, `organizationId`.

## 5. 코드 확인 방식 (서버·n8n 없음)

사이트는 브라우저에서 Polar의 **고객용 공개 엔드포인트**를 직접 호출합니다. 인증 토큰이 필요 없어서 페이지에 비밀 키를 넣지 않습니다.

```http
POST https://api.polar.sh/v1/customer-portal/license-keys/validate
Content-Type: application/json

{ "key": "TAROT-1C285B2D-…", "organization_id": "<Organization ID>", "benefit_id": "<선택>" }
```

| 응답 | 의미 | 사이트 동작 |
| --- | --- | --- |
| `200` | 코드 유효 (`status: granted`, 만료 전) | 잠금 해제 + `localStorage`(`ceptall_pro_purchase_v1`)에 저장 |
| `404` | 없는 코드 / revoked·disabled / 만료 / 조건 불일치 | `activate`를 한 번 더 시도 |
| `400` | 사용 한도 초과 | "사용 한도를 넘었어요" 안내 |
| `422` | 요청 형식 오류 | 코드 형식 확인 안내 |
| 네트워크 오류 | Polar 연결 실패 | "Polar에 연결하지 못했어요" 안내 |

`404` 뒤에 부르는 활성화 호출은 **Limit Activations를 켠 상품에서만** 성공합니다.

```http
POST https://api.polar.sh/v1/customer-portal/license-keys/activate
{ "key": "TAROT-…", "organization_id": "…", "label": "ceptall web · mobile" }
```

- 활성화가 켜져 있으면 `200` → 잠금 해제, 받은 activation ID도 함께 저장
- 꺼져 있으면 `403` → "코드를 확인하지 못했어요" 안내 (정상 동작)
- CORS는 Polar가 `Access-Control-Allow-Origin: *` 로 열어 두어 별도 프록시가 필요 없습니다.

코드는 대문자로 발급되므로, 소문자로 붙여넣은 경우 대문자로 한 번 더 시도합니다.
환불·구독 종료 등으로 코드가 `revoked` 되면 다음 확인부터 잠깁니다.

## 6. 운영자 검수

| 방법 | 동작 |
| --- | --- |
| `https://ceptall.github.io/tarot-card-reader/?preview=pro` | 결제 없이 심화 리포트가 열린 상태로 보이며, 예시 값(김럭키 / 1996-05-15)으로 사주·타로 결과까지 자동 생성 |
| `?preview=pro&tab=saju` | 사주 탭부터 |
| `?preview=pro&demo=0` | 미리보기만 켜고 자동 결과 생성은 하지 않음 |
| 잠금 카드의 미리보기 버튼 | **없음** — 무료 우회를 막기 위해 일반 방문자용 '심화 미리보기 체험' 버튼을 제거했습니다. 검수는 위 `?preview=pro` 로만 합니다 |
| 콘솔에서 `Pro.config` | 지금 페이지에 적용된 Polar 설정 확인 |
| 잠금 해제 초기화 | 콘솔에서 `localStorage.removeItem('ceptall_pro_purchase_v1')` |

미리보기 상태는 `localStorage` 에 저장되지 않아 일반 방문자에게 열리지 않습니다.

## 7. 현재 적용된 값 (2026-12-08 연결 · 30일 기간제)

| 항목 | 값 |
| --- | --- |
| Organization ID | `8ddc3e9e-f7ed-4f91-b6eb-e15a7196560c` |
| 상품 | `ceptall MBTI Deep Insight Report` ($2.99 one-time) · ID `2aefa986-02ee-43fd-b83c-5bcb1da2e0b8` |
| License Key Benefit | `MBTI 심화 리포트 이용권` · prefix `CEPTALL` · **만료 30일(after grant)** · ID `45149bf1-004f-482f-b377-ae7e8ba236c5` |
| Checkout Link | `https://buy.polar.sh/polar_cl_5eUEYyLA5s7vToBhci5fS96NbLj3GmN31aJl33o71BK` |
| Success / Return URL | `https://ceptall.github.io/mbti-test/?checkout_id={CHECKOUT_ID}` / `https://ceptall.co.kr/mbti/` |
| 이 앱(tarot)의 checkoutUrl | **비움** — 사주·타로 페이지에는 Polar 결제 버튼이 없다. 이용권 코드 입력만 남는다 |
| 고객 포털 | `https://polar.sh/ceptall/portal` |

> 이용권은 기간제입니다. Polar가 주는 `expires_at`(없으면 확인 시점 + `accessDays` 30일)이 지나면 페이지 로드 시 자동으로 잠금 상태로 돌아가고, 로드할 때마다 Polar License Key API로 `status`를 다시 확인합니다.

> Polar 조직이 아직 **test mode** 라서 실제 카드 결제는 승인되지 않습니다. Polar 대시보드 → Finance → Account 의 남은 단계(신원 확인 · 정산 계좌 연결 · Account Review 제출 → Go live)를 운영자가 마쳐야 실결제가 열립니다.

## 8. 미결 사항

- `checkoutUrl` 은 의도적으로 비어 있습니다(사주·타로는 Polar 판매 대상에서 제외). 결제 버튼 없이 이용권 코드 입력만 보이고, 코드 확인은 그대로 동작합니다.
- Polar 조직이 test mode 인 동안에는 결제 페이지에 "ceptall is in test mode · Payments are currently unavailable" 안내가 뜨고 Pay now 가 잠깁니다.
- 코드를 바꿨을 때는 `index.html` 의 `?v=` 캐시 버스터를 함께 올려야 방문자 브라우저에 바로 반영됩니다.
- Polar는 판매 대행(Merchant of Record)이라 카드 명세서에 Polar 이름이 찍히고, 세금·영수증은 Polar가 처리합니다.
