import { test, expect } from '@playwright/test';

test('flujo completo hasta personaje en puerto 3001', async ({ page }) => {
  await page.goto('http://localhost:3001');

  // Welcome -> Menu
  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await expect(page.getByRole('heading', { name: 'Elige cómo jugar' })).toBeVisible();

  // Menu -> Practica libre -> test-select
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Test' })).toBeVisible();

  // test-select -> Banco general -> level
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Nivel' })).toBeVisible();

  // level -> Todas -> character
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  await page.screenshot({ path: 'character-stack-3001-flow.png', fullPage: true });
});
