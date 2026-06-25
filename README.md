# 🛒 Playwright E2E 테스트 하네스 — 쇼핑 카트 연습 프로젝트

Next.js 14 쇼핑 카트 앱을 대상으로 **Playwright End-to-End 테스트를 직접 만들어 보며 학습**하기 위한 연습용 프로젝트입니다.

> 작은 쇼핑몰(로그인 → 상품 탐색 → 장바구니 → 결제 → 주문완료)을 만들어 두고,
> 그 위에서 Playwright의 다양한 기능을 실제로 실험해 볼 수 있도록 구성했습니다.

---

## 🎯 이 프로젝트를 만든 목적

- **Playwright E2E 테스트 학습**: 단순 예제가 아니라, 실제 동작하는 앱 위에서 로그인·상태관리·라우팅 가드까지 갖춘 환경에서 테스트를 작성·실행해 본다.
- **좋은 테스트 습관 익히기**: `data-testid` 기반 셀렉터, 명시적 대기, 테스트 격리 등 견고한 E2E 패턴을 몸에 익힌다.
- **다양한 기능 실험장**: Page Object Model, 커스텀 fixture, `storageState` 인증 재사용, 네트워크 인터셉트, 태그/그룹화, 시각 회귀(스크린샷)까지 한곳에서 실습한다.
- **Healer 연습**: 일부러 깨뜨린 테스트를 진단·수정하며 "실패하는 테스트를 고치는" 흐름을 연습한다.

---

## 🧰 기술 스택

| 역할 | 선택 |
|------|------|
| 프레임워크 | Next.js 14 (App Router) |
| 언어 | TypeScript (strict) |
| 스타일 | vanilla-extract (`*.css.ts`) |
| 상태관리 | zustand (+ persist) |
| 데이터 | `/data/*.json` 목 데이터 (DB 없음) |
| 테스트 | Playwright |

---

## 🚀 시작하기

### 요구사항
- Node.js 20+ (개발 시 v20.20.2 사용)
- npm

### 설치
```bash
git clone https://github.com/sohyunoh-art/playwright-harness-practice-marketapp.git
cd playwright-harness-practice-marketapp

npm install
npx playwright install chromium   # 최초 1회: 테스트용 브라우저 다운로드
```

### 앱 직접 띄워 보기 (선택)
```bash
npm run dev      # http://localhost:3000
```
테스트 계정: `test@example.com` / `password123`

> 참고: **E2E 테스트는 위 dev 서버가 없어도 됩니다.** Playwright가 전용 포트(3100)에 서버를
> 알아서 띄우고 끄기 때문에, 평소 `npm run dev`(3000)로 작업 중이어도 충돌하지 않습니다.

---

## ✅ 테스트 실행

```bash
npm run test:e2e            # 메인 E2E 스위트 전체 (현재 23개, 모두 통과)
npm run test:e2e -- --ui   # UI 모드 — 시각적으로 골라 돌리고 타임라인 탐색 (학습에 가장 좋음)
npm run test:smoke         # @smoke 태그만 빠르게
npx playwright show-report # 직전 실행의 HTML 리포트 열기 (스크린샷/trace 포함)
```

### 자주 쓰는 변형
```bash
npx playwright test cart          # 파일명에 'cart' 포함된 것만
npx playwright test -g "수량"     # 테스트 제목으로 필터
npx playwright test --headed      # 실제 브라우저 창을 띄워서
npx playwright test --debug       # 한 스텝씩 디버깅
```

### 전체 npm 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 (포트 3000) |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript 타입 체크 |
| `npm run test:e2e` | 메인 E2E 스위트 |
| `npm run test:smoke` | `@smoke` 태그만 |
| `npm run test:visual:update` | 시각 회귀 baseline 스냅샷 생성/갱신 |
| `npm run test:healer` | **의도적으로 깨진** 연습용 테스트 (Healer 연습) |

---

## 📁 디렉터리 구조

