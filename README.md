# QA Automation E2E — Playwright & TypeScript

[![Playwright E2E Tests](https://github.com/gloire-samba/qa-playwright-ecommerce/actions/workflows/playwright.yml/badge.svg)](https://github.com/gloire-samba/qa-playwright-ecommerce/actions/workflows/playwright.yml)

Suite de tests End-to-End (E2E) automatisés en **Playwright + TypeScript (strict)** ciblant le site e-commerce de démonstration [Automation Exercise](https://automationexercise.com).

Ce dépôt met en œuvre une architecture QA maintenable et industrialisée : **Page Object Model (POM)**, fixtures personnalisées, stratégie hybride **API + UI**, gestion anti-flakiness et exécution multi-navigateurs en CI/CD.

---

## Points clés d'architecture QA

* **Page Object Model (POM)** : séparation stricte entre les sélecteurs/actions (`pages/`) et les scénarios/assertions (`tests/`), avec héritage depuis `BasePage`.
* **Fixtures Playwright personnalisées (`fixtures/testFixtures.ts`)** :
  * Injection directe des Page Objects dans chaque test.
  * Interception réseau (`page.route`) pour bloquer les régies publicitaires et trackers tiers responsables d'interruptions aléatoires.
  * Gestionnaire passif (`page.addLocatorHandler`) pour accepter automatiquement la bannière RGPD uniquement lorsqu'elle apparaît.
* **Approche hybride API + UI (`utils/apiHelper.ts`)** : création et nettoyage des comptes de test via l'API REST (`/api/createAccount`, `/api/deleteAccount`) dans des blocs `try / finally` afin d'isoler chaque scénario et d'accélérer l'exécution.
* **Données externalisées & dynamiques (`data/`)** : génération d'identifiants uniques par UUID (`buildTestUser`) pour éviter toute collision en exécution répétée ou parallèle, et calculs de panier vérifiés dynamiquement (`prix unitaire × quantité`).
* **Diagnostic complet sur échec** : captures d'écran (`only-on-failure`), vidéos `.webm` (`retain-on-failure`) et traces interactives (`trace.zip`) conservées et exportées dans GitHub Actions.
* **CI/CD Multi-navigateurs** : matrice **Chromium + Firefox** dans GitHub Actions avec vérification TypeScript (*Fail Fast*) préalable.

---

## Structure du projet

```text
qa-playwright-ecommerce/
├── .github/workflows/
│   └── playwright.yml      # Pipeline CI/CD (matrix Chromium + Firefox + artefacts)
├── data/
│   ├── payment.data.ts     # Données bancaires factices et commentaires de commande
│   ├── products.data.ts    # Mots-clés de recherche (positifs/négatifs) et filtres
│   └── users.data.ts       # Factory d'utilisateurs uniques (UUID) et identifiants invalides
├── fixtures/
│   └── testFixtures.ts     # Fixtures custom (POM, blocage pub, handler RGPD)
├── pages/
│   ├── BasePage.ts         # Classe mère commune
│   ├── HomePage.ts         # Navigation principale et état de session
│   ├── ProductsPage.ts     # Catalogue, recherche, marques, fiche détail et modale panier
│   ├── LoginPage.ts        # Connexion et étape 1 d'inscription
│   ├── SignupPage.ts       # Formulaire complet d'inscription et confirmations
│   ├── CartPage.ts         # Panier, parsing des prix et suppression d'article
│   ├── CheckoutPage.ts     # Vérification des adresses et passage de commande
│   └── PaymentPage.ts      # Saisie carte bancaire et confirmation de commande
├── tests/
│   ├── smoke.spec.ts       # Disponibilité de l'application
│   ├── products.spec.ts    # TC01 à TC04 : catalogue, recherche et filtres
│   ├── auth.spec.ts        # TC05 à TC08 : inscription, login, erreurs et logout
│   └── checkout.spec.ts    # TC09 à TC11 : panier, calculs et paiement E2E
├── utils/
│   └── apiHelper.ts        # Helpers REST de seeding et teardown de comptes
├── playwright.config.ts    # Configuration multi-navigateurs, timeouts, retries et reporters
└── tsconfig.json           # Compilation TypeScript en mode strict