import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

// Représente la page d'accueil et la barre de navigation principale présente sur tout le site.
export class HomePage extends BasePage {
  readonly logo: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly signupLoginLink: Locator;

  // Éléments visibles uniquement lorsqu'un utilisateur est authentifié
  readonly loggedInAsBadge: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;

  constructor(page: Page) {
    super(page);

    this.logo = page.getByRole('img', { name: 'Website for automation practice' });
    this.productsLink = page.getByRole('link', { name: /Products/i });
    this.cartLink = page.getByRole('link', { name: /Cart/i }).first();
    this.signupLoginLink = page.getByRole('link', { name: /Signup \/ Login/i });

    this.loggedInAsBadge = page.locator('a', { hasText: 'Logged in as' });
    this.logoutLink = page.getByRole('link', { name: /Logout/i });
    this.deleteAccountLink = page.getByRole('link', { name: /Delete Account/i });
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
  }

  async goToProducts(): Promise<void> {
    await this.productsLink.click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async goToSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }
}