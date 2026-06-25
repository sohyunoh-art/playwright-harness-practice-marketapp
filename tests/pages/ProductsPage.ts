import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model — 상품 목록/상세.
 * 목록의 검색·필터와 상세 페이지에서의 담기 동작을 캡슐화한다.
 */
export class ProductsPage {
  readonly page: Page;
  private readonly listContainer: Locator;
  private readonly searchInput: Locator;
  private readonly categoryFilter: Locator;
  private readonly emptyMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.listContainer = page.getByTestId('product-list-container');
    this.searchInput = page.getByTestId('product-search-input');
    this.categoryFilter = page.getByTestId('product-category-filter');
    this.emptyMessage = page.getByTestId('product-search-empty');
  }

  async goto() {
    await this.page.goto('/products');
    await expect(this.listContainer).toBeVisible();
  }

  /** 화면에 보이는 상품 카드 Locator. */
  cards(): Locator {
    return this.page.getByTestId('product-card');
  }

  async search(term: string) {
    await this.searchInput.fill(term);
  }

  async filterByCategory(category: string) {
    await this.categoryFilter.selectOption(category);
  }

  async expectEmpty() {
    await expect(this.emptyMessage).toBeVisible();
  }

  /** 상세 페이지로 이동해 장바구니에 담는다. */
  async addProductViaDetail(productId: string) {
    await this.page.goto(`/products/${productId}`);
    const addButton = this.page.getByTestId('product-detail-add-button');
    await expect(addButton).toBeVisible();
    await addButton.click();
  }
}
