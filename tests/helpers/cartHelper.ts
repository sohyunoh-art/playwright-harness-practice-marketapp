import { expect, type Page } from '@playwright/test';

/** 상품 상세 페이지로 이동해 장바구니에 담는다. */
export async function addProductToCart(page: Page, productId: string) {
  await page.goto(`/products/${productId}`);
  await expect(page.getByTestId('product-detail-add-button')).toBeVisible();
  await page.getByTestId('product-detail-add-button').click();
}

/** 장바구니의 모든 아이템을 UI에서 삭제한다. */
export async function clearCartViaUI(page: Page) {
  await page.goto('/cart');
  await expect(page.getByTestId('cart-container')).toBeVisible();
  while ((await page.getByTestId('cart-item-remove-button').count()) > 0) {
    await page.getByTestId('cart-item-remove-button').first().click();
  }
  await expect(page.getByTestId('cart-empty-message')).toBeVisible();
}
