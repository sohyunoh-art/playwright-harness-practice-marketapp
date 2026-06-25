import { test, expect } from '@playwright/test';

/**
 * [Healer 연습 #3] 상태(로그인) 미초기화
 *
 * 증상: cart-container 를 기다리다 타임아웃으로 실패한다.
 * 원인: /cart 는 인증 가드가 걸려 있어 미로그인 상태에서는 /login 으로 리다이렉트된다.
 *       테스트가 로그인(상태 초기화) 없이 곧장 보호 페이지를 검증하려 한다.
 * 진단: AGENTS.md Healer 3번 — 테스트 시작 시 상태(로그인/장바구니)가 초기화됐는지 확인.
 * 수정: beforeEach 에서 loginAs(...) 로 세션을 만든 뒤 /cart 에 접근한다.
 *
 * 이 파일은 기본 스위트에서 격리되어 실행되지 않는다(npm run test:healer 로만 실행).
 */
test('장바구니 접근 (의도적 실패: 로그인 누락)', async ({ page }) => {
  // ❌ 로그인 없이 보호 페이지 접근 — 의도적으로 깨진 부분
  await page.goto('/cart');
  await expect(page.getByTestId('cart-container')).toBeVisible({
    timeout: 5000,
  });
});
