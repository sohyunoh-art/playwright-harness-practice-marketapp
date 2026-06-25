import { test, expect } from '@playwright/test';
import { TEST_USER, TEST_PRODUCTS } from '../fixtures/testData';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

/**
 * Page Object Model 학습 예제.
 * spec 에는 raw 셀렉터(getByTestId)가 전혀 등장하지 않고, POM 메서드/Locator 만 사용한다.
 */
test.describe('POM 패턴', () => {
  test('로그인 → 상품 담기 → 장바구니까지 POM 으로만 검증한다', async ({
    page,
  }) => {
    const product = TEST_PRODUCTS[0];

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_USER.email, TEST_USER.password);

    const productsPage = new ProductsPage(page);
    await productsPage.addProductViaDetail(product.id);

    const cartPage = new CartPage(page);
    await cartPage.goto();
    await expect(cartPage.items()).toHaveCount(1);
    await expect(cartPage.total()).toContainText(product.price.toLocaleString());
  });

  test('잘못된 비밀번호는 POM 의 에러 검증으로 확인한다', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.submit(TEST_USER.email, 'wrong-password');
    await loginPage.expectError();
  });

  test('검색·필터와 수량변경·삭제까지 POM API 로 검증한다', async ({ page }) => {
    const product = TEST_PRODUCTS[0];

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_USER.email, TEST_USER.password);

    const productsPage = new ProductsPage(page);
    await productsPage.goto();
    await productsPage.filterByCategory('식품');
    await expect(productsPage.cards()).toHaveCount(3);
    await productsPage.search('존재하지않는상품명');
    await productsPage.expectEmpty();

    await productsPage.addProductViaDetail(product.id);

    const cartPage = new CartPage(page);
    await cartPage.goto();
    await cartPage.setFirstQuantity(3);
    await expect(cartPage.total()).toContainText(
      (product.price * 3).toLocaleString(),
    );
    await cartPage.removeFirst();
    await cartPage.expectEmpty();
  });
});
