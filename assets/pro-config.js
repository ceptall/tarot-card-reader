/* =========================================================
   Polar (polar.sh) 결제 설정
   ---------------------------------------------------------
   운영자는 이 파일 하나만 고치면 됩니다.

   1) checkoutUrl
      Polar 대시보드 > Catalog > Checkout Links 에서 만든 링크 주소.
      예) "https://buy.polar.sh/polar_cl_xxxxxxxxxxxx"
      · 이 링크의 Success URL 은 아래처럼 checkout_id 를 붙여 이 페이지로 돌아오게 설정하세요.
        https://ceptall.github.io/tarot-card-reader/?checkout_id={CHECKOUT_ID}
      · 비워두면 결제 버튼 없이 '이용권 코드 입력'만 보여 줍니다(기본값 · 사주·타로 운영 방식).
      30일 기간제: accessDays(기본 30) 동안만 열리고, Polar가 보내는 expires_at이 있으면 그 시각을 우선합니다.

   2) organizationId
      Polar 대시보드 > Settings > Identifiers 에 있는 Organization ID (UUID).
      예) "7c1f0f0e-1a2b-4c3d-8e9f-0123456789ab"
      · 이용권 코드(License Key)를 Polar 고객용 공개 API로 검증할 때 함께 보냅니다.
        POST https://api.polar.sh/v1/customer-portal/license-keys/validate
        { "key": "TAROT-....", "organization_id": "...." }
      · 체크아웃은 되는데 이 값이 없으면 코드 확인이 되지 않습니다.

   3) benefitId (선택)
      License Key Benefit 의 ID. 라이선스 상품을 여러 개 팔 때
      다른 상품의 코드로 이 상품이 열리지 않도록 범위를 좁혀 줍니다.

   4) priceText  화면에 표시되는 가격 문구
   5) portalUrl (선택) Polar 고객 포털 주소. 예) "https://polar.sh/ceptall/portal"
   ========================================================= */
window.POLAR_CONFIG = {
  // 이 앱에서는 Polar 결제창을 열지 않는다 (사주·타로는 결제 대상에서 제외).
  // 이용권 코드(CEPTALL-...) 입력만 남겨 두고, 결제는 MBTI·이상형 페이지에서 받는다.
  checkoutUrl: "",
  organizationId: "8ddc3e9e-f7ed-4f91-b6eb-e15a7196560c",
  benefitId: "45149bf1-004f-482f-b377-ae7e8ba236c5",
  portalUrl: "https://polar.sh/ceptall/portal",
  priceText: "$2.99",
  // 기간제 이용권 — 결제일(Polar expires_at이 있으면 그 시각)부터 30일
  accessDays: 30,
  priceNote: "30일 이용권 · 타로 심화 + 사주 심화 모두 열림",
  productName: "타로 & 사주 심화 리포트",
  // 이용권 코드 확인 기록을 보관하는 브라우저 저장소 키
  storageKey: "ceptall_pro_purchase_v1",
  // 운영자 검수용 미리보기 파라미터 (?preview=pro)
  previewParam: "preview",
  previewValue: "pro",
  // Polar 고객용 공개 API 주소 (샌드박스는 https://sandbox-api.polar.sh)
  apiBase: "https://api.polar.sh"
};
