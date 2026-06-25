# AGENTS.md — 쇼핑 카트 앱 + E2E 테스트 하네스

> Claude Code가 이 프로젝트에서 코드를 작성하거나 수정할 때 반드시 이 문서를 먼저 읽고 따른다.

---

## 프로젝트 개요

Next.js 14 App Router 기반 쇼핑 카트 앱.
Playwright E2E 테스트 하네스 학습을 목적으로 구축되며,
Claude가 Planner → Generator → Healer 루프를 직접 실행하는 구조다.

---

## 기술 스택

| 역할 | 선택 |
|------|------|
| 프레임워크 | Next.js 14 (App Router) |
| 스타일 | vanilla-extract (`@vanilla-extract/css`) |
| 상태관리 | zustand (장바구니) |
| 데이터 | `/data/*.json` 목 파일 (DB 없음) |
| 테스트 | Playwright |
| 언어 | TypeScript (strict) |

---

## 디렉터리 구조

```
/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                  # / → /products redirect
│   ├── login/
│   │   └── page.tsx
│   ├── products/
│   │   ├── page.tsx              # 상품 목록
│   │   └── [id]/
│   │       └── page.tsx          # 상품 상세
│   ├── cart/
│   │   └── page.tsx
│   ├── checkout/
│   │   └── page.tsx
│   └── order/
│       └── [id]/
│           └── page.tsx          # 주문 완료
├── components/
│   ├── ProductCard/
│   ├── CartItem/
│   ├── Header/
│   └── Button/
├── styles/
│   ├── theme.css.ts              # 디자인 토큰
│   └── global.css.ts
├── store/
│   └── cartStore.ts              # zustand
├── data/
│   ├── products.json
│   └── users.json
├── lib/
│   └── auth.ts                   # 세션 유틸
├── tests/
│   ├── e2e/
│   │   ├── auth.spec.ts
│   │   ├── cart.spec.ts
│   │   ├── checkout.spec.ts
│   │   └── search.spec.ts
│   ├── fixtures/
│   │   └── testData.ts
│   └── helpers/
│       ├── authHelper.ts
│       └── cartHelper.ts
├── playwright.config.ts
└── AGENTS.md                     # 이 파일
```

---

## 도메인 지식

### 인증 방식
- 실제 DB 없이 `/data/users.json`의 이메일+비밀번호를 비교
- 로그인 성공 시 `localStorage`에 `{ userId, email }` 저장
- `/cart`, `/checkout`, `/order/*` 는 미인증 접근 시 `/login?redirect=<경로>`로 리다이렉트
- 테스트용 계정: `test@example.com` / `password123`

### 상품 데이터 구조
```ts
type Product = {
  id: string;         // "prod_001"
  name: string;
  price: number;      // 원화, 정수
  category: string;   // "전자기기" | "의류" | "식품"
  stock: number;
  imageUrl: string;   // "/images/products/{id}.jpg"
  description: string;
};
```

### 장바구니 상태 (zustand)
```ts
type CartItem = {
  productId: string;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  totalPrice: () => number;     // 파생값, selector로 계산
};
```

### 주문 흐름
1. `/cart` 에서 수량 확인 후 "결제하기" 클릭
2. `/checkout` 에서 이름, 주소, 연락처 입력
3. "주문 확인" 버튼 클릭 → 주문 ID 생성 (UUID)
4. `/order/[id]` 로 이동, 장바구니 초기화

---

## 코딩 컨벤션

### 일반
- 모든 파일 TypeScript strict 모드
- `any` 사용 금지, 타입 추론 최대 활용
- 함수형 컴포넌트만 사용 (class 컴포넌트 금지)
- `console.log` 커밋 금지

### 네이밍
- 컴포넌트: PascalCase (`ProductCard`)
- 훅/유틸: camelCase (`useCartStore`)
- 상수: UPPER_SNAKE_CASE (`MAX_QUANTITY`)
- 파일: 컴포넌트는 폴더 단위 (`ProductCard/index.tsx`)

### vanilla-extract 규칙
- 스타일 파일명: `[ComponentName].css.ts`
- 디자인 토큰은 반드시 `styles/theme.css.ts`의 `vars`에서 참조
- 인라인 스타일 사용 금지, 모든 스타일은 `.css.ts`에 정의
- 색상 직접 하드코딩 금지 (`vars.color.primary` 형태로 참조)

