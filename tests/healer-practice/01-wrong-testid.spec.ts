import { test, expect } from '@playwright/test';

/**
 * [Healer 연습 #1] data-testid 불일치
 *
 * 증상: 액션이 30초 타임아웃으로 실패한다.
 * 원인: 실제 컴포넌트의 testid 는 'product-search-input' 인데
 *       테스트는 존재하지 않는 'product-search' 를 찾고 있다.
 * 진단: AGENTS.md Healer 1번 — data-testid 가 실제 컴포넌트에 존재하는지 확인.
 * 수정: getByTestId('product-search') → getByTestId('product-search-input')
 *
 * 이 파일은 기본 스위트에서 격리되어 실행되지 않는다(npm run test:healer 로만 실행).
 */
test('상품 검색 입력 (의도적 실패: 잘못된 testid)', async ({ page }) => {
  await page.goto('/products');
  // ❌ 잘못된 testid — 의도적으로 깨진 부분
  await page.getByTestId('product-search').fill('이어폰');
  await expect(page.getByTestId('product-card')).toHaveCount(1);
});
