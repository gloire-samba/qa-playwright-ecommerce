// Contrat TypeScript d'un utilisateur complet pour l'inscription UI et l'API
export interface TestUser {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

/**
 * Fabrique (Factory) qui génère un utilisateur unique à chaque appel.
 * Indispensable pour l'exécution parallèle (Chromium + Firefox simultanés)
 * et pour rejouer la suite à l'infini sans collision d'emails.
 */
export function buildTestUser(): TestUser {
  const uniqueId = crypto.randomUUID().slice(0, 8);

  return {
    name: `QA User ${uniqueId}`,
    email: `qa.auto.${uniqueId}@example.com`,
    password: `QaPass!${uniqueId}`,
    title: 'Mr',
    birthDay: '15',
    birthMonth: '6',
    birthYear: '1995',
    firstName: 'Jean',
    lastName: 'Testeur',
    company: 'QA Automation Corp',
    address: '10 Rue des Tests',
    country: 'Canada',
    state: 'Quebec',
    city: 'Montreal',
    zipcode: 'H2X1Y4',
    mobileNumber: '+15145550199',
  };
}

// Jeu de données pour les scénarios négatifs (identifiants volontairement invalides)
export const INVALID_CREDENTIALS = {
  email: 'compte.inexistant.qa@example.com',
  password: 'MauvaisPassword123!',
} as const;