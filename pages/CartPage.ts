import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

// Structure typée des données financières d'une ligne du panier
export interface CartItemSummary {
  name: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

// Encapsule les interactions de la page /view_cart.
export class CartPage extends BasePage {
  readonly cartRows: Locator;
  readonly emptyCartMessage: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.proceedToCheckoutButton = page.locator('a.check_out');
  }

  /**
   * Extrait la valeur numérique entière d'une chaîne de prix (ex: "Rs. 1500" -> 1500).
   */
  static parsePrice(rawPrice: string): number {
    const digitsOnly = rawPrice.replace(/[^0-9]/g, '');
    return Number.parseInt(digitsOnly, 10);
  }

  /**
   * Lit et convertit le nom, le prix unitaire, la quantité et le total d'une ligne du panier.
   */
  async getItemSummaryByIndex(index: number = 0): Promise<CartItemSummary> {
    const row = this.cartRows.nth(index);

    const name = (await row.locator('.cart_description h4 a').innerText()).trim();
    const rawUnitPrice = await row.locator('.cart_price p').innerText();
    const rawQuantity = await row.locator('.cart_quantity button').innerText();
    const rawTotalPrice = await row.locator('.cart_total p.cart_total_price').innerText();

    return {
      name,
      unitPrice: CartPage.parsePrice(rawUnitPrice),
      quantity: Number.parseInt(rawQuantity.trim(), 10),
      totalPrice: CartPage.parsePrice(rawTotalPrice),
    };
  }

  /**
   * Supprime un article du panier en cliquant sur son icône croix (index 0 = premier article).
   */
  async removeItemByIndex(index: number = 0): Promise<void> {
    await this.cartRows.nth(index).locator('.cart_delete a.cart_quantity_delete').click();
  }

  /**
   * Lance l'étape de validation de commande (Proceed To Checkout).
   */
  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}