```
.
├── app/                     # Next.js App Router 페이지
│   ├── login/               # 로그인
│   ├── products/            # 상품 목록 + [id] 상세
│   ├── cart/                # 장바구니
│   ├── checkout/            # 결제
│   └── order/[id]/          # 주문 완료
├── components/              # Button, Header, ProductCard, CartItem
├── store/cartStore.ts       # zustand 장바구니 (localStorage persist)
├── lib/                     # auth, useAuthGuard, orders
├── data/                    # products.json(9개), users.json(2계정)
├── styles/                  # vanilla-extract 토큰/글로벌
├── tests/
│   ├── e2e/                 # 메인 스위트 (항상 green 유지)
│   │   ├── auth.spec.ts        # 로그인 성공/실패/가드
│   │   ├── cart.spec.ts        # 담기/수량/삭제/빈 장바구니
│   │   ├── checkout.spec.ts    # 결제 전체 흐름 + 폼 검증
│   │   ├── search.spec.ts      # 검색/카테고리/결과없음
│   │   ├── pom.spec.ts         # Page Object Model 예제
│   │   ├── fixtures.spec.ts    # 커스텀 fixture + storageState 재사용
│   │   ├── advanced.spec.ts    # 네트워크 인터셉트/태그/step/soft
│   │   └── visual.spec.ts      # 시각 회귀(toHaveScreenshot)
│   ├── pages/               # POM 클래스 (Login/Products/Cart)
│   ├── fixtures/            # testData, appFixtures(커스텀 fixture)
│   ├── helpers/             # loginAs, addProductToCart 등
│   ├── healer-practice/     # 일부러 깨진 테스트 (기본 실행 제외)
│   ├── constants.ts         # TEST_PORT / TEST_BASE_URL 단일 소스
│   └── globalSetup.ts       # 라우트 워밍업(cold-compile flaky 방지)
├── playwright.config.ts        # 메인 설정 (포트 3100 격리)
├── playwright.healer.config.ts # Healer 연습 전용 설정
├── AGENTS.md                # 코딩/테스트 규칙 (셀렉터·data-testid 규약 등)
├── PROMPTS.md               # 단계별(STEP 1~8) 구축 프롬프트 기록
└── LEARNING.md              # 📖 예제별 상세 학습 가이드
```

---

## 📚 무엇을 실습할 수 있나

메인 스위트(`tests/e2e/`)에 학습 주제별 예제가 들어 있습니다. 각 예제의 자세한 설명은 **[LEARNING.md](./LEARNING.md)** 참고.

| 주제 | 파일 | 핵심 |
|------|------|------|
| 기본 시나리오 | `auth/cart/checkout/search.spec.ts` | `data-testid`만 사용, 명시적 대기 |
| Page Object Model | `pages/*`, `pom.spec.ts` | 셀렉터/액션 캡슐화 |
| 커스텀 fixture | `appFixtures.ts`, `fixtures.spec.ts` | 반복 로그인 제거 |
| storageState 재사용 | `fixtures.spec.ts` | localStorage 세션까지 저장→재사용 |
| 네트워크 인터셉트 | `advanced.spec.ts` | `page.route` stub / 선택적 abort |
| 태그·step·soft | `advanced.spec.ts` | `@smoke` grep, `test.step`, `expect.soft` |
| 시각 회귀 | `visual.spec.ts` | `toHaveScreenshot` + baseline |

---

## 🩺 Healer 연습 (실패하는 테스트 고치기)

`tests/healer-practice/`에는 **일부러 깨뜨린** 테스트 3종이 있습니다. 메인 스위트와 격리되어 있으니 안심하고 망가뜨려도 됩니다.

```bash
npm run test:healer    # 3개 모두 의도대로 실패한다
```

| 파일 | 깨진 원인 | 진단 포인트 |
|------|-----------|------------|
| `01-wrong-testid.spec.ts` | 존재하지 않는 testid | testid가 실제로 있는지 |
| `02-text-selector.spec.ts` | 텍스트 셀렉터 안티패턴 | 셀렉터 불일치 |
| `03-missing-auth-state.spec.ts` | 로그인 없이 보호 페이지 접근 | 상태(로그인) 초기화 |

각 파일 상단 주석에 "왜 깨지는지 + 어떻게 고치는지"가 적혀 있습니다. 자세한 연습 절차는 [LEARNING.md](./LEARNING.md)의 *Healer 워크플로우* 섹션 참고.

---

## 🧭 테스트 작성 규칙 (요약)

자세한 규약은 [AGENTS.md](./AGENTS.md)에 있습니다.

- 모든 인터랙티브 요소에 `data-testid` 부여, 테스트는 `getByTestId`만 사용
- 텍스트/CSS 셀렉터 금지 (`getByText`, `.locator('.class')` ❌)
- 하드코딩 대기 금지 (`waitForTimeout` ❌) → `waitForURL` / `toBeVisible`로 대기
- 테스트 1개 = 시나리오 1개, `test.only` 커밋 금지

---

## 📖 함께 보면 좋은 문서

- **[LEARNING.md](./LEARNING.md)** — 예제별 학습 포인트, 실행법, 추가 연습 과제
- **[AGENTS.md](./AGENTS.md)** — 코딩/테스트 컨벤션, `data-testid` 전체 목록
- **[PROMPTS.md](./PROMPTS.md)** — 이 앱을 단계별(STEP 1~8)로 구축한 프롬프트 기록

---

## 📝 라이선스

학습용 개인 프로젝트입니다.
