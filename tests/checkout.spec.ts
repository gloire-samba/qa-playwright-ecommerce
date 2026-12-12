import { test, expect } from '../fixtures/testFixtures';
import { buildTestUser } from '../data/users.data';
import { CHECKOUT_COMMENT, TEST_PAYMENT_CARD } from '../data/payment.data';
import { createUserViaApi, deleteUserViaApi } from '../utils/apiHelper';

test.describe('Panier et Tunnel de Paiement E2E', () => {
  test('TC09 - Ajout au panier avec quantité personnalisée et vérification dynamique du calcul total', async ({
    homePage,
    productsPage,
    cartPage,
  }) => {
    const requestedQuantity = 3;

    // 1. Ouvrir la fiche du premier produit du catalogue
    await homePage.open();
    await homePage.goToProducts();
    await productsPage.openProductDetailsByIndex(0);

    // Lire le nom et le prix unitaire affichés sur la fiche produit avant l'ajout
    const expectedName = (await productsPage.productDetailName.innerText()).trim();
    const expectedUnitPrice = parseInt(
      (await productsPage.productDetailPrice.innerText()).replace(/[^0-9]/g, ''),
      10,
    );

    // 2. Ajouter 3 exemplaires au panier et ouvrir le panier depuis la modale
    await productsPage.addCurrentProductToCart(requestedQuantity);
    await productsPage.goToCartFromModal();

    // 3. ASSERT : le panier contient 1 ligne cohérente et prix unitaire x quantité = total
    await expect(cartPage.cartRows).toHaveCount(1);
    const cartItem = await cartPage.getItemSummaryByIndex(0);

    expect(cartItem.name).toBe(expectedName);
    expect(cartItem.unitPrice).toBe(expectedUnitPrice);
    expect(cartItem.quantity).toBe(requestedQuantity);
    expect(cartItem.totalPrice).toBe(expectedUnitPrice * requestedQuantity);
  });

  test('TC10 - Suppression d un article du panier vide correctement le panier', async ({
    homePage,
    productsPage,
    cartPage,
  }) => {
    // ARRANGE : ajouter un produit au panier
    await homePage.open();
    await homePage.goToProducts();
    await productsPage.openProductDetailsByIndex(0);
    await productsPage.addCurrentProductToCart(1);
    await productsPage.goToCartFromModal();
    await expect(cartPage.cartRows).toHaveCount(1);

    // ACT : supprimer l'article du panier
    await cartPage.removeItemByIndex(0);

    // ASSERT : plus aucune ligne produit et message "Cart is empty!" visible
    await expect(cartPage.cartRows).toHaveCount(0);
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });

  test('TC11 - Parcours critique E2E complet : connexion, panier, vérification adresse et paiement', async ({
    request,
    homePage,
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    paymentPage,
  }) => {
    // Parcours E2E complet multi-pages : triple le timeout uniquement pour ce scénario
    test.slow();

    const user = buildTestUser();

    // ARRANGE : préparer un compte utilisateur propre via API
    await createUserViaApi(request, user);

    try {
      // 1. Connexion via l'interface utilisateur
      await homePage.open();
      await homePage.goToSignupLogin();
      await loginPage.login(user.email, user.password);
      await expect(homePage.loggedInAsBadge).toContainText(user.name);

      // 2. Ajouter un produit au panier et accéder au panier
      await homePage.goToProducts();
      await productsPage.openProductDetailsByIndex(0);
      await productsPage.addCurrentProductToCart(2);
      await productsPage.goToCartFromModal();
      await expect(cartPage.cartRows).toHaveCount(1);

      // 3. Passer au checkout et vérifier l'intégrité des adresses de livraison et facturation
      await cartPage.proceedToCheckout();
      await expect(checkoutPage.deliveryAddressBox).toContainText(user.firstName);
      await expect(checkoutPage.deliveryAddressBox).toContainText(user.lastName);
      await expect(checkoutPage.deliveryAddressBox).toContainText(user.address);
      await expect(checkoutPage.deliveryAddressBox).toContainText(user.city);
      await expect(checkoutPage.billingAddressBox).toContainText(user.address);

      // 4. Saisir le commentaire de livraison et passer à la page de paiement
      await checkoutPage.addCommentAndPlaceOrder(CHECKOUT_COMMENT);

      // 5. Effectuer le paiement avec la carte de test externalisée
      await paymentPage.submitPayment(TEST_PAYMENT_CARD);

      // 6. ASSERT : confirmation de commande affichée + lien de facture disponible
      await expect(paymentPage.orderPlacedHeading).toHaveText(/Order Placed!/i);
      await expect(paymentPage.orderConfirmedMessage).toBeVisible();
      await expect(paymentPage.downloadInvoiceLink).toBeVisible();
    } finally {
      // TEARDOWN : supprimer systématiquement le compte de test via l'API
      await deleteUserViaApi(request, user);
    }
  });
});