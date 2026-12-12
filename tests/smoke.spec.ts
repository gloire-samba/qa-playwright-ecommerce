import { test, expect } from '@playwright/test';

test.describe('Smoke Test - Disponibilité du site', () => {
  test('la page d accueil charge correctement avec le bon titre', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/);
    await expect(page.getByRole('img', { name: 'Website for automation practice' })).toBeVisible();
  });
});