### 테스트 관련 (핵심)
- **모든 인터랙티브 요소에 `data-testid` 필수**
- `data-testid` 네이밍: `{컴포넌트}-{역할}` (예: `product-card-add-button`)
- 테스트에서 `text` 셀렉터 사용 금지 → 반드시 `data-testid` 사용
- 페이지 이동 후 항상 `waitForURL` 또는 `waitForSelector` 로 대기

### data-testid 목록 (전체)
```
# 공통
header-cart-button
header-logo

# 로그인
login-email-input
login-password-input
login-submit-button
login-error-message

# 상품 목록
product-list-container
product-card              (각 카드에 data-testid="product-card" data-product-id="{id}")
product-search-input
product-category-filter
product-card-add-button
product-search-empty       (검색/필터 결과 0건 안내 메시지)

# 상품 상세
product-detail-name
product-detail-price
product-detail-add-button
product-detail-stock

# 장바구니
cart-container
cart-item                 (각 아이템에 data-testid="cart-item" data-product-id="{id}")
cart-item-quantity-input
cart-item-remove-button
cart-total-price
cart-checkout-button
cart-empty-message

# 결제
checkout-name-input
checkout-address-input
checkout-phone-input
checkout-submit-button

# 주문 완료
order-confirm-message
order-id-display
order-total-price
```

---

## E2E 테스트 가이드

### 파일 구조 원칙
- 시나리오별로 파일 분리 (`auth.spec.ts`, `cart.spec.ts` 등)
- 반복되는 동작은 `helpers/`로 추출
- 테스트 데이터는 `fixtures/testData.ts`에서 중앙 관리

### 헬퍼 패턴
```ts
// helpers/authHelper.ts
export async function loginAs(page: Page, email: string, password: string) {
  await page.goto('/login');
  await page.getByTestId('login-email-input').fill(email);
  await page.getByTestId('login-password-input').fill(password);
  await page.getByTestId('login-submit-button').click();
  await page.waitForURL('/products');
}
```

### 테스트 작성 패턴
```ts
test.describe('장바구니', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, TEST_USER.email, TEST_USER.password);
  });

  test('상품을 담으면 장바구니 아이콘 숫자가 증가한다', async ({ page }) => {
    await page.goto('/products');
    await page.getByTestId('product-card-add-button').first().click();
    await expect(page.getByTestId('header-cart-button')).toContainText('1');
  });
});
```

### 안티패턴 (절대 금지)
```ts
// ❌ 텍스트 셀렉터
await page.getByText('장바구니에 담기').click();

// ❌ CSS 셀렉터
await page.locator('.add-to-cart-btn').click();

// ❌ 하드코딩 대기
await page.waitForTimeout(2000);

// ❌ 페이지 이동 확인 없이 다음 액션
await page.click('...');
await page.fill('...');   // 이전 이동이 완료됐는지 보장 없음
```

### 올바른 대기 패턴
```ts
// ✅ URL 기반 대기
await page.waitForURL('/products');

// ✅ 요소 등장 대기
await expect(page.getByTestId('product-list-container')).toBeVisible();

// ✅ 네트워크 완료 대기 (필요한 경우)
await page.waitForLoadState('networkidle');
```

---

## Healer 지침

테스트가 실패하면 다음 순서로 진단한다:

1. `data-testid`가 실제 컴포넌트에 존재하는지 확인
2. 페이지 이동 후 대기가 충분한지 확인
3. 상태(로그인, 장바구니)가 테스트 시작 시 초기화됐는지 확인
4. `playwright show-trace trace.zip` 으로 스크린샷 확인
5. 셀렉터 문제라면 `data-testid` 목록 대조 후 수정

---

## 금지 사항

- 테스트 코드에서 실제 외부 API 호출 금지
- `data/products.json` 직접 수정 금지 (테스트 격리를 위해 fixture 사용)
- 하나의 테스트에서 여러 시나리오 혼합 금지 (테스트 1개 = 시나리오 1개)
- `test.only` 커밋 금지
