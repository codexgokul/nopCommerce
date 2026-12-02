// Centralized test data for registered and guest customer E2E flows.
export const testData = {
  // Application base URL loaded from the environment configuration.
  baseUrl: process.env.BASE_URL!,
  // Registration details for creating a new customer account.
  registration: {
    firstName: "Alex",
    lastName: "Tester",
    // Generates a timestamp-based email to reduce duplicate registrations.
    email: `qa_${Date.now()}@${process.env.EMAIL_DOMAIN}`,
    company: "",
    // Retrieves the password from the environment configuration.
    password: process.env.PASSWORD!,
    confirmPassword: process.env.PASSWORD!,
    newsletter: true,
  },
  // Login preferences for the registered customer.
  login: {
    rememberMe: false,
  },
  // Product details used in both E2E purchase flows.
  product: {
    category: "Books",
    title: "First Prize Pies",
    quantity: 1,
  },
  // Shopping cart preferences and expected product counts.
  cart: {
    acceptTermsAndConditions: true,
    expectedCartCount: 1,
    emptyCartCount: 0,
  },
  // Billing address details shared by registered and guest customers.
  billingAddress: {
    company: "",
    country: "United States",
    state: "California",
    city: "Sacramento",
    address1: "100 Test Street",
    address2: "",
    zipCode: "95814",
    phoneNumber: "0065550100",
    faxNumber: "",
    shipToSameAddress: true,
  },
  // Expected shipping method selected during checkout.
  shippingMethod: "Ground",
  // Expected payment method used for order placement.
  paymentMethod: "Check / Money Order",
  // Expected application messages used for test assertions.
  messages: {
    registrationSuccess: "Your registration completed",
    loginWelcome: "Welcome, Please Sign In!",
    addToCartSuccess: "The product has been added to your shopping cart",
    paymentInformation:
      "Mail Personal or Business Check, Cashier's Check or money order to:",
    thankYou: "Thank you",
    orderSuccess: "Your order has been successfully processed!",
  },
  // Guest customer personal details for checkout without authentication.
  guest: {
    firstName: "Alex",
    lastName: "Test",
    email: "alex@example.com",
  },
};
