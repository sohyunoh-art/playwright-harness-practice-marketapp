import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model — 로그인 페이지.
 * 셀렉터(getByTestId)와 액션을 캡슐화해 spec 에서 raw 셀렉터를 노출하지 않는다.
 */
export class LoginPage {
  readonly page: Page;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('login-email-input');
    this.passwordInput = page.getByTestId('login-password-input');
    this.submitButton = page.getByTestId('login-submit-button');
    this.errorMessage = page.getByTestId('login-error-message');
  }

  async goto() {
    await this.page.goto('/login');
    await expect(this.submitButton).toBeVisible();
  }

  /** 로그인 후 /products 로의 이동까지 대기한다. */
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    await this.page.waitForURL('/products');
  }

  /** 실패 케이스용: 이동을 기다리지 않고 입력/제출만 한다. */
  async submit(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectError() {
    await expect(this.errorMessage).toBeVisible();
  }
}
