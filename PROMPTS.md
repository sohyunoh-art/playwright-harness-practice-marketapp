# Claude Code 단계별 실행 프롬프트

> 순서대로 하나씩 실행한다. 각 단계가 완료된 걸 확인하고 다음으로 넘어간다.

---

## STEP 1 — 프로젝트 초기 셋업

```
AGENTS.md를 읽고 아래 작업을 순서대로 실행해줘.

1. 현재 디렉터리에 Next.js 14 App Router + TypeScript 프로젝트를 생성해줘.
   - 패키지명: shopping-cart-harness
   - eslint: yes, tailwind: no, src/: no, app router: yes

2. 다음 패키지를 설치해줘.
   - @vanilla-extract/css
   - @vanilla-extract/next-plugin
   - zustand
   - @playwright/test
   - uuid
   - @types/uuid

3. next.config.js에 vanilla-extract 플러그인을 적용해줘.

4. AGENTS.md의 디렉터리 구조대로 빈 폴더와 파일들을 생성해줘.
   (내용은 비워도 되고, 폴더 구조만 맞으면 됨)

5. playwright.config.ts를 생성해줘.
   - baseURL: http://localhost:3000
   - testDir: ./tests/e2e
   - trace: on-first-retry
   - reporter: html
   - webServer: npm run dev 자동 실행

완료되면 전체 디렉터리 구조를 출력해줘.
```

---

## STEP 2 — 디자인 토큰 + 글로벌 스타일

```
AGENTS.md를 읽고 vanilla-extract로 디자인 시스템 기반을 만들어줘.

1. styles/theme.css.ts
   createGlobalTheme으로 아래 토큰을 정의해줘.
   - color: primary(#2563EB), primaryHover(#1D4ED8), danger(#DC2626),
             text(#111827), textMuted(#6B7280), border(#E5E7EB),
             background(#FFFFFF), surface(#F9FAFB)
   - spacing: xs(4px), sm(8px), md(16px), lg(24px), xl(40px)
   - fontSize: sm(14px), md(16px), lg(20px), xl(24px), xxl(32px)
   - radius: sm(4px), md(8px), lg(16px)
   - shadow: card('0 1px 3px rgba(0,0,0,0.1)')

2. styles/global.css.ts
   globalStyle로 기본 리셋과 box-sizing, body 폰트, a 태그 스타일을 정의해줘.

3. app/layout.tsx에서 global.css.ts를 import해줘.

스타일 파일 생성 후 간단히 동작 확인 방법도 알려줘.
```

---

## STEP 3 — 목 데이터 + 타입 정의

```
AGENTS.md의 Product 타입과 도메인 지식을 참고해서 목 데이터를 만들어줘.

1. types/index.ts
   Product, CartItem, User, Order 타입을 정의해줘.
   AGENTS.md의 타입 정의를 그대로 사용하되 Order 타입도 추가해줘.
   Order: { id, userId, items: CartItem[], totalPrice, shippingInfo, createdAt }

2. data/products.json
   카테고리 3가지(전자기기, 의류, 식품)에 각 3개씩 총 9개 상품을 만들어줘.
   id는 "prod_001" 형식, 가격은 현실적인 원화 금액으로.

3. data/users.json
   테스트용 계정 2개를 만들어줘.
   - test@example.com / password123
   - admin@example.com / admin123

4. lib/auth.ts
   - getSession(): localStorage에서 유저 정보를 읽어 반환
   - setSession(user): localStorage에 저장
   - clearSession(): 삭제
   - isAuthenticated(): boolean 반환

타입 파일 완성 후 전체 타입을 요약해서 출력해줘.
```

---

## STEP 4 — 공통 컴포넌트

```
AGENTS.md의 data-testid 규칙과 vanilla-extract 규칙을 따라서
공통 컴포넌트를 만들어줘.

1. components/Button/
   - index.tsx: variant(primary|secondary|danger), size(sm|md|lg), disabled, onClick
   - Button.css.ts: vanilla-extract 스타일, vars에서 색상 참조
   - data-testid는 props로 받아서 전달

2. components/Header/
   - index.tsx: 로고(클릭 시 /products), 장바구니 버튼(아이콘+수량 뱃지)
   - Header.css.ts
   - data-testid: header-logo, header-cart-button
   - zustand cartStore에서 아이템 개수를 읽어 뱃지에 표시

3. store/cartStore.ts
   AGENTS.md의 CartStore 타입 그대로 zustand로 구현해줘.
   localStorage에 persist middleware로 유지해줘.

각 컴포넌트 파일을 만든 후 빠진 data-testid가 없는지 AGENTS.md 목록과 대조해줘.
```

---

## STEP 5 — 페이지 구현 (인증 + 상품)

