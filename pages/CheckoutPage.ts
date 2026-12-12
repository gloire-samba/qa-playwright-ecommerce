import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

// Encapsule la page /checkout (récapitulatif des adresses, commande et commentaire).
export class CheckoutPage extends BasePage {
  readonly deliveryAddressBox: Locator;
  readonly billingAddressBox: Locator;
  readonly commentTextarea: Locator;
  readonly placeOrderButton: Locator;

  constructor(page: Page) {
    super(page);

    this.deliveryAddressBox = page.locator('#address_delivery');
    this.billingAddressBox = page.locator('#address_invoice');
    this.commentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.locator('a[href="/payment"]');
  }

  /**
   * Ajoute un commentaire de commande puis clique sur "Place Order".
   */
  async addCommentAndPlaceOrder(comment: string): Promise<void> {
    await this.commentTextarea.fill(comment);
    await this.placeOrderButton.click();
  }
}