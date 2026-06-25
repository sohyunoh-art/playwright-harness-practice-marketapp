import { test, expect } from '@playwright/test';
import { TEST_USER } from '../fixtures/testData';
import { loginAs } from '../helpers/authHelper';

/**
 * Playwright 핵심 기능 학습 예제 모음.
 * - page.route 로 네트워크 가로채기(fulfill / 선택적 abort)
 * - 태그(@smoke) 로 부분 실행: npx playwright test --grep @smoke
 * - test.step 으로 단계 그룹화(리포트 가독성)
 * - expect.soft 로 여러 검증을 모아 보고
 */
test.describe('Playwright 고급 기능', () => {
  test('네트워크 인터셉트: page.route 로 응답을 stub 한다', async ({ page }) => {
    // 브라우저가 보내는 /stub-data 요청을 가짜 JSON 으로 응답한다.
    await page.route('**/stub-data', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ value: 42 }),
      });
    });

    await page.goto('/products');
    const data = await page.evaluate(async () => {
      const res = await fetch('/stub-data');
      return res.json() as Promise<{ value: number }>;
    });

    expect(data.value).toBe(42);
  });

  test('네트워크 인터셉트: 이미지 요청만 차단해도 페이지는 동작한다', async ({
    page,
  }) => {
    await page.route('**/*', async (route) => {
      if (route.request().resourceType() === 'image') {
        await route.abort();
      } else {
        await route.continue();
      }
    });

    await page.goto('/products');
    await expect(page.getByTestId('product-list-container')).toBeVisible();
  });

  test(
    '태그 + test.step: 스모크 흐름을 단계로 묶는다',
    { tag: '@smoke' },
    async ({ page }) => {
      await test.step('로그인한다', async () => {
        await loginAs(page, TEST_USER.email, TEST_USER.password);
      });

      await test.step('상품 목록이 노출된다', async () => {
        await expect(page.getByTestId('product-list-container')).toBeVisible();
      });
    },
  );

  test('soft assertion: 여러 검증을 모아 한 번에 보고한다', async ({ page }) => {
    await page.goto('/products');

    await expect.soft(page.getByTestId('product-search-input')).toBeVisible();
    await expect
      .soft(page.getByTestId('product-category-filter'))
      .toBeVisible();
    await expect.soft(page.getByTestId('product-list-container')).toBeVisible();
  });
});
