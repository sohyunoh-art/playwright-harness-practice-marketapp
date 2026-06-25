import { test, expect } from '@playwright/test';

/**
 * [Healer 연습 #2] 텍스트 셀렉터 안티패턴 / 셀렉터 불일치
 *
 * 증상: getByText 가 요소를 찾지 못해 타임아웃으로 실패한다.
 * 원인: 목록의 담기 버튼 텍스트는 '담기' 인데 '장바구니에 담기'(상세 페이지 문구)로 찾는다.
 *       텍스트 셀렉터는 문구가 조금만 달라도 깨지는 대표적 안티패턴이다.
 * 진단: AGENTS.md Healer 2번 — 셀렉터 문제. data-testid 목록과 대조.
 * 수정: getByText('장바구니에 담기') → getByTestId('product-card-add-button').first()
 *
 * 이 파일은 기본 스위트에서 격리되어 실행되지 않는다(npm run test:healer 로만 실행).
 */
test('상품 담기 (의도적 실패: 텍스트 셀렉터)', async ({ page }) => {
  await page.goto('/products');
  await expect(page.getByTestId('product-list-container')).toBeVisible();
  // ❌ 텍스트 셀렉터 안티패턴 — 의도적으로 깨진 부분
  await page.getByText('장바구니에 담기').first().click();
  await expect(page.getByTestId('header-cart-button')).toContainText('1');
});
