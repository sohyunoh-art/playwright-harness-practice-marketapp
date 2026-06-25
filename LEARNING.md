# LEARNING.md — Playwright E2E 하네스 학습 가이드

이 저장소는 Next.js 14 쇼핑 카트 앱을 대상으로 **Playwright E2E 테스트를 직접 실습**하기 위한 학습용 하네스입니다.
앱 자체(`app/`, `components/`, `store/` …)는 연습 대상이고, 학습의 핵심은 `tests/` 입니다.

---

## 1. 빠른 시작

```bash
npm install
npx playwright install chromium   # 최초 1회 브라우저 다운로드

npm run test:e2e          # 메인 E2E 스위트 전체 실행
npm run test:e2e -- --ui  # UI 모드(타임라인/워치)로 실행
```

- 테스트 전용 dev 서버는 **포트 3100** 에서 Playwright 가 직접 띄우고 소유합니다
  (`playwright.config.ts` 의 `webServer` + `reuseExistingServer:false`).
- 그래서 평소 `npm run dev`(3000)로 다른 작업을 하고 있어도 테스트와 충돌하지 않습니다.
- 포트를 바꾸려면 `TEST_PORT` 환경변수를 주면 됩니다: `TEST_PORT=4200 npm run test:e2e`.

### 주요 npm 스크립트

| 명령 | 설명 |
|------|------|
| `npm run test:e2e` | 메인 스위트 전체 (`tests/e2e`) |
| `npm run test:smoke` | `@smoke` 태그가 붙은 테스트만 (`--grep @smoke`) |
| `npm run test:visual:update` | 시각 회귀 baseline 스냅샷 생성/갱신 |
| `npm run test:healer` | **의도적으로 깨진** 연습용 테스트 실행 (Healer 연습) |
| `npm run build` / `npm run lint` / `npm run typecheck` | 빌드 / 린트 / 타입체크 |

---

## 2. 디렉터리 한눈에 보기

```
tests/
├── e2e/                     # 메인 스위트 (항상 green 유지)
│   ├── auth.spec.ts         # 로그인 성공/실패/인증 가드
│   ├── cart.spec.ts         # 담기/수량변경/삭제/빈 장바구니
│   ├── checkout.spec.ts     # 결제 전체 흐름 + 폼 검증
│   ├── search.spec.ts       # 검색/카테고리 필터/결과 없음
│   ├── pom.spec.ts          # Page Object Model 예제
│   ├── fixtures.spec.ts     # 커스텀 fixture + storageState 재사용
│   ├── advanced.spec.ts     # 네트워크 인터셉트/태그/step/soft assertion
│   └── visual.spec.ts       # 시각 회귀(toHaveScreenshot)
├── pages/                   # POM 클래스 (LoginPage/ProductsPage/CartPage)
├── fixtures/                # testData, appFixtures(커스텀 fixture)
├── helpers/                 # loginAs, addProductToCart 등 재사용 함수
├── healer-practice/         # 일부러 깨진 테스트 (기본 실행 제외)
├── constants.ts             # TEST_PORT / TEST_BASE_URL 단일 소스
└── globalSetup.ts           # 라우트 워밍업(cold-compile flaky 방지)
```

---

## 3. 예제별 학습 포인트

### 3.1 기본 시나리오 (`auth/cart/checkout/search.spec.ts`)
- **원칙**: 모든 인터랙션은 `getByTestId` 로만 한다. 텍스트/CSS 셀렉터 금지.
- 페이지 이동 후에는 `waitForURL` 또는 `expect(...).toBeVisible()` 로 대기한다.
- `search.spec.ts` 는 특정 상품을 `toHaveCount` + `toHaveAttribute('data-product-id', ...)` 로 식별한다
  (텍스트 셀렉터 없이 정확히 검증하는 방법).
- 주의: `toHaveAttribute` 는 여러 요소에 매칭되면 **첫 요소만** 검사한다. `toHaveCount(1)` 로
  단일 요소를 보장한 뒤 `.first()` 로 대상을 명시해야 다건 상황에서 false green 을 피한다.

### 3.2 Page Object Model (`pages/`, `pom.spec.ts`)
- 셀렉터와 액션을 클래스에 **캡슐화**하면 spec 에 raw 셀렉터가 노출되지 않는다.
- 셀렉터가 바뀌어도 POM 한 곳만 고치면 된다(유지보수성).
- `pom.spec.ts` 본문에는 `getByTestId` 가 등장하지 않는 것을 확인해 보라.

