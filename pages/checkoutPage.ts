import { Locator, Page } from "@playwright/test";
import { parsePrice } from "../utils/priceUtil";

export default class CheckoutPage {
  private page: Page;
  // checkout step headings locator
  checkoutStepHeadings: Locator;

  //cart count,login link and register link locators
  shoppingCartCount: Locator;
  loginLink: Locator;
  registerLink: Locator;

  // Billing Address Locators
  billingAddressHeading: Locator;
  firstNameField: Locator;
  lastNameField: Locator;
  emailField: Locator;
  companyField: Locator;
  countryDropdown: Locator;
  stateDropdown: Locator;
  cityField: Locator;
  address1Field: Locator;
  address2Field: Locator;
  zipCodeField: Locator;
  phoneNumberField: Locator;
  faxNumberField: Locator;
  shipToTheSameAddressCheckbox: Locator;
  billingContinueButton: Locator;

  // Shipping Address Locators
  shippingAddressHeading: Locator;
  shippingAddressContinueButton: Locator;
  selectedShippingMethod: Locator;
  selectedPaymentMethod: Locator;

  // Shipping Method Locators
  shippingMethodHeading: Locator;
  groundShippingOption: Locator;
  shippingMethodContinueButton: Locator;

  // Payment Method Locators
  paymentMethodHeading: Locator;
  checkMoneyOrderRadioButton: Locator;
  paymentMethodContinueButton: Locator;

  // Payment Information Locators
  paymentInformationHeading: Locator;
  paymentInformationMessage: Locator;
  paymentInformationContinueButton: Locator;

  // Confirm Order - Address Locators
  confirmOrderHeading: Locator;
  billingAddress: Locator;
  shippingAddress: Locator;

  // Confirm Order - Product Locators
  confirmOrderBookImage: Locator;
  confirmOrderBookTitle: Locator;
  confirmOrderSku: Locator;
  confirmOrderPrice: Locator;
  confirmOrderQuantity: Locator;

  // Confirm Order - Price Summary Locators
  confirmOrderSubTotal: Locator;
  confirmOrderShipping: Locator;
  confirmOrderTax: Locator;
  confirmOrderTotal: Locator;
  rewardPoints: Locator;
  confirmOrderLineTotal: Locator;

  // Confirm Order - Submission Locator
  confirmOrderConfirmButton: Locator;
  //CheckOut Page Heading Locator
  logoutHeading: Locator;
  myAccountLink: Locator;
  //shipping delay message locator
  shippingDelayMessage: Locator;

