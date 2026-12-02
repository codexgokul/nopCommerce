import { Locator, Page } from "@playwright/test";
// Page Object Model for product selection and product details.
export default class ProductPage {
  page: Page;
  // Product Details Locators
  bookTitle: Locator;
  bookPrice: Locator;
  bookImage: Locator;
  bookDescription: Locator;
  // Initializes the product details locators.
  // @param page - Playwright Page instance provided by the fixture.
  constructor(page: Page) {
    this.page = page;
    // Product Details Locators
    this.bookTitle = page.locator(".product-name h1");
    this.bookPrice = page.locator('span[id^="price-value-"]');
    this.bookImage = page.locator('img[id^="main-product-img-"]');
    this.bookDescription = page.locator('.product-description');
  }
  // Captures the selected book details dynamically.
  // @returns An object containing the book title, price, image source
  // and description for product details comparison.
  async getBookDetails() {
    return {
      title: (await this.bookTitle.innerText()).trim(),
      price: (await this.bookPrice.innerText()).trim(),
      image: await this.bookImage.getAttribute("src"),
      description: (await this.bookDescription.innerText()).trim(),
    };
  }
  // Clicks the selected book title.
  async selectBook(): Promise<void> {
    await this.bookTitle.click();
  }
}