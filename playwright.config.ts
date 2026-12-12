import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Dossier contenant les fichiers de tests (*.spec.ts)
  testDir: './tests',

  // Autorise l'exécution parallèle au sein des fichiers (bornée ci-dessous par "workers")
  fullyParallel: true,

  // Interdit de laisser un test.only() oublié en CI (fait échouer le pipeline immédiatement)
  forbidOnly: !!process.env.CI,

  // En CI (GitHub Actions), relance jusqu'à 2 fois un test en échec pour absorber les micro-latences réseau.
  // En local, 0 retry pour voir les vrais bugs tout de suite.
  retries: process.env.CI ? 2 : 0,

  // 1 worker : évite le rate-limiting ("heavy load") du serveur public automationexercise.com
  // et évite de saturer le CPU lors de l'enregistrement vidéo/trace
  workers: 1,

  // Génère un rapport HTML interactif (open: 'never' évite de bloquer le terminal en CI)
  // + un affichage clair en liste dans le terminal
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  // Timeout maximum par test (60s : nécessaire pour les parcours multi-pages sur un serveur public lent)
  timeout: 60_000,

  // Timeout maximum pour chaque assertion expect() (15 secondes)
  expect: {
    timeout: 15_000,
  },

  // Paramètres partagés par tous les navigateurs
  use: {
    // URL de base : permet d'écrire page.goto('/products') au lieu de répéter le domaine partout
    baseURL: 'https://automationexercise.com',

    // Timeout maximum pour le chargement d'une nouvelle page (goto, clic qui déclenche une navigation)
    navigationTimeout: 30_000,

    // Capture d'écran automatique uniquement si un test échoue
    screenshot: 'only-on-failure',

    // Enregistrement vidéo conservé uniquement en cas d'échec (gain de place + preuve de bug)
    video: 'retain-on-failure',

    // Trace complète (DOM + réseau + console) conservée uniquement en cas d'échec
    trace: 'retain-on-failure',
  },

  // Matrice multi-navigateurs : chaque test sera exécuté sur Chromium ET Firefox
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});