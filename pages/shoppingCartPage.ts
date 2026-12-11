import { Locator, Page } from "@playwright/test";
import { parsePrice } from "../utils/priceUtil";
// Page Object Model for shopping cart management and checkout navigation.
export default class ShoppingCartPage {
  page: Page;
  //shoppingCartLink
  shoppingCartCount: Locator;
  // loginLink and registerLink locators for guest checkout verification
  loginLink: Locator
  registerLink: Locator;

  // Product Details Locators
  bookImage: Locator;
  bookTitle: Locator;
  productSku: Locator;
  productPrice: Locator;
  productLineTotal: Locator;
  // Cart Management Locators
  removeFromCartButtons: Locator;
  updateQuantitiesButtons: Locator;
  // Cart Price Summary Locators
  subtotal: Locator;
  shipping: Locator;
  tax: Locator;
  cartTotal: Locator;
  // Checkout Locators
  termAndConditionsCheckbox: Locator;
  checkoutButton: Locator;
  // Initializes the shopping cart and checkout locators.
  // @param page - Playwright Page instance provided by the fixture.
  constructor(page: Page) {
    this.page = page;
    // loginLink and registerLink locators for guest checkout verification
    this.loginLink = page.getByRole("link", { name: "Log in", exact: true });
    this.registerLink = page.getByRole("link", { name: "Register", exact: true });
    //shoppingCartCount
    this.shoppingCartCount = page.locator("span.cart-qty");
    // Product Details Locators
    this.bookImage = page.locator("td.product-picture img");
    this.bookTitle = page.locator("a.product-name");
    this.productSku = page.locator("span.sku-number");
    this.productPrice = page.locator("span.product-unit-price");
    this.productLineTotal = page.locator("span.product-subtotal");
    // Cart Management Locators
    this.removeFromCartButtons = page.getByRole("button", {
      name: "remove-btn",
    });
    this.updateQuantitiesButtons = page.locator('input[id^="itemquantity"]');
    // Cart Price Summary Locators
    this.subtotal = page
      .getByRole("row")
      .filter({ hasText: "Sub-Total:" })
      .locator("span.value-summary");
    this.shipping = page
      .getByRole("row")
      .filter({ hasText: "Shipping:" })
      .locator("span.value-summary");
    this.tax = page
      .getByRole("row")
      .filter({ hasText: "Tax:" })
      .locator("span.value-summary");
    this.cartTotal = page
      .getByRole("row")
      .filter({ hasText: "Cart Total:" })
      .locator("span.value-summary");
    // Checkout Locators
    this.termAndConditionsCheckbox = page.getByLabel(
      "I agree with the terms of service and I adhere to them unconditionally",
    );
    this.checkoutButton = page.getByRole("button", {
      name: "Checkout",
      exact: true,
    });
  }
  // Captures the product details displayed in the shopping cart.
  // @returns An object containing the product title, SKU, unit price,
  // quantity, line total and image source for checkout comparison.
  async getCartProductDetails() {
    return {
      title: (await this.bookTitle.innerText()).trim(),
      sku: (await this.productSku.innerText()).trim(),
      price: parsePrice(await this.productPrice.innerText()),
      quantity: Number(await this.updateQuantitiesButtons.inputValue()),
      lineTotal: parsePrice(await this.productLineTotal.innerText()),
      image: await this.bookImage.getAttribute("src"),
    };
  }
  // Captures the price summary displayed in the shopping cart.
  // @returns An object containing the numeric subtotal and displayed
  // shipping, tax and cart total values as strings.
  async getCartPriceSummary() {
    return {
      subtotal: parsePrice(await this.subtotal.innerText()),
      shipping: (await this.shipping.innerText()).trim(),
      tax: (await this.tax.innerText()).trim(),
      total: (await this.cartTotal.innerText()).trim(),
    };
  }
  // Accepts the terms and conditions required to proceed with checkout.
  async acceptTermsAndConditions(): Promise<void> {
    await this.termAndConditionsCheckbox.check();
  }
  // Initiates the checkout process from the shopping cart.
  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}