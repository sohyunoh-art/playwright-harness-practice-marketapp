import { test, expect } from '@playwright/test';
import { TEST_USER } from '../fixtures/testData';
import { loginAs } from '../helpers/authHelper';

test.describe('인증', () => {
  test('올바른 계정으로 로그인하면 상품 목록으로 이동한다', async ({ page }) => {
    await loginAs(page, TEST_USER.email, TEST_USER.password);
    await expect(page).toHaveURL('/products');
    await expect(page.getByTestId('product-list-container')).toBeVisible();
  });

  test('잘못된 비밀번호로 로그인하면 에러 메시지가 표시된다', async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('login-email-input').fill(TEST_USER.email);
    await page.getByTestId('login-password-input').fill('wrong-password');
    await page.getByTestId('login-submit-button').click();
    await expect(page.getByTestId('login-error-message')).toBeVisible();
    await expect(page).toHaveURL('/login');
  });

  test('미인증 상태에서 장바구니에 접근하면 로그인으로 리다이렉트된다', async ({
    page,
  }) => {
    await page.goto('/cart');
    await page.waitForURL(/\/login/);
    await expect(page.getByTestId('login-submit-button')).toBeVisible();
  });
});
