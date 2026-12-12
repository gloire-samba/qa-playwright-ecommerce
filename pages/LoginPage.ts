import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

// Encapsule la page /login qui regroupe le formulaire de connexion et l'étape 1 d'inscription.
export class LoginPage extends BasePage {
  // Formulaire de connexion (Login to your account)
  readonly loginHeading: Locator;
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  // Formulaire de pré-inscription (New User Signup!)
  readonly signupHeading: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly signupErrorMessage: Locator;

  constructor(page: Page) {
    super(page);

    // Utilisation des attributs dédiés [data-qa="..."] : insensibles aux changements de style CSS
    this.loginHeading = page.getByRole('heading', { name: /Login to your account/i });
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginErrorMessage = page.getByText('Your email or password is incorrect!');

    this.signupHeading = page.getByRole('heading', { name: /New User Signup!/i });
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.signupErrorMessage = page.getByText('Email Address already exist!');
  }

  /**
   * Soumet le formulaire de connexion.
   */
  async login(email: string, password: string): Promise<void> {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Initie une inscription (étape 1 : nom + email).
   */
  async startSignup(name: string, email: string): Promise<void> {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }
}