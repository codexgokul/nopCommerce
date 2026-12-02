import { test, expect } from "../fixtures/pageFixtures";
import { testData } from "../testData/testData";
import { parsePrice } from "../utils/priceUtil";
import {
  calculateLineTotal,
  calculateOrderTotal,
} from "../utils/calculationUtil";
// Test suite for the complete guest customer purchase journey.
test.describe("nopCommerce - Guest Customer E2E", () => {
  // Verifies guest checkout using Check / Money Order from storefront to order details.
  test("Verify complete guest customer purchase using Check / Money Order", async ({
    page,
    homePage,
    loginPage,
    productPage,
    productDescriptionPage,
    shoppingCartPage,
    checkoutPage,
    orderConfirmationPage,
  }) => {
    // Retrieves guest personal details and shared billing test data.
    const guest = testData.guest;
    const billing = testData.billingAddress;
    // Opens the storefront and verifies the signed-out state and empty cart.
    await test.step("01. Open the storefront URL", async () => {
      await homePage.navigateToHomePage();
      await expect(
        homePage.registerLink,
        "Register link should be visible",
      ).toBeVisible();
      await expect(
        homePage.loginLink,
        "Login link should be visible",
      ).toBeVisible();
      await expect(
        homePage.shoppingCartLink,
        "Shopping cart link should be visible",
      ).toBeVisible();
      await expect(
        homePage.shoppingCartLink,
        "Shopping cart should initially be empty",
      ).toContainText(`(${testData.cart.emptyCartCount})`);
    });

    // Navigates to the Books category and verifies the product listing.
    await test.step("02. Select Books from the category navigation", async () => {
      await homePage.navigateToBooks();
      await expect(page, "Books category URL should be displayed").toHaveURL(
        "https://demo.nopcommerce.com/books",
      );
      await expect(
        productPage.bookTitle,
        "Book title should be visible in the catalog",
      ).toBeVisible();
    });

    // Captures catalog details before opening the selected product.
    const catalogDetails =
      await test.step("03. Record the title of an available shippable book and click its title", async () => {
        const details = await productPage.getBookDetails();
        expect(
          details.title,
          "Selected book title should match the test data",
        ).toBe(testData.product.title);
        await productPage.selectBook();
        await expect(
          productDescriptionPage.bookTitle,
          "Product details title should be visible",
        ).toBeVisible();
        return details;
      });

    // Validates the displayed title, image visibility, catalog description and price.
    await test.step("04. Compare the title, image with the selected catalog product", async () => {
      await expect(
        productDescriptionPage.bookTitle,
        "Product title should match the catalog title",
      ).toHaveText(catalogDetails.title);
      await expect(
        productDescriptionPage.bookImage,
        "Product image should be visible",
      ).toBeVisible();
      await expect(
        productDescriptionPage.bookImage,
        "Product image should finish loading",
      ).toHaveJSProperty("complete", true);
      expect(
        catalogDetails.description.trim(),
        "Catalog description should not be empty",
      ).not.toBe("");
      expect(
        parsePrice(await productDescriptionPage.productPrice.innerText()),
        "Product price should match the catalog price",
      ).toBe(parsePrice(catalogDetails.price));
    });

    // Verifies the default product quantity against the test data.
    await test.step("05. Verify quantity is 1", async () => {
      await expect(
        productDescriptionPage.productDescQuantity,
        "Product quantity should match the test data",
      ).toHaveValue(String(testData.product.quantity));
    });
    
    // Adds the product to the cart and validates the notification and cart count.
    await test.step("06. Click ADD TO CART and inspect feedback and cart count", async () => {
      await productDescriptionPage.addToCart();
      await expect(
        productDescriptionPage.addToCartSuccessMessage,
        "Add to cart success message should be visible",
      ).toBeVisible();
      await expect(
        homePage.shoppingCartLink,
        "Cart count should match the expected count after adding the product",
      ).toContainText(`(${testData.cart.expectedCartCount})`);
    });
    // Captures and compares product details and validates the calculated line total.
    const { cartDetails, cartSummary } =
      await test.step("07. Record product details, open Shopping cart and compare the cart line", async () => {
        const productDetails = await productDescriptionPage.getProductDetails();
        await productDescriptionPage.navigateToShoppingCart();
        await expect(page, "Shopping cart URL should be displayed").toHaveURL(
          "/cart",
        );
        await expect(
          shoppingCartPage.bookTitle,
          "Book title should be visible in the cart",
        ).toBeVisible();
        const cartDetails = await shoppingCartPage.getCartProductDetails();
        const cartSummary = await shoppingCartPage.getCartPriceSummary();
        expect(
          cartDetails.title,
          "Cart title should match the product title",
        ).toBe(productDetails.title);
        expect(cartDetails.sku, "Cart SKU should match the product SKU").toBe(
          productDetails.sku,
        );
        expect(
          cartDetails.price,
          "Cart unit price should match the product price",
        ).toBe(parsePrice(productDetails.price));
        expect(
          cartDetails.quantity,
          "Cart quantity should match the product quantity",
        ).toBe(Number(productDetails.quantity));
        await expect(
          shoppingCartPage.bookImage,
          "Cart product image should be visible",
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
          "Cart line total should match the calculated line total",
        ).toBeCloseTo(expectedLineTotal, 2);
        expect(
          cartSummary.subtotal,
          "Cart subtotal should match the calculated line total",
        ).toBeCloseTo(expectedLineTotal, 2);
        return { cartDetails, cartSummary };
      });
    // Verifies the signed-out state, accepts the terms and initiates checkout.
    await test.step("08. Accept the terms agreement and click CHECKOUT while signed out", async () => {
      await expect(
        homePage.loginLink,
        "Login link should be visible before guest checkout",
      ).toBeVisible();
      await expect(
        homePage.logoutLink,
        "Logout link should not be visible before guest checkout",
      ).not.toBeVisible();
      await shoppingCartPage.acceptTermsAndConditions();
      await expect(
        shoppingCartPage.termAndConditionsCheckbox,
        "Terms and conditions checkbox should be checked",
      ).toBeChecked();
      await shoppingCartPage.proceedToCheckout();
      await expect(
        loginPage.welcomeMessage,
        "Login welcome message should be visible",
      ).toBeVisible();
    });
    // Verifies the available guest checkout and registration options.
    await test.step("09. Inspect the available checkout actions", async () => {
      await expect(
        loginPage.checkoutAsGuestButton,
        "Checkout as guest button should be visible",
      ).toBeVisible();
      await expect(
        loginPage.registerButton,
        "Register button should be visible",
      ).toBeVisible();
    });
    // Starts guest checkout and validates the retained cart count and signed-out state.
    await test.step("10. Click CHECKOUT AS GUEST and verify cart items and count are retained", async () => {
      await loginPage.checkoutAsGuest();
      await expect(
        checkoutPage.billingAddressHeading,
        "Billing address heading should be visible",
      ).toBeVisible();
      await expect(
        checkoutPage.firstNameField,
        "Guest first name field should be visible",
      ).toBeVisible();
      await expect(
        homePage.shoppingCartLink,
        "Cart count should be retained during guest checkout",
      ).toContainText(`(${cartDetails.quantity})`);
      await expect(
        homePage.registerLink,
        "Register link should remain visible during guest checkout",
      ).toBeVisible();
      await expect(
        homePage.loginLink,
        "Login link should remain visible during guest checkout",
      ).toBeVisible();
      await expect(
        homePage.logoutLink,
        "Logout link should not be visible during guest checkout",
      ).not.toBeVisible();
    });
    // Verifies that guest personal details are initially empty.
    await test.step("11. Inspect First name, Last name and Email before entering details", async () => {
      await expect(
        checkoutPage.firstNameField,
        "Guest first name should initially be empty",
      ).toHaveValue("");
      await expect(
        checkoutPage.lastNameField,
        "Guest last name should initially be empty",
      ).toHaveValue("");
      await expect(
        checkoutPage.emailField,
        "Guest email should initially be empty",
      ).toHaveValue("");
    });
    // Validates the six checkout headings and visible billing controls.
    await test.step("12. Inspect the numbered checkout headings", async () => {
      await expect(
        checkoutPage.checkoutStepHeadings,
        "Checkout should display six step headings",
      ).toHaveCount(6);
      await expect(
        checkoutPage.checkoutStepHeadings,
        "Checkout headings should match the expected sequence",
      ).toHaveText([
        /1.*Billing address/i,
        /2.*Shipping address/i,
        /3.*Shipping method/i,
        /4.*Payment method/i,
        /5.*Payment information/i,
        /6.*Confirm order/i,
      ]);
      await expect(
        checkoutPage.firstNameField,
        "Billing first name field should be visible",
      ).toBeVisible();
      await expect(
        checkoutPage.billingContinueButton,
        "Billing Continue button should be visible",
      ).toBeVisible();
    });
    // Enters guest billing details and validates the populated fields.
    await test.step("13. Enter valid guest billing details and keep Ship to the same address checked", async () => {
      await checkoutPage.fillBillingPersonalDetails(
        guest.firstName,
        guest.lastName,
        guest.email,
      );
      await checkoutPage.fillBillingAddress(billing);
      await expect(
        checkoutPage.firstNameField,
        "Billing first name should match the guest first name",
      ).toHaveValue(guest.firstName);
      await expect(
        checkoutPage.lastNameField,
        "Billing last name should match the guest last name",
      ).toHaveValue(guest.lastName);
      await expect(
        checkoutPage.emailField,
        "Billing email should match the guest email",
      ).toHaveValue(guest.email);
      await expect(
        checkoutPage.countryDropdown.locator("option:checked"),
        "Selected country should match the billing country",
      ).toHaveText(billing.country);
      await expect(
        checkoutPage.stateDropdown.locator("option:checked"),
        "Selected state should match the billing state",
      ).toHaveText(billing.state);
      await expect(
        checkoutPage.cityField,
        "Billing city should match the test data",
      ).toHaveValue(billing.city);
      await expect(
        checkoutPage.address1Field,
        "Billing street address should match the test data",
      ).toHaveValue(billing.address1);
      await expect(
        checkoutPage.zipCodeField,
        "Billing ZIP code should match the test data",
      ).toHaveValue(billing.zipCode);
      await expect(
        checkoutPage.phoneNumberField,
        "Billing phone number should match the test data",
      ).toHaveValue(billing.phoneNumber);
      await expect(
        checkoutPage.shipToTheSameAddressCheckbox,
        "Ship to the same address checkbox should be checked",
      ).toBeChecked();
    });
    // Submits billing details and verifies that separate shipping address entry is skipped.
    await test.step("14. Click CONTINUE to submit billing details", async () => {
      await checkoutPage.continueFromBilling();
      await expect(
        checkoutPage.groundShippingOption,
        "Ground shipping option should be visible",
      ).toBeVisible();
      await expect(
        checkoutPage.shippingAddressContinueButton,
        "Separate shipping address Continue button should not be visible",
      ).not.toBeVisible();
    });
    // Captures the Ground shipping charge and proceeds to payment selection.
    const shippingCharge =
      await test.step("15. Record the Ground shipping charge, select Ground and click CONTINUE", async () => {
        const charge = await checkoutPage.getGroundShippingCharge();
        await checkoutPage.selectGroundShipping();
        await expect(
          checkoutPage.groundShippingOption,
          "Ground shipping option should be selected",
        ).toBeChecked();
        await checkoutPage.continueFromShippingMethod();
        await expect(
          checkoutPage.checkMoneyOrderRadioButton,
          "Check / Money Order option should be visible",
        ).toBeVisible();
        return charge;
      });
    // Verifies the selected payment method and proceeds to payment information.
    await test.step("16. Verify Check / Money Order is selected and click CONTINUE", async () => {
      await expect(
        checkoutPage.checkMoneyOrderRadioButton,
        "Check / Money Order should be selected",
      ).toBeChecked();
      await checkoutPage.continueFromPaymentMethod();
      await expect(
        checkoutPage.paymentInformationMessage,
        "Payment information message should be visible",
      ).toBeVisible();
    });
    // Validates the mailing instructions and shipping delay notice.
    await test.step("17. Read the mailing instructions and shipment delay notice, then click CONTINUE", async () => {
      await expect(
        checkoutPage.paymentInformationMessage,
        "Mailing instructions should be visible",
      ).toBeVisible();
      await expect(
        checkoutPage.shippingDelayMessage,
        "Shipping delay notice should be visible",
      ).toBeVisible();
      await checkoutPage.continueFromPaymentInformation();
      await expect(
        checkoutPage.confirmOrderConfirmButton,
        "Confirm order button should be visible",
      ).toBeVisible();
    });
    // Validates billing and shipping addresses and the selected checkout methods.
    await test.step("18. Compare billing and shipping addresses and selected methods in Confirm order", async () => {
      const expectedAddressDetails = [
        `${guest.firstName} ${guest.lastName}`,
        guest.email,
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
          "Billing address should contain the expected address detail",
        ).toContainText(value);
        await expect(
          checkoutPage.shippingAddress,
          "Shipping address should contain the expected address detail",
        ).toContainText(value);
      }
      const addresses = await checkoutPage.getOrderAddresses();
      expect(
        addresses.billing.replace(/\s+/g, " ").trim(),
        "Billing and shipping addresses should match",
      ).toBe(addresses.shipping.replace(/\s+/g, " ").trim());
      await expect(
        checkoutPage.selectedShippingMethod,
        "Selected shipping method should match the test data",
      ).toContainText(testData.shippingMethod);
      await expect(
        checkoutPage.selectedPaymentMethod,
        "Selected payment method should match the test data",
      ).toContainText(testData.paymentMethod);
    });
    // Compares the confirmation product summary with the cart and checks quantity editability.
    await test.step("19. Compare the read-only product summary with the cart", async () => {
      const confirmDetails = await checkoutPage.getConfirmOrderProductDetails();
      expect(
        confirmDetails.title,
        "Confirmation product title should match the cart title",
      ).toBe(cartDetails.title);
      expect(
        confirmDetails.sku,
        "Confirmation product SKU should match the cart SKU",
      ).toBe(cartDetails.sku);
      expect(
        confirmDetails.price,
        "Confirmation unit price should match the cart price",
      ).toBe(cartDetails.price);
      expect(
        confirmDetails.quantity,
        "Confirmation quantity should match the cart quantity",
      ).toBe(cartDetails.quantity);
      await expect(
        checkoutPage.confirmOrderBookImage,
        "Confirmation product image should be visible",
      ).toBeVisible();
      // Calculates the expected line total from unit price and quantity.
      const expectedLineTotal = calculateLineTotal(
        cartDetails.price,
        cartDetails.quantity,
      );
      const actualLineTotal = parsePrice(
        await checkoutPage.confirmOrderLineTotal.innerText(),
      );
      expect(
        actualLineTotal,
        "Confirmation line total should match the calculated line total",
      ).toBeCloseTo(expectedLineTotal, 2);
      await expect(
        checkoutPage.confirmOrderQuantity,
        "Confirmation quantity text should match the cart quantity",
      ).toHaveText(String(cartDetails.quantity));
      await expect(
        checkoutPage.confirmOrderQuantity.locator("..").locator("input"),
        "Confirmation quantity container should have no input fields",
      ).toHaveCount(0);
    });
    // Validates the price breakdown, calculated order total and visible reward points.
    await test.step("20. Compare subtotal, shipping, tax, total and eligible reward points", async () => {
      const summary = await checkoutPage.getConfirmOrderPriceSummary();
      expect(
        summary.subtotal,
        "Confirmation subtotal should match the cart subtotal",
      ).toBeCloseTo(cartSummary.subtotal, 2);
      expect(
        summary.shipping,
        "Confirmation shipping charge should match the recorded Ground charge",
      ).toBeCloseTo(shippingCharge, 2);
      expect(summary.tax, "Tax should be non-negative").toBeGreaterThanOrEqual(
        0,
      );
      // Calculates the expected order total from subtotal, shipping and tax.
      const expectedTotal = calculateOrderTotal(
        summary.subtotal,
        summary.shipping,
        summary.tax,
      );
      expect(
        summary.total,
        "Order total should match the calculated total",
      ).toBeCloseTo(expectedTotal, 2);
      // Validates reward points only when displayed by the application.
      if (await checkoutPage.rewardPoints.isVisible()) {
        await expect(
          checkoutPage.rewardPoints,
          "Reward points should display a valid numeric points value",
        ).toHaveText(/^\d+ points?$/);
        const rewardPoints = await checkoutPage.getRewardPoints();
        expect(
          rewardPoints,
          "Reward points should be non-negative",
        ).toBeGreaterThanOrEqual(0);
      }
    });
    // Submits the order once and verifies the success message is visible.
    await test.step("21. Click CONFIRM once", async () => {
      await checkoutPage.confirmOrder();
      await expect(
        orderConfirmationPage.confirmOrderSuccessMessage,
        "Order success message should be visible after confirmation",
      ).toBeVisible();
    });
    // Validates order confirmation controls and captures the generated order number.
    // Validates order confirmation controls and captures the generated order number.
    const orderNumber =
      await test.step("22. Verify the success message, record the generated order number and inspect the order details link", async () => {
        await expect(
          orderConfirmationPage.confirmOrderSuccessMessage,
          "Order success message should match the expected message",
        ).toHaveText(testData.messages.orderSuccess);
        await expect(
          orderConfirmationPage.orderNumber,
          "Generated order number should be visible",
        ).toBeVisible();
        await expect(
          orderConfirmationPage.orderDetailsLink,
          "Order details link should be visible",
        ).toBeVisible();
        await expect(
          orderConfirmationPage.orderDetailsContinueButton,
          "Order confirmation Continue button should be visible",
        ).toBeVisible();
        const orderNumber = await orderConfirmationPage.getOrderNumber();
        expect(
          orderNumber,
          "Generated order number should contain only digits",
        ).toMatch(/^\d+$/);
        return orderNumber;
      });
    // Verifies that the shopping cart is empty after order placement.
    await test.step("23. Inspect the header Shopping cart count", async () => {
      await expect(
        orderConfirmationPage.shoppingCartCount,
        "Shopping cart should be empty after order placement",
      ).toContainText(`(${testData.cart.emptyCartCount})`);
    });
    // Verifies that the customer remains signed out after order placement.
    await test.step("24. Inspect the header account links after order completion", async () => {
      await expect(
        orderConfirmationPage.registerLink,
        "Register link should remain visible after order placement",
      ).toBeVisible();
      await expect(
        orderConfirmationPage.loginLink,
        "Login link should remain visible after order placement",
      ).toBeVisible();
      await expect(
        orderConfirmationPage.myAccountLink,
        "My account link should not be visible for the guest",
      ).not.toBeVisible();
      await expect(
        orderConfirmationPage.logoutHeading,
        "Logout heading should not be visible for the guest",
      ).not.toBeVisible();
    });
    // Opens order details and compares the displayed order number with the captured number.
    await test.step("25. Click the order details link and compare the displayed order number with the recorded confirmation number", async () => {
      await orderConfirmationPage.navigateToOrderDetails();
      await expect(
        orderConfirmationPage.orderInformationHeading,
        "Order information heading should be visible",
      ).toBeVisible();
      await expect(
        orderConfirmationPage.orderInformationNumber,
        "Order information number should be visible",
      ).toBeVisible();
      const displayedOrderNumber =
        await orderConfirmationPage.getOrderInformationNumber();
      expect(
        displayedOrderNumber,
        "Displayed order number should match the recorded confirmation number",
      ).toBe(orderNumber);
    });
  });
});
