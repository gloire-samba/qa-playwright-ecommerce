import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';

type CustomFixtures = {
  homePage: HomePage;
  productsPage: ProductsPage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
};

export const test = base.extend<CustomFixtures>({
  page: async ({ page }, use) => {
    // 1. Blocage réseau des régies publicitaires et trackers tiers
    await page.route(
      /googlesyndication\.com|doubleclick\.net|googleadservices\.com|adservice\.google\.com|googletagmanager\.com|google-analytics\.com/,
      (route) => route.abort(),
    );

    // 2. Gestionnaire automatique de la bannière cookies RGPD
    await page.addLocatorHandler(page.locator('.fc-cta-consent'), async (consentButton) => {
      await consentButton.click();
    });

    await use(page);
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
});

export { expect };