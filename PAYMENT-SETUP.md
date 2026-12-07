# 심화 리포트 결제 연동 메모 (Stripe Payment Link + n8n)

이 문서는 운영자가 결제를 실제로 켤 때 보는 메모입니다. 사이트는 `assets/pro-config.js` 한 파일만 고치면 됩니다.

## 1. Stripe Payment Link 만들기

1. Stripe 대시보드 → Payment links → 새 링크 (상품 가격 `$2.99`, 1회 결제)
2. **After payment(결제 완료 후 이동)** 설정을 아래처럼 지정
   ```
   https://ceptall.github.io/tarot-card-reader/?session_id={CHECKOUT_SESSION_ID}
   ```
   (ceptall.co.kr/tarot-saju/ 임베드에서 결제한 경우에도 같은 주소로 돌아옵니다)
3. 만들어진 링크 주소를 `assets/pro-config.js` 의 `paymentLinkUrl` 에 넣기

```js
window.STRIPE_CONFIG = {
  paymentLinkUrl: "https://buy.stripe.com/xxxxxxxx",
  verifyEndpoint: "https://n8n.ceptall.co.kr/webhook/tarot-verify",
  priceText: "$2.99",
  ...
};
```

## 2. n8n 검증 웹훅

사이트는 결제 후 돌아온 `session_id`(또는 사용자가 입력한 확인 코드)를 아래 형태로 POST 합니다.

```http
POST /webhook/tarot-verify
Content-Type: application/json

{ "session_id": "cs_live_...", "code": "cs_live_...", "source": "stripe_session" }
```

n8n에서 Stripe API(`GET /v1/checkout/sessions/{id}`)로 `payment_status` 를 확인한 뒤 아래 중 하나로 응답하면 잠금이 풀립니다.

```json
{ "paid": true,  "session_id": "cs_live_...", "product": "타로 & 사주 심화 리포트" }
{ "paid": false }
```

- `paid: true` → 브라우저 `localStorage`(`ceptall_pro_purchase_v1`)에 저장되어 다음 방문에도 열립니다.
- 응답 형식은 `ok: true`, `status: "paid"`, `payment_status: "paid"` 도 인식합니다.
- **CORS 필수**: `https://ceptall.github.io` 와 `https://ceptall.co.kr` 에서 호출하므로 n8n Webhook 응답에
  `Access-Control-Allow-Origin` 헤더와 `OPTIONS`(preflight) 처리가 필요합니다.

## 3. 운영자 검수

| 방법 | 동작 |
| --- | --- |
| `https://ceptall.github.io/tarot-card-reader/?preview=pro` | 결제 없이 심화 리포트가 열린 상태로 보이며, 예시 값(김럭키 / 1996-05-15)으로 사주·타로 결과까지 자동 생성 |
| `?preview=pro&tab=saju` | 사주 탭부터 |
| `?preview=pro&demo=0` | 미리보기만 켜고 자동 결과 생성은 하지 않음 |
| 잠금 카드의 **심화 미리보기 체험** | 같은 미리보기 모드를 버튼으로 켜고 끄기 (저장되지 않음) |

미리보기 상태는 `localStorage` 에 저장되지 않아 일반 방문자에게 열리지 않습니다.

## 4. 미결 사항

- `paymentLinkUrl` / `verifyEndpoint` 가 비어 있는 동안에는 결제 버튼이 "Stripe 결제 링크 연동 준비 중" 안내를 띄우고 확인 코드 입력으로 유도합니다.
- 실제 결제·검증은 위 두 값이 채워진 뒤에만 동작합니다.
