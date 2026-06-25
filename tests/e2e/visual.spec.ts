import { test, expect } from '@playwright/test';

/**
 * 시각 회귀(visual regression) 학습 예제.
 * 안정적인 작은 요소(헤더 로고)에 toHaveScreenshot 을 사용한다.
 * 최초 1회 baseline 생성: npx playwright test visual --update-snapshots
 * 이후 일반 실행은 저장된 baseline 과 픽셀 비교한다(maxDiffPixelRatio 로 관용치 부여).
 */
test.describe('시각 회귀', () => {
  test('헤더 로고의 스냅샷이 baseline 과 일치한다', async ({ page }) => {
    await page.goto('/products');
    const logo = page.getByTestId('header-logo');
    await expect(logo).toBeVisible();
    await expect(logo).toHaveScreenshot('header-logo.png', {
      maxDiffPixelRatio: 0.02,
    });
  });
});
