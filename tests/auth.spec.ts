import { test, expect } from '../fixtures/testFixtures';
import { buildTestUser, INVALID_CREDENTIALS } from '../data/users.data';
import { createUserViaApi, deleteUserViaApi } from '../utils/apiHelper';

test.describe('Authentification - Inscription, Connexion et Gestion de Compte', () => {
  test('TC05 - Parcours complet : inscription UI, session active et suppression du compte', async ({
    homePage,
    loginPage,
    signupPage,
  }) => {
    // Parcours E2E long (6 pages) : triple le timeout uniquement pour ce test
    test.slow();
    const user = buildTestUser();

    await homePage.open();
    await homePage.goToSignupLogin();
    await expect(loginPage.signupHeading).toBeVisible();

    await loginPage.startSignup(user.name, user.email);
    await expect(signupPage.accountInfoHeading).toBeVisible();

    await signupPage.fillAndSubmitRegistration(user);
    await expect(signupPage.accountCreatedHeading).toHaveText(/Account Created!/i);
    await signupPage.clickContinue();

    await expect(homePage.loggedInAsBadge).toContainText(user.name);

    await homePage.deleteAccount();
    await expect(signupPage.accountDeletedHeading).toHaveText(/Account Deleted!/i);
    await signupPage.clickContinue();
  });

  test('TC06 - [Négatif] Connexion refusée avec des identifiants invalides', async ({
    homePage,
    loginPage,
  }) => {
    await homePage.open();
    await homePage.goToSignupLogin();
    await expect(loginPage.loginHeading).toBeVisible();

    await loginPage.login(INVALID_CREDENTIALS.email, INVALID_CREDENTIALS.password);

    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(homePage.loggedInAsBadge).toBeHidden();
  });

  test('TC07 - Connexion valide puis déconnexion (préparation et nettoyage via API)', async ({
    page,
    request,
    homePage,
    loginPage,
  }) => {
    // Parcours E2E long (6 pages) : triple le timeout uniquement pour ce test
    test.slow();
    const user = buildTestUser();
    await createUserViaApi(request, user);

    try {
      await homePage.open();
      await homePage.goToSignupLogin();

      await loginPage.login(user.email, user.password);
      await expect(homePage.loggedInAsBadge).toContainText(user.name);

      await homePage.logout();
      await expect(page).toHaveURL(/\/login/);
      await expect(loginPage.loginHeading).toBeVisible();
      await expect(homePage.loggedInAsBadge).toBeHidden();
    } finally {
      await deleteUserViaApi(request, user);
    }
  });

  test('TC08 - [Négatif] Inscription bloquée si l adresse email existe déjà', async ({
    request,
    homePage,
    loginPage,
  }) => {
    const existingUser = buildTestUser();
    await createUserViaApi(request, existingUser);

    try {
      await homePage.open();
      await homePage.goToSignupLogin();

      await loginPage.startSignup(existingUser.name, existingUser.email);
      await expect(loginPage.signupErrorMessage).toBeVisible();
    } finally {
      await deleteUserViaApi(request, existingUser);
    }
  });
});
