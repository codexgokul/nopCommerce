import { Locator, Page } from "@playwright/test";

// Page Object Model for homepage and header navigation.
export default class HomePage {
  private page: Page;

  // Header Navigation Locators
  registerLink: Locator;
  loginLink: Locator;
  shoppingCartLink: Locator;
  logoutLink: Locator;
  myAccountLink: Locator;
  // Category Navigation Locator
  bookCategoryLink: Locator;
  // Login Locator
  loginButton: Locator;

  // Initializes the homepage locators.
  // @param page - Playwright Page instance provided by the fixture.
  constructor(page: Page) {
    this.page = page;
    // Header Navigation Locators
    this.registerLink = page.getByRole("link", {
      name: "Register",
      exact: true,
    });
    this.loginLink = page.getByRole("link", { name: "Log in", exact: true });
    this.shoppingCartLink = page.getByRole("link", { name: "Shopping cart" });
    this.logoutLink = page.getByRole("link", { name: "Log out", exact: true });
    this.myAccountLink = page.getByRole("link", {
      name: "My account",
      exact: true,
    });
    // Category Navigation Locator
    this.bookCategoryLink = page.getByRole("link", {
      name: "Books",
      exact: true,
    });
    // Login Locator
    this.loginButton = page.getByRole("button", {
      name: "Log in",
      exact: true,
    });
  }
  // Navigates to the homepage using the configured baseURL.
  async navigateToHomePage(): Promise<void> {
    await this.page.goto("/");
  }
  // Navigates to the customer registration page.
  async navigateToRegister(): Promise<void> {
    await this.registerLink.click();
  }
  // Logs out the currently authenticated customer.
  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
  // Navigates to the customer login page.
  async navigateToLogin(): Promise<void> {
    await this.loginLink.click();
  }
  // Navigates to the Books category listing page.
  async navigateToBooks(): Promise<void> {
    await this.bookCategoryLink.click();
  }
}
