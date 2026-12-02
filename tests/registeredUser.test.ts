import { test, expect } from "../fixtures/pageFixtures";
import { testData } from "../testData/testData";
import { parsePrice } from "../utils/priceUtil";
import {
  calculateLineTotal,
  calculateOrderTotal,
} from "../utils/calculationUtil";
// Test suite for the complete registered customer purchase journey.
test.describe("nopCommerce - Registered Customer E2E", () => {
  // Verifies registration, authentication and checkout using Check / Money Order.
  test("Verify complete registered customer purchase using Check / Money Order", async ({
    page,
    homePage,
    registrationPage,
    loginPage,
    productPage,
    productDescriptionPage,
    shoppingCartPage,
    checkoutPage,
    orderConfirmationPage,
  }) => {
    // Retrieves registration and billing test data for the purchase flow.
    const registration = testData.registration;
    const billing = testData.billingAddress;
    const email = registration.email;
    // Opens the storefront and verifies the header controls.
    await test.step("1. Open the homepage", async () => {
      await homePage.navigateToHomePage();
      await expect(
        homePage.registerLink,
        "Register link should be visible",
      ).toBeVisible({ timeout: 60000 });
      await expect(
        homePage.loginLink,
        "Login link should be visible",
      ).toBeVisible();
      await expect(
        homePage.shoppingCartLink,
        "Shopping cart link should be visible",
      ).toBeVisible();
    });
    // Navigates to registration and verifies the required controls.
    await test.step("02. Click Register in the header", async () => {
      await homePage.navigateToRegister();
      await expect(page, "Registration page should open").toHaveURL(
        "https://demo.nopcommerce.com/register",
      );
      await expect(
        registrationPage.firstName,
        "First name should be visible",
      ).toBeVisible();
      await expect(
        registrationPage.lastName,
        "Last name should be visible",
      ).toBeVisible();
      await expect(
        registrationPage.email,
        "Email should be visible",
      ).toBeVisible();
      await expect(
        registrationPage.password,
        "Password should be visible",
      ).toBeVisible();
      await expect(
        registrationPage.confirmPassword,
        "Confirm password should be visible",
      ).toBeVisible();
      await expect(
        registrationPage.registerButton,
        "Register button should be visible",
      ).toBeVisible();
    });
    // Enters and validates mandatory registration details.
    await test.step("03. Enter valid mandatory registration details", async () => {
      await registrationPage.fillRegistrationDetails(
        registration.firstName,
        registration.lastName,
        email,
        registration.password,
        registration.confirmPassword,
      );
      await expect(
        registrationPage.firstName,
        "First name should match the entered registration first name",
      ).toHaveValue(registration.firstName);
      await expect(
        registrationPage.lastName,
        "Last name should match the entered registration last name",
      ).toHaveValue(registration.lastName);
      await expect(
        registrationPage.email,
        "Email should match the registered email address",
      ).toHaveValue(email);
      await expect(
        registrationPage.password,
        "Password should match the entered registration password",
      ).toHaveValue(registration.password);
      await expect(
        registrationPage.confirmPassword,
        "Confirm password should match the entered confirmation password",
      ).toHaveValue(registration.confirmPassword);
    });
    // Verifies optional company and default newsletter preferences.
    await test.step("04. Leave Company name blank and retain the default newsletter preference", async () => {
      await expect(
        registrationPage.companyField,
        "Company name should remain blank",
      ).toHaveValue(registration.company);
      await expect(
        registrationPage.newsletterCheckbox,
        "Newsletter checkbox should be checked",
      ).toBeChecked();
    });
    // Submits registration and verifies the authenticated state.
    await test.step("05. Click REGISTER and inspect the confirmation", async () => {
      await registrationPage.register();
      await expect(
        registrationPage.registrationSuccessMessage,
        "Registration success message should confirm successful registration",
      ).toHaveText(testData.messages.registrationSuccess);
      await expect(
        registrationPage.continueButton,
        "Continue button should be visible",
      ).toBeVisible();
      await expect(
        homePage.myAccountLink,
        "My account link should be visible",
      ).toBeVisible();
      await expect(
        homePage.logoutLink,
        "Logout link should be visible",
      ).toBeVisible();
    });
    // Returns to the storefront after registration.
    await test.step("06. Click CONTINUE", async () => {
      await registrationPage.continueToHomePage();
      await expect(page, "Homepage should open after registration").toHaveURL(
        testData.baseUrl,
      );
    });
    // Logs out and verifies the signed-out state.
    await test.step("07. Click Log out in the header", async () => {
      await homePage.logout();
      await expect(
        homePage.loginLink,
        "Login link should be visible",
      ).toBeVisible();
      await expect(
        homePage.registerLink,
        "Register link should be visible",
      ).toBeVisible();
      await expect(
        homePage.logoutLink,
        "Logout link should not be visible",
      ).not.toBeVisible();
    });
    // Opens the login page and verifies its controls.
    await test.step("08. Click Log in", async () => {
      await homePage.navigateToLogin();
      await expect(page, "Login page should open").toHaveURL(
        "https://demo.nopcommerce.com/login",
      );
      await expect(
        loginPage.welcomeMessage,
        "Welcome message should be visible",
      ).toBeVisible();
      await expect(
        loginPage.loginHeading,
        "Login heading should be visible",
      ).toBeVisible();
      await expect(
        loginPage.emailField,
        "Email field should be visible",
      ).toBeVisible();
      await expect(
        loginPage.passwordField,
        "Password field should be visible",
      ).toBeVisible();
      await expect(
        loginPage.loginButton,
        "Login button should be visible",
      ).toBeVisible();
    });
    // Authenticates using the newly registered credentials.
    await test.step("09. Enter the same registered email and password, then click LOG IN", async () => {
      await loginPage.fillLoginDetails(email, registration.password);
      await loginPage.login();
      await expect(
        homePage.myAccountLink,
        "My account link should be visible",
      ).toBeVisible();
      await expect(
        homePage.logoutLink,
        "Logout link should be visible",
      ).toBeVisible();
      await expect(
        homePage.loginLink,
        "Login link should not be visible",
      ).not.toBeVisible();
    });
    // Navigates to Books and verifies the product listing.
    await test.step("10. Select Books from the category navigation", async () => {
      await homePage.navigateToBooks();
      await expect(page, "Books category page should open").toHaveURL(
        "https://demo.nopcommerce.com/books",
      );
      await expect(
        productPage.bookTitle,
        "Book title should be visible",
      ).toBeVisible();
    });
    // Captures catalog details before opening the selected product.
    const catalogDetails =
      await test.step("11. Record the title of an available shippable book and click its title", async () => {
        const details = await productPage.getBookDetails();
        expect(
          details.title,
          "Catalog book title should match the product selected in test data",
        ).toBe(testData.product.title);
        await productPage.selectBook();
        await expect(
          productDescriptionPage.bookTitle,
          "Book title should be visible",
        ).toBeVisible();
        return details;
      });
    // Validates the product title, loaded image and price.
    await test.step("12. Compare the title, image with the selected catalog product", async () => {
      await expect(
        productDescriptionPage.bookTitle,
        "Product title should match the catalog book title",
      ).toHaveText(catalogDetails.title);
      await expect(
        productDescriptionPage.bookImage,
        "Book image should be visible",
      ).toBeVisible();
      await expect
        .poll(
          async () => {
            return productDescriptionPage.bookImage.evaluate(
              (image: HTMLImageElement) =>
                image.complete && image.naturalWidth > 0,
            );
          },
          { message: "Product image should load successfully" },
        )
        .toBe(true);
      const productPrice = parsePrice(
        await productDescriptionPage.productPrice.innerText(),
      );
      expect(productPrice, "Product price should match the catalog price").toBe(
        parsePrice(catalogDetails.price),
      );
    });
    // Verifies the default product quantity.
    await test.step("13. Verify quantity is 1", async () => {
      await expect(
        productDescriptionPage.productDescQuantity,
        "Product quantity should be 1",
      ).toHaveValue(String(testData.product.quantity));
    });
    // Adds the product to the cart and validates the feedback and count.
    await test.step("14. Click ADD TO CART and inspect feedback and cart count", async () => {
      await productDescriptionPage.addToCart();
      await expect(
        productDescriptionPage.addToCartSuccessMessage,
        "Add to cart success message should be visible",
      ).toBeVisible();
      await expect(
        homePage.shoppingCartLink,
        "Shopping cart count should be 1 after adding the book",
      ).toContainText(`(${testData.cart.expectedCartCount})`);
    });
    // Compares product and cart details and validates the line total.
    const { cartDetails, cartSummary } =
      await test.step("15. Record product details, open Shopping cart and compare the cart line", async () => {
        const productDetails = await productDescriptionPage.getProductDetails();
        await productDescriptionPage.navigateToShoppingCart();
        await expect(page, "Shopping cart page should open").toHaveURL(
          "https://demo.nopcommerce.com/cart",
        );
        await expect(
          shoppingCartPage.bookTitle,
          "Book title should be visible",
        ).toBeVisible();
        const cartDetails = await shoppingCartPage.getCartProductDetails();
        const cartSummary = await shoppingCartPage.getCartPriceSummary();
        expect(
          cartDetails.title,
          "Cart title should match the product details title",
        ).toBe(productDetails.title);
        expect(
          cartDetails.sku,
          "Cart SKU should match the product details SKU",
        ).toBe(productDetails.sku);
        expect(
          cartDetails.price,
          "Cart price should match the product details price",
        ).toBe(parsePrice(productDetails.price));
        expect(
          cartDetails.quantity,
          "Cart quantity should match the product details quantity",
        ).toBe(Number(productDetails.quantity));
        await expect(
          shoppingCartPage.bookImage,
          "Book image should be visible",
        ).toBeVisible();
        // Calculates the expected line total from unit price and quantity.
        const expectedLineTotal = calculateLineTotal(
          parsePrice(productDetails.price),
          Number(productDetails.quantity),
        );
        const actualLineTotal = parsePrice(
          await shoppingCartPage.productLineTotal.innerText(),
        );
        expect(
          actualLineTotal,
          "Cart line total should equal unit price multiplied by quantity",
        ).toBeCloseTo(expectedLineTotal, 2);
        expect(
          cartSummary.subtotal,
          "Cart subtotal should equal the calculated line total",
        ).toBeCloseTo(expectedLineTotal, 2);
        return { cartDetails, cartSummary };
      });
    // Accepts the terms and proceeds to checkout.
    await test.step("16. Accept the terms agreement and click CHECKOUT", async () => {
      await shoppingCartPage.acceptTermsAndConditions();
      await expect(
        shoppingCartPage.termAndConditionsCheckbox,
        "Term and conditions checkbox should be checked",
      ).toBeChecked();
      await shoppingCartPage.proceedToCheckout();
      await expect(
        checkoutPage.billingAddressHeading,
        "Billing address heading should be visible",
      ).toBeVisible();
    });
    // Verifies prefilled billing details and same-address preference.
    await test.step("17. Inspect the new billing address form and prefilled account details", async () => {
      await expect(
        checkoutPage.firstNameField,
        "Billing first name should match the registered first name",
      ).toHaveValue(registration.firstName);
      await expect(
        checkoutPage.lastNameField,
        "Billing last name should match the registered last name",
      ).toHaveValue(registration.lastName);
      await expect(
        checkoutPage.emailField,
        "Billing email should match the registered email address",
      ).toHaveValue(email);
      await expect(
        checkoutPage.shipToTheSameAddressCheckbox,
        "Ship to the same address checkbox should be checked",
      ).toBeChecked();
    });
    // Enters billing details and proceeds to shipping selection.
    await test.step("18. Enter valid billing address details, keep Ship to the same address checked and click CONTINUE", async () => {
      await checkoutPage.fillBillingAddress(billing);
      await expect(
        checkoutPage.shipToTheSameAddressCheckbox,
        "Ship to the same address checkbox should be checked",
      ).toBeChecked();
      await checkoutPage.continueFromBilling();
      await expect(
        checkoutPage.groundShippingOption,
        "Ground shipping option should be visible",
      ).toBeVisible();
    });
    // Captures the Ground shipping charge and proceeds to payment.
    const shippingCharge =
      await test.step("19. Record the Ground shipping charge, select Ground and click CONTINUE", async () => {
        const charge = await checkoutPage.getGroundShippingCharge();
        await checkoutPage.selectGroundShipping();
        await expect(
          checkoutPage.groundShippingOption,
          "Ground shipping option should be checked",
        ).toBeChecked();
        await checkoutPage.continueFromShippingMethod();
        await expect(
          checkoutPage.checkMoneyOrderRadioButton,
          "Check money order radio button should be visible",
        ).toBeVisible();
        return charge;
      });
    // Verifies the selected payment method and continues.
    await test.step("20. Verify Check / Money Order is selected and click CONTINUE", async () => {
      await expect(
        checkoutPage.checkMoneyOrderRadioButton,
        "Check money order radio button should be checked",
      ).toBeChecked();
      await checkoutPage.continueFromPaymentMethod();
      await expect(
        checkoutPage.paymentInformationMessage,
        "Payment information message should be visible",
      ).toBeVisible();
    });
    // Verifies payment instructions and opens order confirmation.
    await test.step("21. Read the mailing instructions, then click CONTINUE", async () => {
      await expect(
        checkoutPage.paymentInformationMessage,
        "Payment information message should be visible",
      ).toBeVisible();
      await checkoutPage.continueFromPaymentInformation();
      await expect(
        checkoutPage.confirmOrderConfirmButton,
        "Confirm order confirm button should be visible",
      ).toBeVisible();
    });
    // Validates both addresses and selected checkout methods.
    await test.step("22. Compare billing and shipping addresses and selected methods in the summary", async () => {
      const expectedAddressDetails = [
        `${registration.firstName} ${registration.lastName}`,
        email,
        billing.phoneNumber,
        billing.address1,
        billing.city,
        billing.state,
        billing.zipCode,
        billing.country,
      ];
      for (const value of expectedAddressDetails) {
        await expect(
          checkoutPage.billingAddress,
          "Billing address should contain each entered billing detail",
        ).toContainText(value);
        await expect(
          checkoutPage.shippingAddress,
          "Shipping address should contain each entered billing detail",
        ).toContainText(value);
      }
      await expect(
        checkoutPage.selectedShippingMethod,
        "Selected shipping method should be Ground",
      ).toContainText(testData.shippingMethod);
      await expect(
        checkoutPage.selectedPaymentMethod,
        "Selected payment method should be Check / Money Order",
      ).toContainText(testData.paymentMethod);
    });
    // Compares normalized billing and shipping address text.
    await test.step("23. Verify billing and shipping addresses match", async () => {
      const addresses = await checkoutPage.getOrderAddresses();
      expect(
        addresses.billing.replace(/\s+/g, " ").trim(),
        "Billing address should match the shipping address",
      ).toBe(addresses.shipping.replace(/\s+/g, " ").trim());
    });
    // Compares the confirmation product summary with the cart.
    await test.step("24. Compare the read-only product summary with the cart", async () => {
      const confirmDetails = await checkoutPage.getConfirmOrderProductDetails();
      expect(
        confirmDetails.title,
        "Confirmation title should match the cart title",
      ).toBe(cartDetails.title);
      expect(
        confirmDetails.sku,
        "Confirmation SKU should match the cart SKU",
      ).toBe(cartDetails.sku);
      expect(
        confirmDetails.price,
        "Confirmation price should match the cart price",
      ).toBe(cartDetails.price);
      expect(
        confirmDetails.quantity,
        "Confirmation quantity should match the cart quantity",
      ).toBe(cartDetails.quantity);
      await expect(
        checkoutPage.confirmOrderBookImage,
        "Confirm order book image should be visible",
      ).toBeVisible();
      // Calculates the expected line total from unit price and quantity.
      const expectedLineTotal = calculateLineTotal(
        cartDetails.price,
        cartDetails.quantity,
      );
      const confirmSummary = await checkoutPage.getConfirmOrderPriceSummary();
      expect(
        confirmSummary.subtotal,
        "Confirmation subtotal should equal the calculated line total",
      ).toBeCloseTo(expectedLineTotal, 2);
      await expect(
        checkoutPage.confirmOrderQuantity,
        "Confirmation quantity should match the cart quantity",
      ).toHaveText(String(cartDetails.quantity));
      await expect(
        checkoutPage.confirmOrderQuantity.locator("input"),
        "Confirmation quantity should not have an editable input",
      ).toHaveCount(0);
    });
    // Validates the order total and reward points.
    await test.step("25. Compare subtotal, shipping, tax, total and eligible reward points", async () => {
      const summary = await checkoutPage.getConfirmOrderPriceSummary();
      expect(
        summary.subtotal,
        "Order subtotal should match the cart subtotal",
      ).toBeCloseTo(cartSummary.subtotal, 2);
      expect(
        summary.shipping,
        "Order shipping charge should match the Ground shipping charge",
      ).toBeCloseTo(shippingCharge, 2);
      // Calculates the expected order total from subtotal, shipping and tax.
      const expectedTotal = calculateOrderTotal(
        summary.subtotal,
        summary.shipping,
        summary.tax,
      );
      expect(
        summary.total,
        "Order total should equal subtotal plus shipping and tax",
      ).toBeCloseTo(expectedTotal, 2);
      await expect(
        checkoutPage.rewardPoints,
        "Reward points should display a number followed by points",
      ).toHaveText(/^\d+ points?$/);
      const rewardPoints = await checkoutPage.getRewardPoints();
      expect(
        rewardPoints,
        "Reward points should be non-negative",
      ).toBeGreaterThanOrEqual(0);
    });
    // Submits the order once and verifies success.
    await test.step("26. Click CONFIRM once", async () => {
      await checkoutPage.confirmOrder();
      await expect(
        orderConfirmationPage.confirmOrderSuccessMessage,
        "Confirm order success message should be visible",
      ).toBeVisible();
    });
    // Validates confirmation controls and the generated order number.
    await test.step("27. Verify the success message, record the generated order number and inspect the order details link", async () => {
      await expect(
        orderConfirmationPage.confirmOrderSuccessMessage,
        "Order success message should confirm successful order placement",
      ).toHaveText(testData.messages.orderSuccess);
      await expect(
        orderConfirmationPage.orderNumber,
        "Order number should be visible",
      ).toBeVisible();
      await expect(
        orderConfirmationPage.orderDetailsLink,
        "Order details link should be visible",
      ).toBeVisible();
      await expect(
        orderConfirmationPage.orderDetailsContinueButton,
        "Order details continue button should be visible",
      ).toBeVisible();
      const orderNumber = await orderConfirmationPage.getOrderNumber();
      expect(
        orderNumber,
        "Generated order number should contain only digits",
      ).toMatch(/^\d+$/);
    });
    // Verifies the cart is empty after order placement.
    await test.step("28. Inspect the header Shopping cart count", async () => {
      await expect(
        orderConfirmationPage.shoppingCartCount,
        "Shopping cart count should be 0 after order placement",
      ).toContainText(`(${testData.cart.emptyCartCount})`);
    });
    // Verifies the customer remains authenticated.
    await test.step("29. Inspect the account links in the header", async () => {
      await expect(
        orderConfirmationPage.myAccountLink,
        "My account link should be visible",
      ).toBeVisible();
      await expect(
        orderConfirmationPage.logoutHeading,
        "Logout heading should be visible",
      ).toBeVisible();
    });
    // Returns to the storefront after order completion.
    await test.step("30. Click Continue", async () => {
      await orderConfirmationPage.continueToHomePage();
      await expect(
        page,
        "Homepage should open after order completion",
      ).toHaveURL(testData.baseUrl);
    });
  });
});
