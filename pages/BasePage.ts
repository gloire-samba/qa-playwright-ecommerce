import { Page } from '@playwright/test';

// Classe mère de tous les Page Objects.
// Contient les comportements transverses partagés par toutes les pages du site.
export class BasePage {
  // "protected" permet aux classes filles (HomePage, ProductsPage...) d'accéder à this.page
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigue vers un chemin relatif (s'appuie sur baseURL défini dans playwright.config.ts).
   * Exemple : navigateTo('/products') ouvre https://automationexercise.com/products
   */
  async navigateTo(path: string = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }
}