```
AGENTS.md를 참고해서 인증 페이지와 상품 관련 페이지를 구현해줘.

1. app/login/page.tsx
   - 이메일, 비밀번호 입력 폼
   - /data/users.json에서 일치 여부 확인 후 세션 저장
   - 성공 시 redirect 파라미터 경로 또는 /products로 이동
   - 실패 시 에러 메시지 표시
   - data-testid: login-email-input, login-password-input,
                  login-submit-button, login-error-message

2. app/products/page.tsx
   - /data/products.json에서 상품 목록 불러오기
   - 검색(이름 기준), 카테고리 필터 기능
   - ProductCard 컴포넌트 렌더링
   - data-testid: product-list-container, product-search-input, product-category-filter

3. components/ProductCard/
   - 상품 이미지, 이름, 가격, "담기" 버튼
   - 담기 클릭 시 cartStore.addItem 호출
   - data-testid: product-card(+data-product-id), product-card-add-button

4. app/products/[id]/page.tsx
   - 상품 상세 정보 표시
   - 재고 표시, 담기 버튼
   - data-testid: product-detail-name, product-detail-price,
                  product-detail-add-button, product-detail-stock

미인증 접근 처리는 이 단계에서는 하지 않아도 됨. STEP 6에서 처리.
```

---

## STEP 6 — 페이지 구현 (장바구니 + 결제 + 완료)

```
AGENTS.md를 참고해서 나머지 페이지를 구현하고 인증 가드를 추가해줘.

1. app/cart/page.tsx
   - cartStore에서 아이템 목록 읽기
   - 수량 변경(1 이상), 개별 삭제, 전체 합계 표시
   - "결제하기" 버튼 → /checkout 이동
   - 빈 장바구니일 때 안내 메시지
   - data-testid: cart-container, cart-item(+data-product-id),
                  cart-item-quantity-input, cart-item-remove-button,
                  cart-total-price, cart-checkout-button, cart-empty-message

2. app/checkout/page.tsx
   - 이름, 주소, 연락처 입력 폼
   - 주문 확인 버튼 클릭 시 UUID로 주문 ID 생성 후 /order/[id] 이동
   - 장바구니 clearCart 호출
   - data-testid: checkout-name-input, checkout-address-input,
                  checkout-phone-input, checkout-submit-button

3. app/order/[id]/page.tsx
   - 주문 완료 메시지, 주문 ID, 총액 표시
   - data-testid: order-confirm-message, order-id-display, order-total-price

4. 인증 가드 추가
   /cart, /checkout, /order/* 에 접근 시 getSession()으로 확인하고
   미인증이면 /login?redirect=현재경로 로 리다이렉트하는 로직을 각 페이지에 추가해줘.

완료 후 AGENTS.md의 data-testid 전체 목록과 실제 구현을 대조해서
누락된 항목이 있으면 바로 추가해줘.
```

---

## STEP 7 — Playwright 테스트 작성

```
AGENTS.md의 E2E 가이드, 헬퍼 패턴, 안티패턴을 숙지하고 테스트를 작성해줘.

1. tests/fixtures/testData.ts
   TEST_USER, TEST_PRODUCTS(상품 2개) 상수를 정의해줘.

2. tests/helpers/authHelper.ts
   AGENTS.md의 loginAs 헬퍼 패턴을 그대로 구현해줘.

3. tests/helpers/cartHelper.ts
   - addProductToCart(page, productId): 상품 상세 페이지에서 담기
   - clearCartViaUI(page): 장바구니에서 모든 아이템 삭제

4. tests/e2e/auth.spec.ts
   - 올바른 계정으로 로그인 성공 → /products 이동
   - 잘못된 비밀번호로 로그인 실패 → 에러 메시지 표시
   - 미인증 상태에서 /cart 접근 → /login으로 리다이렉트

5. tests/e2e/cart.spec.ts
   - 상품 담기 → 헤더 카운트 증가
   - 장바구니에서 수량 변경 → 총액 변경 반영
   - 아이템 삭제 → 장바구니에서 제거
   - 빈 장바구니 → 안내 메시지 표시

6. tests/e2e/checkout.spec.ts
   - 로그인 → 상품 담기 → 결제 → 주문 완료 전체 흐름
   - 배송 정보 미입력 시 제출 불가

AGENTS.md 안티패턴을 단 하나도 사용하지 않았는지 작성 후 스스로 검토해줘.
```

---

## STEP 8 — Healer 프롬프트 (테스트 실패 시 사용)

```
아래 Playwright 테스트가 실패했어. trace 파일을 분석하고 수정해줘.

실패한 테스트:
[실패한 테스트 파일명과 테스트명을 여기에 붙여넣기]

에러 메시지:
[터미널 에러 출력을 여기에 붙여넣기]

AGENTS.md의 Healer 지침 순서대로 진단해줘:
1. data-testid가 실제 컴포넌트에 존재하는지 확인
2. 페이지 이동 후 대기가 충분한지 확인
3. 테스트 시작 시 상태(로그인, 장바구니)가 초기화됐는지 확인

진단 결과와 수정한 코드를 함께 보여줘.
수정 후 해당 테스트만 단독으로 실행하는 커맨드도 알려줘.
```

---

## 실행 순서 요약

```
STEP 1 → 셋업 확인 (디렉터리 구조 출력)
STEP 2 → npm run dev 실행, 빈 화면 뜨면 OK
STEP 3 → 타입 에러 없으면 OK
STEP 4 → 헤더/버튼 컴포넌트 화면에서 확인
STEP 5 → /products 페이지 동작 확인
STEP 6 → 전체 구매 흐름 수동으로 한 번 테스트
STEP 7 → npx playwright test 실행, 전체 통과 확인
STEP 8 → 실패하는 테스트 있으면 Healer 프롬프트 사용
```
