/* =========================================================
   Stripe Payment Link 결제 설정
   ---------------------------------------------------------
   운영자는 이 파일 하나만 고치면 됩니다.

   1) paymentLinkUrl
      Stripe 대시보드 > Payment links 에서 만든 결제 링크 주소.
      예) "https://buy.stripe.com/xxxxxxxxxxxx"
      · 결제 완료 후 이동(Success) URL 은 아래처럼 세션 ID를 붙여 이 페이지로 돌아오게 설정하세요.
        https://ceptall.github.io/tarot-card-reader/?session_id={CHECKOUT_SESSION_ID}
      · 비워두면 사이트는 "Stripe 결제 링크 연동 준비 중" 안내와 확인 코드 입력으로 유도합니다.

   2) verifyEndpoint
      session_id 를 받아 Stripe 결제 완료 여부를 확인해 주는 n8n 웹훅 주소.
      예) "https://n8n.ceptall.co.kr/webhook/tarot-verify"
      · 요청: POST JSON { "session_id": "cs_..." }
      · 응답: { "paid": true }  (또는 { "ok": true } / { "status": "paid" })
      · 결제 전이면 { "paid": false } 를 돌려주면 됩니다.

   3) priceText  화면에 표시되는 가격 문구
   ========================================================= */
window.STRIPE_CONFIG = {
  paymentLinkUrl: "",
  verifyEndpoint: "",
  priceText: "$2.99",
  priceNote: "1회 결제 · 타로 심화 + 사주 심화 모두 열림",
  productName: "타로 & 사주 심화 리포트",
  // 결제 확인 기록을 보관하는 브라우저 저장소 키
  storageKey: "ceptall_pro_purchase_v1",
  // 운영자 검수용 미리보기 파라미터 (?preview=pro)
  previewParam: "preview",
  previewValue: "pro"
};
