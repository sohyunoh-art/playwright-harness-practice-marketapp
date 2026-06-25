import { test, expect } from '@playwright/test';
import { TEST_USER, TEST_PRODUCTS } from '../fixtures/testData';
import { loginAs } from '../helpers/authHelper';
import { addProductToCart } from '../helpers/cartHelper';

test.describe('결제', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, TEST_USER.email, TEST_USER.password);
  });

  test('로그인부터 주문 완료까지 전체 흐름이 동작한다', async ({ page }) => {
    const product = TEST_PRODUCTS[0];
    await addProductToCart(page, product.id);

    await page.goto('/cart');
    await expect(page.getByTestId('cart-checkout-button')).toBeVisible();
    await page.getByTestId('cart-checkout-button').click();

    await page.waitForURL('/checkout');
    await page.getByTestId('checkout-name-input').fill('홍길동');
    await page.getByTestId('checkout-address-input').fill('서울시 강남구 1번지');
    await page.getByTestId('checkout-phone-input').fill('010-1234-5678');
    await page.getByTestId('checkout-submit-button').click();

    await page.waitForURL(/\/order\/.+/);
    await expect(page.getByTestId('order-confirm-message')).toBeVisible();
    await expect(page.getByTestId('order-id-display')).not.toBeEmpty();
    await expect(page.getByTestId('order-total-price')).toContainText(
      product.price.toLocaleString(),
    );
  });

  test('배송 정보를 입력하지 않으면 주문을 제출할 수 없다', async ({ page }) => {
    const product = TEST_PRODUCTS[0];
    await addProductToCart(page, product.id);

    await page.goto('/checkout');
    await expect(page.getByTestId('checkout-submit-button')).toBeDisabled();
  });
});
