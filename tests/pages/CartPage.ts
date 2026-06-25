import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model — 장바구니.
 * 수량 변경/삭제/합계/결제 진입 동작을 캡슐화한다.
 */
export class CartPage {
  readonly page: Page;
  private readonly container: Locator;
  private readonly quantityInput: Locator;
  private readonly removeButton: Locator;
  private readonly totalPrice: Locator;
  private readonly checkoutButton: Locator;
  private readonly emptyMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.container = page.getByTestId('cart-container');
    this.quantityInput = page.getByTestId('cart-item-quantity-input');
    this.removeButton = page.getByTestId('cart-item-remove-button');
    this.totalPrice = page.getByTestId('cart-total-price');
    this.checkoutButton = page.getByTestId('cart-checkout-button');
    this.emptyMessage = page.getByTestId('cart-empty-message');
  }

  async goto() {
    await this.page.goto('/cart');
    await expect(this.container).toBeVisible();
  }

  items(): Locator {
    return this.page.getByTestId('cart-item');
  }

  total(): Locator {
    return this.totalPrice;
  }

  async setFirstQuantity(qty: number) {
    await this.quantityInput.first().fill(String(qty));
  }

  async removeFirst() {
    await this.removeButton.first().click();
  }

  async expectEmpty() {
    await expect(this.emptyMessage).toBeVisible();
  }

  async checkout() {
    await this.checkoutButton.click();
    await this.page.waitForURL('/checkout');
  }
}