### 3.3 커스텀 fixture & storageState (`fixtures/appFixtures.ts`, `fixtures.spec.ts`)
- `base.extend` 로 `authedPage`(이미 로그인된 page) fixture 를 만들어 반복 로그인을 제거한다.
- **storageState** 는 쿠키뿐 아니라 **localStorage 까지** 저장한다. 이 앱은 세션을
  localStorage 에 두므로, 한 번 로그인한 상태를 파일로 저장해 다른 테스트에서 재사용할 수 있다.
- 직접 만든 컨텍스트(`browser.newContext()`)는 config 의 `baseURL` 을 **상속하지 않으므로**
  `TEST_BASE_URL` 로 전체 URL 을 사용한다(흔한 함정).

### 3.4 고급 기능 (`advanced.spec.ts`)
- `page.route('**/stub-data', route => route.fulfill(...))` — 응답을 가짜로 교체(stub).
- `resourceType() === 'image'` 만 `route.abort()` — 특정 리소스만 선택 차단.
- `{ tag: '@smoke' }` + `--grep @smoke` — 부분 실행. `npm run test:smoke` 로 확인.
- `test.step(...)` — 리포트에서 단계별로 보이게 그룹화.
- `expect.soft(...)` — 실패해도 멈추지 않고 여러 검증을 모아서 보고.

### 3.5 시각 회귀 (`visual.spec.ts`)
- `toHaveScreenshot('name.png', { maxDiffPixelRatio })` — 픽셀 비교.
- baseline 이 없으면 실패하므로 **최초 1회** `npm run test:visual:update` 로 생성한다.
- baseline 은 OS/폰트에 민감하다 → 보통 작은·안정적인 요소를 고르고 관용치를 둔다.
- 생성된 스냅샷은 `tests/e2e/visual.spec.ts-snapshots/` 에 저장된다.

---

## 4. Healer 워크플로우 연습 (STEP 8)

`tests/healer-practice/` 에는 **일부러 깨뜨린** 테스트 3종이 있습니다.
메인 스위트에는 포함되지 않으니(격리됨) 안심하고 망가뜨려도 됩니다.

```bash
npm run test:healer    # 3개 모두 의도대로 실패한다
```

| 파일 | 깨진 원인 | Healer 진단 단계 |
|------|-----------|------------------|
| `01-wrong-testid.spec.ts` | 존재하지 않는 testid(`product-search`) | 1) testid 가 실제 컴포넌트에 있는지 |
| `02-text-selector.spec.ts` | 텍스트 셀렉터(`'장바구니에 담기'`)가 목록 버튼(`'담기'`)과 불일치 | 2) 셀렉터/대기 문제 |
| `03-missing-auth-state.spec.ts` | 로그인 없이 보호 페이지 접근 → /login 리다이렉트 | 3) 상태(로그인) 초기화 여부 |

### 연습 절차
1. `npm run test:healer` 로 실패를 확인한다.
2. 실패 메시지와 `playwright-report`(또는 trace)를 읽고 **무엇을 기다리다 실패했는지** 본다.
3. 각 파일 상단 주석의 "수정" 가이드를 보지 말고 먼저 스스로 고쳐 본다.
4. 다시 `npm run test:healer` 로 통과하는지 확인한다.
5. AGENTS.md 의 "Healer 지침" 순서(testid → 대기 → 상태 → trace)와 비교해 본다.

> 팁: 단일 파일만 빠르게 돌리려면
> `npx playwright test --config playwright.healer.config.ts 01-wrong-testid`

---

## 5. 더 해볼 연습 과제

- [ ] `order/[id]` 주문 완료 페이지에 대한 시나리오를 `tests/e2e` 에 추가하기
- [ ] `cartHelper.clearCartViaUI` 를 활용한 "장바구니 비우기 후 재담기" 테스트 작성
- [ ] `auth setup project`(dependencies) 로 storageState 를 한 번만 만들어 전 테스트가 재사용하도록 리팩터링
- [ ] 수량을 0 이하로 입력했을 때의 동작을 정의하고 그에 대한 테스트 추가
- [ ] `--grep-invert` 로 특정 태그 제외 실행 실험
- [ ] `trace: 'on'` 으로 바꿔 모든 테스트의 trace 를 수집하고 `npx playwright show-trace` 로 열어 보기
- [ ] 모바일 뷰포트(`devices['iPhone 13']`) 프로젝트를 추가해 반응형 테스트 해보기

---

## 6. 참고
- 코딩/테스트 규칙: `AGENTS.md`
- 단계별 구축 프롬프트: `PROMPTS.md`
- 진행 기록/학습 노트: `progress.txt`
