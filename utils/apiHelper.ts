import { APIRequestContext, expect } from '@playwright/test';
import { TestUser } from '../data/users.data';

/**
 * Crée un utilisateur via l'API REST du site (Pattern Hybride API + UI).
 * Permet d'initialiser un compte en quelques centaines de ms sans passer par l'UI.
 */
export async function createUserViaApi(request: APIRequestContext, user: TestUser): Promise<void> {
  const response = await request.post('/api/createAccount', {
    form: {
      name: user.name,
      email: user.email,
      password: user.password,
      title: user.title,
      birth_date: user.birthDay,
      birth_month: user.birthMonth,
      birth_year: user.birthYear,
      firstname: user.firstName,
      lastname: user.lastName,
      company: user.company,
      address1: user.address,
      address2: '',
      country: user.country,
      zipcode: user.zipcode,
      state: user.state,
      city: user.city,
      mobile_number: user.mobileNumber,
    },
  });

  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.responseCode).toBe(201);
}

/**
 * Supprime un utilisateur via l'API REST (Teardown).
 * Protégé par try/catch : si le test a déjà expiré (timeout), le contexte request est
 * fermé par Playwright ; on évite ainsi de masquer la vraie erreur d'origine.
 */
export async function deleteUserViaApi(request: APIRequestContext, user: TestUser): Promise<void> {
  try {
    await request.delete('/api/deleteAccount', {
      form: {
        email: user.email,
        password: user.password,
      },
    });
  } catch {
    // Nettoyage ignoré proprement si le contexte de requête a déjà été détruit
  }
}