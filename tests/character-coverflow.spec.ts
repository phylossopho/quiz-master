import { test, expect } from '@playwright/test';

test('navegación completa hasta pantalla de personaje con coverflow', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await expect(page.getByRole('heading', { name: 'Elige cómo jugar' })).toBeVisible();

  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Test' })).toBeVisible();

  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Nivel' })).toBeVisible();

  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();
});

test('coverflow muestra múltiples cartas con una seleccionada en el centro', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const cards = page.locator('.coverflow__card');
  await expect(cards).toHaveCount(12);

  const centerCard = page.locator('.coverflow__card--center');
  await expect(centerCard).toHaveCount(1);

  await page.screenshot({ path: 'coverflow-center.png', fullPage: true });
});

test('clic en carta lateral la mueve al centro con animación', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const centerBefore = page.locator('.coverflow__card--center');
  await expect(centerBefore).toHaveCount(1);
  const centerBeforeId = await centerBefore.getAttribute('data-id');

  // Hacer click en cualquier carta que no sea el centro
  const nonCenterCard = page.locator('.coverflow__card:not([aria-pressed="true"])').first();
  await expect(nonCenterCard).toHaveCount(1);
  await nonCenterCard.click();

  // Esperar a que la animación termine (spring dura ~0.6s)
  await page.waitForTimeout(1000);

  const centerAfter = page.locator('.coverflow__card--center');
  await expect(centerAfter).toHaveCount(1);
  const centerAfterId = await centerAfter.getAttribute('data-id');
  expect(centerAfterId).not.toBe(centerBeforeId);

  await page.screenshot({ path: 'coverflow-after-click.png', fullPage: true });
});

test('botón siguiente mueve el centro al siguiente personaje', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const centerBefore = page.locator('.coverflow__card--center');
  const centerBeforeId = await centerBefore.getAttribute('data-id');

  const nextBtn = page.getByRole('button', { name: 'Personaje siguiente' });
  await nextBtn.click();
  await page.waitForTimeout(1000);

  const centerAfter = page.locator('.coverflow__card--center');
  const centerAfterId = await centerAfter.getAttribute('data-id');
  expect(centerAfterId).not.toBe(centerBeforeId);

  await page.screenshot({ path: 'coverflow-next.png', fullPage: true });
});

test('botón anterior mueve el centro al personaje anterior', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Entrar al juego' }).click();
  await page.getByRole('button', { name: /Entrar/ }).first().click();
  await page.getByRole('button', { name: /Elegir/ }).first().click();
  await page.getByRole('button', { name: /Jugar/ }).first().click();
  await expect(page.getByRole('heading', { name: 'Elige tu personaje' })).toBeVisible();

  const centerBefore = page.locator('.coverflow__card--center');
  const centerBeforeId = await centerBefore.getAttribute('data-id');

  const prevBtn = page.getByRole('button', { name: 'Personaje anterior' });
  await prevBtn.click();
  await page.waitForTimeout(1000);

  const centerAfter = page.locator('.coverflow__card--center');
  const centerAfterId = await centerAfter.getAttribute('data-id');
  expect(centerAfterId).not.toBe(centerBeforeId);

  await page.screenshot({ path: 'coverflow-prev.png', fullPage: true });
});
