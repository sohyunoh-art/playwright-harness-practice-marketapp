import { test, expect } from '@playwright/test';

/**
 * 상품 검색/필터 시나리오.
 * /products 는 인증 가드가 없으므로 로그인 없이 접근한다.
 * 특정 상품 식별은 product-card testid + data-product-id 속성으로 확인한다(CSS/텍스트 셀렉터 회피).
 */
test.describe('상품 검색/필터', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/products');
    await expect(page.getByTestId('product-list-container')).toBeVisible();
  });

  test('이름으로 검색하면 일치하는 상품만 표시된다', async ({ page }) => {
    await page.getByTestId('product-search-input').fill('이어폰');

    await expect(page.getByTestId('product-card')).toHaveCount(1);
    // toHaveCount(1) 로 단일 요소임을 보장한 뒤, .first() 로 대상을 명시한다
    // (toHaveAttribute 는 여러 요소일 때 첫 요소만 검사하므로 의도를 분명히 한다).
    await expect(page.getByTestId('product-card').first()).toHaveAttribute(
      'data-product-id',
      'prod_001',
    );
  });

  test('카테고리 필터를 적용하면 해당 카테고리 상품만 표시된다', async ({
    page,
  }) => {
    await page.getByTestId('product-category-filter').selectOption('식품');

    // 식품 카테고리는 prod_007/008/009 총 3개
    await expect(page.getByTestId('product-card')).toHaveCount(3);
  });

  test('검색어와 카테고리를 함께 적용하면 교집합만 표시된다', async ({
    page,
  }) => {
    await page.getByTestId('product-category-filter').selectOption('의류');
    await page.getByTestId('product-search-input').fill('청바지');

    await expect(page.getByTestId('product-card')).toHaveCount(1);
    // toHaveCount(1) 로 단일 요소임을 보장한 뒤, .first() 로 대상을 명시한다
    // (toHaveAttribute 는 여러 요소일 때 첫 요소만 검사하므로 의도를 분명히 한다).
    await expect(page.getByTestId('product-card').first()).toHaveAttribute(
      'data-product-id',
      'prod_006',
    );
  });

  test('일치하는 상품이 없으면 안내 메시지가 표시된다', async ({ page }) => {
    await page.getByTestId('product-search-input').fill('존재하지않는상품명');

    await expect(page.getByTestId('product-card')).toHaveCount(0);
    await expect(page.getByTestId('product-search-empty')).toBeVisible();
  });
});
