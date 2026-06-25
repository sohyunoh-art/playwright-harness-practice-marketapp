import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '../fixtures/appFixtures';
import { TEST_USER } from '../fixtures/testData';
import { TEST_BASE_URL } from '../constants';

/**
 * (1) 커스텀 fixture(authedPage)로 로그인 단계를 제거하는 예제.
 */
test.describe('커스텀 fixture: authedPage', () => {
  test('로그인 코드 없이 보호 페이지(장바구니)에 접근한다', async ({
    authedPage,
  }) => {
    await authedPage.goto('/cart');
    await expect(authedPage.getByTestId('cart-container')).toBeVisible();
  });
});

/**
 * (2) storageState 재사용 예제.
 * 한 번 로그인한 컨텍스트의 storageState(쿠키 + localStorage 세션)를 추출해,
 * 그 상태로 만든 새 컨텍스트는 로그인 없이 보호 페이지에 접근할 수 있음을 보여준다.
 * - storageState() 는 객체로도 반환되어 파일 없이 바로 재사용할 수 있다(여기서는 객체 사용).
 * - 직접 만든 컨텍스트는 config 의 baseURL 을 상속하지 않으므로 전체 URL(TEST_BASE_URL)을 쓴다.
 * - 학습용으로 파일(tests/.auth/user.json)에도 저장해 두니 내용을 열어 보면 좋다.
 */
test.describe('storageState 재사용', () => {
  test('저장한 storageState 로 로그인 없이 접근한다', async ({ browser }) => {
    // 1) 로그인한 컨텍스트에서 상태를 추출한다.
    const authContext = await browser.newContext();
    const authPage = await authContext.newPage();
    await authPage.goto(`${TEST_BASE_URL}/login`);
    await authPage.getByTestId('login-email-input').fill(TEST_USER.email);
    await authPage.getByTestId('login-password-input').fill(TEST_USER.password);
    await authPage.getByTestId('login-submit-button').click();
    await authPage.waitForURL('**/products');

    const storageStatePath = path.join(__dirname, '..', '.auth', 'user.json');
    fs.mkdirSync(path.dirname(storageStatePath), { recursive: true });
    // 객체이자 파일로 동시에 저장(localStorage 세션 포함).
    const state = await authContext.storageState({ path: storageStatePath });
    await authContext.close();

    // 2) 추출한 상태로 새 컨텍스트를 만들면 로그인 없이 보호 페이지에 접근된다.
    const reusedContext = await browser.newContext({ storageState: state });
    const reusedPage = await reusedContext.newPage();
    await reusedPage.goto(`${TEST_BASE_URL}/cart`);
    await expect(reusedPage.getByTestId('cart-container')).toBeVisible();
    await reusedContext.close();
  });
});
