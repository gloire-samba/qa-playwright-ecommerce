import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

// Encapsule toutes les interactions de la page /products et de la fiche détail produit.
export class ProductsPage extends BasePage {
  // En-tête central ("ALL PRODUCTS", "SEARCHED PRODUCTS", "BRAND - POLO PRODUCTS", etc.)
  readonly pageHeading: Locator;

  // Barre de recherche
  readonly searchInput: Locator;
  readonly searchButton: Locator;

  // Liste des cartes produits affichées
  readonly productCards: Locator;
  readonly viewProductLinks: Locator;

  // Barre latérale des marques
  readonly brandsSection: Locator;

  // Bloc d'informations sur la page de détail d'un produit (/product_details/:id)
  readonly productDetailContainer: Locator;
  readonly productDetailName: Locator;
  readonly productDetailCategory: Locator;
  readonly productDetailPrice: Locator;
  readonly productDetailAvailability: Locator;
  readonly productDetailCondition: Locator;
  readonly productDetailBrand: Locator;

  // Contrôles d'ajout au panier sur la fiche produit + modale de confirmation
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly cartModal: Locator;
  readonly viewCartModalLink: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('.features_items h2.title');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');

    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.viewProductLinks = page.locator('.choose a');

    this.brandsSection = page.locator('.brands_products');

    // Sélecteurs de la page fiche produit
    this.productDetailContainer = page.locator('.product-information');
    this.productDetailName = this.productDetailContainer.locator('h2');
    this.productDetailCategory = this.productDetailContainer.locator('p', { hasText: 'Category:' });
    this.productDetailPrice = this.productDetailContainer.locator('span > span', { hasText: 'Rs.' });
    this.productDetailAvailability = this.productDetailContainer.locator('p', { hasText: 'Availability:' });
    this.productDetailCondition = this.productDetailContainer.locator('p', { hasText: 'Condition:' });
    this.productDetailBrand = this.productDetailContainer.locator('p', { hasText: 'Brand:' });

    // Ajout au panier et fenêtre modale "Added!"
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button.cart');
    this.cartModal = page.locator('#cartModal');
    this.viewCartModalLink = this.cartModal.getByRole('link', { name: /View Cart/i });
    this.continueShoppingButton = this.cartModal.getByRole('button', { name: /Continue Shopping/i });
  }

  /**
   * Saisit un mot-clé dans le champ de recherche et valide.
   */
  async searchProduct(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  /**
   * Ouvre la fiche détaillée du nième produit affiché (index 0 = premier produit).
   */
  async openProductDetailsByIndex(index: number = 0): Promise<void> {
    await this.viewProductLinks.nth(index).click();
  }

  /**
   * Clique sur une marque précise dans la barre latérale gauche.
   */
  async filterByBrand(brandName: string): Promise<void> {
    await this.brandsSection.getByRole('link', { name: new RegExp(brandName, 'i') }).click();
  }

  /**
   * Récupère les noms textuels de tous les produits actuellement affichés à l'écran.
   */
  async getDisplayedProductNames(): Promise<string[]> {
    return this.productCards.locator('.productinfo p').allInnerTexts();
  }

  /**
   * Définit une quantité sur la fiche produit, ajoute au panier et attend la modale de confirmation.
   */
  async addCurrentProductToCart(quantity: number = 1): Promise<void> {
    await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
    await this.cartModal.waitFor({ state: 'visible' });
  }

  /**
   * Clique sur "View Cart" depuis la modale de confirmation d'ajout au panier.
   */
  async goToCartFromModal(): Promise<void> {
    await this.viewCartModalLink.click();
  }
}