  // Initializes checkout locators using the current browser page.
  // @param page - Playwright Page instance supplied by the fixture.
  constructor(page: Page) {
    this.page = page;
    // checkout step headings locator
    this.checkoutStepHeadings = page.locator("#checkout-steps .step-title");
    // Billing Address Locators
    this.billingAddressHeading = page.getByRole("heading", {
      name: "Billing Address",
      exact: true,
    });
    this.shoppingCartCount = page.locator(".cart-qty");
    this.loginLink = page.getByRole("link", { name: "Log in", exact: true });
    this.registerLink = page.getByRole("link", { name: "Register", exact: true });
    this.firstNameField = page.locator("#BillingNewAddress_FirstName");
    this.lastNameField = page.locator("#BillingNewAddress_LastName");
    this.emailField = page.locator("#BillingNewAddress_Email");
    this.companyField = page.locator("#BillingNewAddress_Company");
    this.countryDropdown = page.locator("#BillingNewAddress_CountryId");
    this.stateDropdown = page.locator("#BillingNewAddress_StateProvinceId");
    this.cityField = page.locator("#BillingNewAddress_City");
    this.address1Field = page.locator("#BillingNewAddress_Address1");
    this.address2Field = page.locator("#BillingNewAddress_Address2");
    this.zipCodeField = page.locator("#BillingNewAddress_ZipPostalCode");
    this.phoneNumberField = page.locator("#BillingNewAddress_PhoneNumber");
    this.faxNumberField = page.locator("#BillingNewAddress_FaxNumber");
    this.shipToTheSameAddressCheckbox = page.getByLabel(
      "Ship to the same address",
    );
    this.billingContinueButton = page.locator(
      'button[onclick*="Billing.save()"]',
    );
    // Shipping Address Locators
    this.shippingAddressHeading = page.getByRole("heading", {
      name: "Shipping Address",
      exact: true,
    });
    this.shippingAddressContinueButton = page.locator(
      'button[onclick*="Shipping.save()"]',
    );
    this.selectedShippingMethod = page.locator(".shipping-method .method-list");
    this.selectedPaymentMethod = page.locator(".payment-method .method-list");

    // Shipping Method Locators
    this.shippingMethodHeading = page.getByRole("heading", {
      name: "Shipping Method",
      exact: true,
    });
    this.groundShippingOption = page.getByRole("radio", { name: /^Ground\b/ });
    this.shippingMethodContinueButton = page.locator(
      "button.shipping-method-next-step-button",
    );

    // Payment Method Locators
    this.paymentMethodHeading = page.getByRole("heading", {
      name: "Payment Method",
      exact: true,
    });
    this.checkMoneyOrderRadioButton = page.getByRole("radio", {
      name: "Check / Money Order",
      exact: true,
    });
    this.paymentMethodContinueButton = page.locator(
      "button.payment-method-next-step-button",
    );

    // Payment Information Locators
    this.paymentInformationHeading = page.getByRole("heading", {
      name: "Payment Information",
      exact: true,
    });
    this.paymentInformationMessage = page.getByText(
      "Mail Personal or Business Check, Cashier's Check or money order to:",
      { exact: true },
    );
    this.paymentInformationContinueButton = page.locator(
      "button.payment-info-next-step-button",
    );

    // Confirm Order - Address Locators
    this.confirmOrderHeading = page.getByRole("heading", {
      name: "Confirm Order",
      exact: true,
    });
    this.billingAddress = page.locator(
      'h2.title:has-text("Billing Address") + ul.info-list',
    );
    this.shippingAddress = page.locator(
      'h2.title:has-text("Shipping Address") + ul.info-list',
    );

    // Confirm Order - Product Locators
    this.confirmOrderBookImage = page.locator("td.product-picture img");
    this.confirmOrderBookTitle = page.locator("a.product-name");
    this.confirmOrderSku = page.locator("span.sku-number");
    this.confirmOrderPrice = page.locator("span.product-unit-price");
    this.confirmOrderQuantity = page.locator("span.product-quantity");

    // Confirm Order - Price Summary Locators
    this.confirmOrderSubTotal = page.locator(
      "tr.order-subtotal span.value-summary",
    );
    this.confirmOrderShipping = page.locator(
      "tr.shipping-cost span.value-summary",
    );
    this.confirmOrderTax = page
      .getByRole("row")
      .filter({ hasText: "Tax" })
      .locator("span.value-summary");
    this.confirmOrderTotal = page
      .getByRole("row")
      .filter({ hasText: "Order Total" })
      .locator("span.value-summary");
    this.confirmOrderLineTotal = page
      .getByRole("row")
      .filter({ hasText: "Line Total" })
      .locator("span.value-summary");
    this.rewardPoints = page
      .locator("tr.earn-reward-points")
      .getByText(/^\d+ points?$/);

    // Confirm Order - Submission Locator
    this.confirmOrderConfirmButton = page.getByRole("button", {
      name: "Confirm",
      exact: true,
    });

    //CheckOut Page Heading Locator
    this.logoutHeading = page.getByRole("link", {
      name: "Log out",
      exact: true,
    });
    this.myAccountLink = page.getByRole("link", {
      name: "My account",
      exact: true,
    });
    //shipping delay message locator
    this.shippingDelayMessage = page.getByText(/up to 10 days/i);
  }
  // Fill billing address details
  // @param data - Required billing address details.
  // @param data.country - Country dropdown label.
  // @param data.state - State dropdown label.
  // @param data.city - Billing city.
  // @param data.address1 - Primary street address.
  // @param data.zipCode - Postal or ZIP code.
  // @param data.phoneNumber - Billing contact number.
  async fillBillingAddress(data: {
    country: string;
    state: string;
    city: string;
    address1: string;
    zipCode: string;
    phoneNumber: string;
  }): Promise<void> {
    await this.countryDropdown.selectOption({ label: data.country });
    await this.stateDropdown.selectOption({ label: data.state });
    await this.cityField.fill(data.city);
    await this.address1Field.fill(data.address1);
    await this.zipCodeField.fill(data.zipCode);
    await this.phoneNumberField.fill(data.phoneNumber);
  }
  // Continue from billing address
  async continueFromBilling(): Promise<void> {
    await this.billingContinueButton.click();
  }
  // Capture Ground shipping charge
  // @returns Ground shipping charge as a numeric amount.
  // @throws Error if the shipping label does not contain a dollar amount.
  async getGroundShippingCharge(): Promise<number> {
    const text = await this.groundShippingOption.evaluate(
      (element: HTMLInputElement) => element.labels?.[0]?.innerText ?? "",
    );
    // Extract the dollar amount from the shipping option label.
    const charge = text.match(/\$\s*[\d,]+(?:\.\d{2})?/);
    if (!charge) {
      throw new Error(`Shipping charge not found: ${text}`);
    }
    return parsePrice(charge[0]);
  }
  // Select Ground shipping
  async selectGroundShipping(): Promise<void> {
    await this.groundShippingOption.check();
  }
  // Continue from shipping method
  async continueFromShippingMethod(): Promise<void> {
    await this.shippingMethodContinueButton.click();
  }
  // Continue button for payment method
  async continueFromPaymentMethod(): Promise<void> {
    await this.paymentMethodContinueButton.click();
  }
  // Continues from payment information to order confirmation.
  async continueFromPaymentInformation(): Promise<void> {
    await this.paymentInformationContinueButton.click();
  }

