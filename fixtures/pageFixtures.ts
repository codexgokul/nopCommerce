import { test as base } from "@playwright/test";
import HomePage from "../pages/home";
import RegistrationPage from "../pages/registration";
import LoginPage from "../pages/login";
import ProductPage from "../pages/productPage";
import ProductDescriptionPage from "../pages/productDescriptionPage";
import ShoppingCartPage from "../pages/shoppingCartPage";
import CheckoutPage from "../pages/checkoutPage";
import OrderConfirmationPage from "../pages/orderConfirmationPage";
// Defines the page object fixtures available to the test cases.
type PageFixtures = {
  homePage: HomePage;
  registrationPage: RegistrationPage;
  loginPage: LoginPage;
  productPage: ProductPage;
  productDescriptionPage: ProductDescriptionPage;
  shoppingCartPage: ShoppingCartPage;
  checkoutPage: CheckoutPage;
  orderConfirmationPage: OrderConfirmationPage;
};
// Extends the Playwright base test with custom page object fixtures.
// @param page - Playwright Page instance provided for each test.
// @param use - Provides the initialized page object to the test.
export const test = base.extend<PageFixtures>({
  // Initializes the Home page object.
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  // Initializes the Registration page object.
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
  // Initializes the Login page object.
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  // Initializes the Product listing page object.
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  // Initializes the Product details page object.
  productDescriptionPage: async ({ page }, use) => {
    await use(new ProductDescriptionPage(page));
  },
  // Initializes the Shopping cart page object.
  shoppingCartPage: async ({ page }, use) => {
    await use(new ShoppingCartPage(page));
  },
  // Initializes the Checkout page object.
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  // Initializes the Order confirmation page object.
  orderConfirmationPage: async ({ page }, use) => {
    await use(new OrderConfirmationPage(page));
  },
});
// Re-exports Playwright assertions for use in test files.
export { expect } from "@playwright/test";