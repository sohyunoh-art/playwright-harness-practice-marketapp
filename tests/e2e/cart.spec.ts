import { test, expect } from '@playwright/test';
import { TEST_USER, TEST_PRODUCTS } from '../fixtures/testData';
import { loginAs } from '../helpers/authHelper';
import { addProductToCart } from '../helpers/cartHelper';

test.describe('장바구니', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, TEST_USER.email, TEST_USER.password);
  });

  test('상품을 담으면 헤더 장바구니 카운트가 증가한다', async ({ page }) => {
    await page.goto('/products');
    await expect(page.getByTestId('product-list-container')).toBeVisible();
    await page.getByTestId('product-card-add-button').first().click();
    await expect(page.getByTestId('header-cart-button')).toContainText('1');
  });

  test('장바구니에서 수량을 변경하면 총액에 반영된다', async ({ page }) => {
    const product = TEST_PRODUCTS[0];
    await addProductToCart(page, product.id);
    await page.goto('/cart');
    await expect(page.getByTestId('cart-container')).toBeVisible();

    await page.getByTestId('cart-item-quantity-input').fill('2');

    const expectedTotal = (product.price * 2).toLocaleString();
    await expect(page.getByTestId('cart-total-price')).toContainText(
      expectedTotal,
    );
  });

  test('아이템을 삭제하면 장바구니에서 제거된다', async ({ page }) => {
    const product = TEST_PRODUCTS[0];
    await addProductToCart(page, product.id);
    await page.goto('/cart');
    await expect(page.getByTestId('cart-item')).toHaveCount(1);

    await page.getByTestId('cart-item-remove-button').click();

    await expect(page.getByTestId('cart-item')).toHaveCount(0);
    await expect(page.getByTestId('cart-empty-message')).toBeVisible();
  });

  test('빈 장바구니에서는 안내 메시지가 표시된다', async ({ page }) => {
    await page.goto('/cart');
    await expect(page.getByTestId('cart-empty-message')).toBeVisible();
  });
});
