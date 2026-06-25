import { test as base, expect, type Page } from '@playwright/test';
import { TEST_USER } from './testData';

/**
 * 커스텀 fixture 학습 예제.
 * base test 를 extend 해 "이미 로그인된 page"(authedPage)를 제공한다.
 * spec 의 beforeEach 에서 매번 로그인 코드를 반복하지 않아도 된다.
 */
type AppFixtures = {
  authedPage: Page;
};

export const test = base.extend<AppFixtures>({
  authedPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.getByTestId('login-email-input').fill(TEST_USER.email);
    await page.getByTestId('login-password-input').fill(TEST_USER.password);
    await page.getByTestId('login-submit-button').click();
    await page.waitForURL('/products');
    await use(page);
  },
});

export { expect };
