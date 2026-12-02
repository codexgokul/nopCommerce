import { Locator, Page } from "@playwright/test";

// Page Object Model for customer login and guest checkout.
export default class LoginPage {
  private page: Page;
  // Page Heading Locators
  welcomeMessage: Locator;
  loginHeading: Locator;
  // Login Form Locators
  emailField: Locator;
  passwordField: Locator;
  rememberMeCheckbox: Locator;
  // Login Action Locators
  loginButton: Locator;
  // Account Navigation Locators
  myAccountLink: Locator;
  // Guest Checkout Locators
  checkoutAsGuestButton: Locator;
  registerButton: Locator;
  // Initializes the login and guest checkout locators.
  // @param page - Playwright Page instance provided by the fixture.
  constructor(page: Page) {
    this.page = page;
    // Page Heading Locators
    this.welcomeMessage = page.getByText("Welcome, Please Sign In!", {
      exact: true,
    });
    this.loginHeading = page.getByRole("heading", {
      name: "Returning Customer",
      exact: true,
    });
    // Login Form Locators
    this.emailField = page.getByLabel("Email:", { exact: true });
    this.passwordField = page.getByLabel("Password:", { exact: true });
    this.rememberMeCheckbox = page.locator("#RememberMe");
    // Login Action Locators
    this.loginButton = page.getByRole("button", {
      name: "Log in",
      exact: true,
    });
    // Account Navigation Locators
    this.myAccountLink = page.getByRole("link", {
      name: "My account",
      exact: true,
    });
    // Guest Checkout Locators
    this.checkoutAsGuestButton = page.getByRole("button", {
      name: "Checkout as Guest",
      exact: true,
    });
    this.registerButton = page.getByRole("button", {
      name: "Register",
      exact: true,
    });
  }
  // Fills the login form with customer credentials.
  // @param email - Registered customer's email address.
  // @param password - Registered customer's password.
  async fillLoginDetails(email: string, password: string): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
  }
  // Submits the login form using the entered credentials.
  async login(): Promise<void> {
    await this.loginButton.click();
  }
  // Proceeds to checkout without customer authentication.
  async checkoutAsGuest(): Promise<void> {
    await this.checkoutAsGuestButton.click();
  }
}