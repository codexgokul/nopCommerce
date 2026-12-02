import { Locator, Page } from "@playwright/test";
import { parsePrice } from "../utils/priceUtil";
// Page Object Model for order confirmation and order information.
export default class OrderConfirmationPage {
  private page: Page;
  //registerLink and loginLink
  registerLink: Locator;
  loginLink: Locator;
  //shoppingCartCount
  shoppingCartCount: Locator;
  // Order Confirmation Locators
  confirmOrderSuccessMessage: Locator;
  orderNumber: Locator;
  orderDetailsLink: Locator;
  orderDetailsContinueButton: Locator;
  // Account Navigation Locators
  logoutHeading: Locator;
  myAccountLink: Locator;
  // Order Information Locators
  orderInformationHeading: Locator;
  orderInformationNumber: Locator;
  // Initializes the order confirmation and order information locators.
  // @param page - Playwright Page instance provided by the fixture.
  constructor(page: Page) {
    this.page = page;
    //registerLink and loginLink
    this.registerLink = page.getByRole("link", {
      name: "Register",
    });
    this.loginLink = page.getByRole("link", {
      name: "Login",
    });
    //shoppingCartCount
    this.shoppingCartCount = page.locator("span.cart-qty");
    // Order Confirmation Locators
    this.confirmOrderSuccessMessage = page.getByRole("heading", {
      name: "Your order has been successfully processed!",
      exact: true,
    });
    this.orderNumber = page.locator("div.order-number");
    this.orderDetailsLink = page.getByRole("link", {
      name: "Click here for order details.",
    });
    this.orderDetailsContinueButton = page.getByRole("button", {
      name: "Continue",
      exact: true,
    });
    // Account Navigation Locators
    this.logoutHeading = page.getByRole("link", {
      name: "Log out",
      exact: true,
    });
    this.myAccountLink = page.getByRole("link", {
      name: "My account",
      exact: true,
    });
    // Order Information Locators
    this.orderInformationHeading = page.getByRole("heading", {
      name: "Order information",
      exact: true,
    });
    this.orderInformationNumber = page.locator("div.order-number");
  }
  // Extracts the generated order number from the confirmation page.
  // @returns The generated order number as a string.
  // @throws Error if the order number is not found.
  async getOrderNumber(): Promise<string> {
    const text = await this.orderNumber.innerText();
    const number = text.match(/\d+/);
    if (!number) {
      throw new Error(`Order number not found: ${text}`);
    }
    return number[0];
  }
  // Navigates back to the homepage after order confirmation.
  async continueToHomePage(): Promise<void> {
    await this.orderDetailsContinueButton.click();
  }
  // Navigates to the completed order information page.
  async navigateToOrderDetails(): Promise<void> {
    await this.orderDetailsLink.click();
  }
  // Extracts the order number from the order information page.
  // @returns The displayed order number as a string.
  // @throws Error if the order number is not found.
  async getOrderInformationNumber(): Promise<string> {
    const text = await this.orderInformationNumber.innerText();
    const number = text.match(/\d+/);
    if (!number) {
      throw new Error(`Order number not found: ${text}`);
    }
    return number[0];
  }
}