  // Captures the displayed billing and shipping addresses.
  // @returns Billing and shipping address text.
  async getOrderAddresses(): Promise<{ billing: string; shipping: string }> {
    return {
      billing: await this.billingAddress.innerText(),
      shipping: await this.shippingAddress.innerText(),
    };
  }
  // Captures the product details displayed in the confirmation summary.
  // @returns Product title, SKU, numeric price, quantity and image source (or null).
  async getConfirmOrderProductDetails() {
    return {
      title: (await this.confirmOrderBookTitle.innerText()).trim(),
      sku: (await this.confirmOrderSku.innerText()).trim(),
      price: parsePrice(await this.confirmOrderPrice.innerText()),
      quantity: Number(await this.confirmOrderQuantity.innerText()),
      image: await this.confirmOrderBookImage.getAttribute("src"),
    };
  }
  // Capture the order price summary
  // @returns Numeric subtotal, shipping charge, tax, total and line total.
  async getConfirmOrderPriceSummary() {
    return {
      subtotal: parsePrice(await this.confirmOrderSubTotal.innerText()),
      shipping: parsePrice(await this.confirmOrderShipping.innerText()),
      tax: parsePrice(await this.confirmOrderTax.innerText()),
      total: parsePrice(await this.confirmOrderTotal.innerText()),
      lineTotal: parsePrice(await this.confirmOrderLineTotal.innerText()),
    };
  }

  // Capture eligible reward points
  // @returns Number of eligible reward points displayed.
  // @throws Error if the reward points text does not contain a numeric points value.
  async getRewardPoints(): Promise<number> {
    const text = await this.rewardPoints.innerText();
    const points = text.match(/(\d+)\s*points?/i);
    if (!points) {
      throw new Error(`Reward points not found: ${text}`);
    }
    return Number(points[1]);
  }
  // Clicks Confirm to submit the order.
  async confirmOrder(): Promise<void> {
    await this.confirmOrderConfirmButton.click();
  }
  // guest personal details method
  // @param firstName - Guest customer first name.
  // @param lastName - Guest customer last name.
  // @param email - Guest customer email address.
  async fillBillingPersonalDetails(
    firstName: string,
    lastName: string,
    email: string,
  ): Promise<void> {
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);
    await this.emailField.fill(email);
  }
}
