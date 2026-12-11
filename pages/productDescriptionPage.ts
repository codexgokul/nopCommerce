import { Locator, Page } from "@playwright/test";
// Page Object Model for product details and shopping cart actions.
export default class ProductDescriptionPage {
  private page: Page;
  // Product Details Locators
  bookTitle: Locator;
  bookImage: Locator;
  productPrice: Locator;
  productDescPageSku: Locator;
  // Product Quantity and Add to Cart Locators
  productDescQuantity: Locator;
  addToCartButton: Locator;
  // Shopping Cart and Notification Locators
  shoppingCart: Locator;
  addToCartSuccessMessage: Locator;
  shoppingCartCount: Locator;
  // Navigation Locators
  registerLink: Locator;
  loginLink: Locator;

  // Initializes the product details and shopping cart locators.
  // @param page - Playwright Page instance provided by the fixture.
  constructor(page: Page) {
    this.page = page;
    //Navigation Locators
    this.registerLink = page.getByRole("link", {
      name: "Register",
    });
    this.loginLink = page.getByRole("link", {
      name: "Login",
    });
    // Product Details Locators
    this.bookTitle = page.locator(".product-name h1");
    this.bookImage = page.locator('.gallery img[id^="main-product-img-"]');
    this.productPrice = page.locator('span[id^="price-value-"]');
    this.productDescPageSku = page.locator('span[id^="sku-"]');
    // Product Quantity and Add to Cart Locators
    this.productDescQuantity = page.getByLabel("Enter a quantity", {
      exact: true,
    });
    this.addToCartButton = page.getByRole("button", {
      name: "Add to cart",
      exact: true,
    });
    // Shopping Cart and Notification Locators
    this.shoppingCart = page.getByRole("link", { name: /^Shopping cart/i });
    this.addToCartSuccessMessage = page.getByText(
      "The product has been added to your shopping cart",
      { exact: true },
    );
    this.shoppingCartCount = page.locator(".cart-qty");
  }
  // Captures the displayed product details dynamically.
  // @returns An object containing the product title, SKU, price,
  // quantity and image source for comparison across checkout stages.
  async getProductDetails() {
    return {
      title: (await this.bookTitle.innerText()).trim(),
      sku: (await this.productDescPageSku.innerText()).trim(),
      price: (await this.productPrice.innerText()).trim(),
      quantity: await this.productDescQuantity.inputValue(),
      image: await this.bookImage.getAttribute("src"),
    };
  }
  // Adds the selected product with the current quantity to the shopping cart.
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
  // Navigates to the shopping cart page.
  async navigateToShoppingCart(): Promise<void> {
    await this.shoppingCart.click();
  }
}
