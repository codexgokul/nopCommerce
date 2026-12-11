import { Locator, Page } from "@playwright/test";
// Page Object Model for customer registration.
export default class RegistrationPage {
  page: Page;
  // Personal Details Locators
  firstName: Locator;
  lastName: Locator;
  email: Locator;
  companyField: Locator;
  newsletterCheckbox: Locator;
  // Password Locators
  password: Locator;
  confirmPassword: Locator;
  // Registration Action Locators
  myAccountLink: Locator;
  logoutLink: Locator;
  registerButton: Locator;
  registrationSuccessMessage: Locator;
  continueButton: Locator;
  // Initializes the customer registration locators.
  // @param page - Playwright Page instance provided by the fixture.
  constructor(page: Page) {
    this.page = page;
    // Personal Details Locators
    this.firstName = page.getByLabel("First name:", { exact: true });
    this.lastName = page.getByLabel("Last name:", { exact: true });
    this.email = page.getByLabel("Email:", { exact: true });
    this.companyField = page.getByLabel("Company:", { exact: true });
    this.newsletterCheckbox = page.getByRole("checkbox", {
      name: "Newsletter",
    });
    // Password Locators
    this.password = page.getByLabel("Password:", { exact: true });
    this.confirmPassword = page.getByLabel("Confirm password:", {
      exact: true,
    });
    // Registration Action Locators
    this.myAccountLink = page.getByRole("link", {
      name: "My account",
      exact: true,
    });
    this.logoutLink = page.getByRole("link", {
      name: "Logout",
      exact: true,
    });
    this.registerButton = page.getByRole("button", {
      name: "Register",
      exact: true,
    });
    this.registrationSuccessMessage = page.getByText(
      "Your registration completed",
    );
    this.continueButton = page.getByRole("button", {
      name: "Continue",
      exact: true,
    });
  }
  // Fills the mandatory customer registration details.
  // @param firstName - Customer's first name.
  // @param lastName - Customer's last name.
  // @param email - Customer's email address.
  // @param password - Password for the customer account.
  // @param confirmPassword - Password confirmation value.
  async fillRegistrationDetails(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    confirmPassword: string,
  ): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(confirmPassword);
  }
  // Submits the registration form with the entered details.
  async register(): Promise<void> {
    await this.registerButton.click();
  }
  // Navigates to the homepage after registration.
  async continueToHomePage(): Promise<void> {
    await this.continueButton.click();
  }
}
