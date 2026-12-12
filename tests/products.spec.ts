import { test, expect } from '../fixtures/testFixtures';
import { PRODUCT_SEARCH_DATA } from '../data/products.data';

test.describe('Catalogue Produits - Recherche, Détails et Filtres', () => {
  // Hook exécuté avant chaque test de ce bloc : on part toujours proprement de la page Produits
  test.beforeEach(async ({ homePage, productsPage }) => {
    await homePage.open();
    await homePage.goToProducts();
    await expect(productsPage.pageHeading).toHaveText(/All Products/i);
  });

  test('TC01 - Affiche le catalogue complet et toutes les informations de la fiche produit', async ({
    page,
    productsPage,
  }) => {
    // ASSERT : le catalogue contient bien plusieurs produits
    const initialCount = await productsPage.productCards.count();
    expect(initialCount).toBeGreaterThan(0);

    // ACT : ouvrir la fiche du premier produit
    await productsPage.openProductDetailsByIndex(0);

    // ASSERT : URL correcte + tous les champs métier obligatoires sont visibles
    await expect(page).toHaveURL(/\/product_details\/\d+/);
    await expect(productsPage.productDetailName).toBeVisible();
    await expect(productsPage.productDetailCategory).toBeVisible();
    await expect(productsPage.productDetailPrice).toBeVisible();
    await expect(productsPage.productDetailAvailability).toBeVisible();
    await expect(productsPage.productDetailCondition).toBeVisible();
    await expect(productsPage.productDetailBrand).toBeVisible();
  });

  test('TC02 - La recherche avec un mot-clé valide retourne des produits pertinents', async ({
    productsPage,
  }) => {
    // ACT : rechercher un produit existant depuis nos données externalisées
    await productsPage.searchProduct(PRODUCT_SEARCH_DATA.validKeyword);

    // ASSERT : le titre bascule sur "SEARCHED PRODUCTS" et des résultats pertinents s'affichent
    await expect(productsPage.pageHeading).toHaveText(/Searched Products/i);

    const names = await productsPage.getDisplayedProductNames();
    expect(names.length).toBeGreaterThan(0);

    // Vérifie qu'au moins un produit retourné contient bien le mot-clé recherché
    const hasMatchingProduct = names.some((name) =>
      name.toLowerCase().includes(PRODUCT_SEARCH_DATA.validKeyword.toLowerCase()),
    );
    expect(hasMatchingProduct).toBeTruthy();
  });

  test('TC03 - [Négatif] La recherche avec un mot-clé inexistant retourne zéro produit', async ({
    productsPage,
  }) => {
    // ACT : rechercher une chaîne qui ne correspond à aucun article
    await productsPage.searchProduct(PRODUCT_SEARCH_DATA.invalidKeyword);

    // ASSERT : la section reste stable mais aucune carte produit ne doit être rendue
    await expect(productsPage.pageHeading).toHaveText(/Searched Products/i);
    await expect(productsPage.productCards).toHaveCount(0);
  });

  test('TC04 - Le filtrage par marque dans la barre latérale met à jour le catalogue', async ({
    page,
    productsPage,
  }) => {
    // ACT : cliquer sur la marque "Polo" dans la barre latérale
    await productsPage.filterByBrand(PRODUCT_SEARCH_DATA.brandName);

    // ASSERT : l'URL et le titre reflètent la marque sélectionnée + des produits sont affichés
    await expect(page).toHaveURL(new RegExp(`/brand_products/${PRODUCT_SEARCH_DATA.brandName}`, 'i'));
    await expect(productsPage.pageHeading).toHaveText(
      new RegExp(`Brand - ${PRODUCT_SEARCH_DATA.brandName} Products`, 'i'),
    );
    expect(await productsPage.productCards.count()).toBeGreaterThan(0);
  });
});